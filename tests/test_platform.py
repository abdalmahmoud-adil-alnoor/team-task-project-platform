"""Tests for the Team Task and Project Management Platform.

Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
Run with: python3 -m unittest discover -s tests -v
"""
import json
import sys
import threading
import unittest
import urllib.error
import urllib.request
from datetime import timedelta
from http.server import ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from taskplatform.auth import hash_password, verify_password
from taskplatform.seed import seed_demo
from taskplatform.server import make_handler
from taskplatform.service import Platform, PlatformError, today


class PlatformTestCase(unittest.TestCase):
    def setUp(self):
        self.platform = Platform(":memory:")
        seed_demo(self.platform)
        self.admin = self.platform.one("SELECT * FROM users WHERE email='admin@demo.example'")
        self.manager = self.platform.one("SELECT * FROM users WHERE email='manager@demo.example'")
        self.member = self.platform.one("SELECT * FROM users WHERE email='member@demo.example'")

    def tearDown(self):
        self.platform.close()


class TestAuthAndRoles(PlatformTestCase):
    def test_password_hash_is_salted_and_verifies(self):
        first, second = hash_password("Secret123"), hash_password("Secret123")
        self.assertNotEqual(first, second)
        self.assertTrue(verify_password("Secret123", first))
        self.assertFalse(verify_password("Wrong123", first))

    def test_short_password_rejected(self):
        with self.assertRaises(ValueError):
            hash_password("short")

    def test_demo_login_and_token(self):
        result = self.platform.login("manager@demo.example", "Demo1234")
        self.assertEqual(result["user"]["role"], "manager")
        self.assertNotIn("password_hash", result["user"])
        self.assertEqual(self.platform.user_for_token(result["token"])["email"],
                         "manager@demo.example")

    def test_wrong_password_rejected(self):
        with self.assertRaises(PlatformError):
            self.platform.login("manager@demo.example", "nope-nope")

    def test_register_creates_member(self):
        user = self.platform.register("New Person", "new@example.com", "Password123")
        self.assertEqual(user["role"], "member")

    def test_duplicate_email_rejected(self):
        with self.assertRaises(PlatformError):
            self.platform.register("Copy", "member@demo.example", "Password123")

    def test_invalid_email_rejected(self):
        with self.assertRaises(PlatformError):
            self.platform.register("Bad Email", "not-an-email", "Password123")

    def test_member_cannot_create_project(self):
        workspace = self.platform.list_workspaces(self.member)[0]
        with self.assertRaises(PlatformError):
            self.platform.create_project(self.member, workspace["id"], "Nope Project")

    def test_member_cannot_create_task(self):
        project = self.platform.list_projects(self.member)[0]
        with self.assertRaises(PlatformError):
            self.platform.create_task(self.member, project["id"], "Nope task")

    def test_admin_changes_role_but_not_own(self):
        updated = self.platform.update_user_role(self.admin, self.member["id"], "manager")
        self.assertEqual(updated["role"], "manager")
        with self.assertRaises(PlatformError):
            self.platform.update_user_role(self.admin, self.admin["id"], "member")

    def test_logout_invalidates_token(self):
        result = self.platform.login("member@demo.example", "Demo1234")
        self.platform.logout(result["token"])
        self.assertIsNone(self.platform.user_for_token(result["token"]))


class TestProjectsAndTasks(PlatformTestCase):
    def test_seed_is_labelled_and_complete(self):
        state = self.platform.state(self.admin)
        self.assertEqual(len(state["users"]), 5)
        self.assertEqual(len(state["workspaces"]), 2)
        self.assertEqual(len(state["projects"]), 3)
        self.assertEqual(len(state["tasks"]), 18)
        self.assertEqual(len(state["templates"]), 4)
        self.assertTrue(all("Demo" in p["name"] for p in state["projects"]))
        self.assertEqual(state["credit"], "Abdalmahmoud Adil Alnoor Suliman")

    def test_seed_is_idempotent(self):
        again = seed_demo(self.platform)
        self.assertFalse(again["seeded"])
        self.assertEqual(len(self.platform.list_tasks(self.admin)), 18)

    def test_create_workspace_project_task_flow(self):
        workspace = self.platform.create_workspace(self.manager, "Growth Workspace")
        project = self.platform.create_project(self.manager, workspace["id"], "Growth Project")
        task = self.platform.create_task(
            self.manager, project["id"], "First growth task", priority="high",
            assignee_id=self.member["id"], estimate_hours=5,
            due_date=(today() + timedelta(days=3)).isoformat(),
            checklist=["Prepare", "Review"])
        self.assertEqual(task["status"], "todo")
        self.assertEqual(len(task["checklist"]), 2)
        notifications = self.platform.list_notifications(self.member)
        self.assertTrue(any(n["task_id"] == task["id"] for n in notifications))

    def test_project_progress_is_computed(self):
        project = self.platform.list_projects(self.manager)[0]
        self.assertGreater(project["task_total"], 0)
        self.assertEqual(project["progress"],
                         round(100 * project["task_done"] / project["task_total"]))

    def test_invalid_dates_rejected(self):
        workspace = self.platform.list_workspaces(self.manager)[0]
        with self.assertRaises(PlatformError):
            self.platform.create_project(self.manager, workspace["id"], "Bad Dates",
                                         start_date="2026-02-01", due_date="2026-01-01")

    def test_move_task_to_done_sets_completion(self):
        task = self.platform.list_tasks(self.manager, status="todo")[0]
        moved = self.platform.move_task(self.manager, task["id"], "done")
        self.assertEqual(moved["status"], "done")
        self.assertIsNotNone(moved["completed_at"])
        reopened = self.platform.move_task(self.manager, task["id"], "in_progress")
        self.assertIsNone(reopened["completed_at"])

    def test_member_updates_own_task_but_not_others(self):
        own = self.platform.list_tasks(self.member, assignee_id=self.member["id"])[0]
        updated = self.platform.update_task(self.member, own["id"], status="review")
        self.assertEqual(updated["status"], "review")
        others = [t for t in self.platform.list_tasks(self.member)
                  if t["assignee_id"] not in (self.member["id"], None)
                  and t["reporter_id"] != self.member["id"]]
        with self.assertRaises(PlatformError):
            self.platform.update_task(self.member, others[0]["id"], status="done")

    def test_member_cannot_reassign(self):
        own = self.platform.list_tasks(self.member, assignee_id=self.member["id"])[0]
        updated = self.platform.update_task(self.member, own["id"],
                                            assignee_id=self.admin["id"], status="review")
        self.assertEqual(updated["assignee_id"], self.member["id"])

    def test_search_and_filters(self):
        found = self.platform.list_tasks(self.manager, search="homepage")
        self.assertEqual(len(found), 1)
        urgent = self.platform.list_tasks(self.manager, priority="urgent")
        self.assertTrue(all(t["priority"] == "urgent" for t in urgent))
        overdue = self.platform.list_tasks(self.manager, overdue_only=True)
        self.assertTrue(overdue and all(t["overdue"] for t in overdue))
        mine = self.platform.list_tasks(self.manager, assignee_id=self.member["id"])
        self.assertTrue(all(t["assignee_id"] == self.member["id"] for t in mine))

    def test_labels_attach_and_filter(self):
        label = self.platform.create_label(self.manager, "Focus", "تركيز", "#123456")
        task = self.platform.list_tasks(self.manager)[0]
        updated = self.platform.set_task_labels(self.manager, task["id"], [label["id"]])
        self.assertEqual(updated["labels"][0]["name"], "Focus")
        filtered = self.platform.list_tasks(self.manager, label_id=label["id"])
        self.assertEqual([t["id"] for t in filtered], [task["id"]])

    def test_checklist_add_and_toggle(self):
        task = self.platform.list_tasks(self.manager)[0]
        item = self.platform.add_checklist_item(self.manager, task["id"], "Extra step")
        toggled = self.platform.toggle_checklist_item(self.manager, item["id"])
        self.assertEqual(toggled["done"], 1)

    def test_comments_notify_assignee(self):
        task = [t for t in self.platform.list_tasks(self.manager)
                if t["assignee_id"] == self.member["id"]][0]
        before = len(self.platform.list_notifications(self.member))
        comment = self.platform.add_comment(self.manager, task["id"], "Please review today.")
        self.assertEqual(comment["body"], "Please review today.")
        self.assertGreater(len(self.platform.list_notifications(self.member)), before)

    def test_time_tracking_totals(self):
        task = self.platform.list_tasks(self.manager)[0]
        before = task["time_minutes"]
        self.platform.log_time(self.manager, task["id"], 45, "Focused work")
        after = self.platform.get_task(self.manager, task["id"])
        self.assertEqual(after["time_minutes"], before + 45)
        with self.assertRaises(PlatformError):
            self.platform.log_time(self.manager, task["id"], 0)

    def test_delete_task_requires_manager(self):
        task = self.platform.list_tasks(self.manager)[0]
        with self.assertRaises(PlatformError):
            self.platform.delete_task(self.member, task["id"])
        self.assertTrue(self.platform.delete_task(self.manager, task["id"])["ok"])


class TestAnalyticsTemplatesNotifications(PlatformTestCase):
    def test_analytics_shape_and_math(self):
        data = self.platform.analytics(self.manager)
        self.assertEqual(data["total"], 18)
        self.assertEqual(data["done"] + data["open"], 18)
        self.assertEqual(sum(data["by_status"].values()), 18)
        self.assertEqual(len(data["velocity"]), 14)
        self.assertEqual(len(data["workload"]), 5)
        self.assertTrue(0 <= data["productivity_score"] <= 100)
        self.assertGreater(data["logged_hours"], 0)

    def test_workload_utilization_present(self):
        data = self.platform.analytics(self.manager)
        for row in data["workload"]:
            self.assertIn("utilization", row)
            self.assertIn("capacity_hours", row)

    def test_calendar_and_timeline(self):
        calendar = self.platform.calendar(self.manager)
        self.assertTrue(calendar)
        self.assertTrue(all(t["due_date"] for t in calendar))
        timeline = self.platform.timeline(self.manager)
        self.assertEqual(len(timeline), 18)
        self.assertTrue(all(t["timeline_start"] <= t["timeline_end"] for t in timeline))

    def test_apply_template_creates_project_and_tasks(self):
        template = self.platform.list_templates(self.manager)[0]
        workspace = self.platform.list_workspaces(self.manager)[0]
        result = self.platform.apply_template(self.manager, template["id"], workspace["id"],
                                              "Launch Copy", self.member["id"])
        self.assertEqual(result["project"]["name"], "Launch Copy")
        self.assertEqual(len(result["tasks"]), len(template["tasks"]))
        self.assertTrue(all(t["assignee_id"] == self.member["id"] for t in result["tasks"]))

    def test_create_custom_template(self):
        template = self.platform.create_template(
            self.manager, "Custom Flow",
            [{"title": "Step one", "priority": "high", "due_offset_days": 2}])
        self.assertEqual(template["tasks"][0]["title"], "Step one")

    def test_notifications_read_flow(self):
        notes = self.platform.list_notifications(self.member, unread_only=True)
        self.assertTrue(notes)
        self.platform.mark_notification_read(self.member, notes[0]["id"])
        self.platform.mark_all_notifications_read(self.member)
        self.assertEqual(self.platform.list_notifications(self.member, unread_only=True), [])


class TestHttpApi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.platform = Platform(":memory:")
        seed_demo(cls.platform)
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(cls.platform))
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.platform.close()

    def request(self, path, method="GET", body=None, token=None):
        data = json.dumps(body).encode() if body is not None else None
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.port}{path}", data=data, method=method,
            headers={"Content-Type": "application/json",
                     **({"Authorization": "Bearer " + token} if token else {})})
        try:
            with urllib.request.urlopen(req, timeout=5) as response:
                return response.status, json.loads(response.read().decode())
        except urllib.error.HTTPError as error:
            return error.code, json.loads(error.read().decode())

    def test_health_carries_credit(self):
        status, data = self.request("/api/health")
        self.assertEqual(status, 200)
        self.assertEqual(data["created_by"], "Abdalmahmoud Adil Alnoor Suliman")

    def test_api_requires_auth(self):
        status, _ = self.request("/api/state")
        self.assertEqual(status, 401)

    def test_demo_login_state_and_task_move_over_http(self):
        status, login = self.request("/api/auth/demo", "POST", {"role": "manager"})
        self.assertEqual(status, 200)
        token = login["token"]
        status, state = self.request("/api/state", token=token)
        self.assertEqual(status, 200)
        self.assertEqual(len(state["tasks"]), 18)
        task = state["tasks"][0]
        status, moved = self.request(f"/api/tasks/{task['id']}/move", "POST",
                                     {"status": "review"}, token)
        self.assertEqual(status, 200)
        self.assertEqual(moved["task"]["status"], "review")
        status, analytics = self.request("/api/analytics", token=token)
        self.assertEqual(status, 200)
        self.assertEqual(analytics["total"], 18)

    def test_member_forbidden_over_http(self):
        _, login = self.request("/api/auth/demo", "POST", {"role": "member"})
        status, _ = self.request("/api/projects", "POST",
                                 {"workspace_id": 1, "name": "Nope"}, login["token"])
        self.assertEqual(status, 403)

    def test_static_frontend_served(self):
        req = urllib.request.Request(f"http://127.0.0.1:{self.port}/")
        with urllib.request.urlopen(req, timeout=5) as response:
            html = response.read().decode()
        self.assertIn("Abdalmahmoud Adil Alnoor Suliman", html)


if __name__ == "__main__":
    unittest.main()
