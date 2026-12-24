"""Business logic for the Team Task and Project Management Platform.

Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).

Roles:
  admin   full control, including user management
  manager creates workspaces, projects and tasks, assigns work, applies templates
  member  updates tasks assigned to them, comments, checklists and time entries
"""
import json
import re
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta, timezone

from .auth import hash_password, new_token, verify_password
from .db import init_db

STATUSES = ("backlog", "todo", "in_progress", "review", "done")
PRIORITIES = ("low", "medium", "high", "urgent")
ROLES = ("member", "manager", "admin")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class PlatformError(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def today():
    return date.today()


def rows(cursor):
    return [dict(r) for r in cursor.fetchall()]


class Platform:
    def __init__(self, db_path="data/platform.db"):
        self.conn = init_db(db_path)
        self.db_path = str(db_path)

    def close(self):
        self.conn.close()

    # ---------- helpers ----------
    def one(self, sql, params=()):
        row = self.conn.execute(sql, params).fetchone()
        return dict(row) if row else None

    def all(self, sql, params=()):
        return rows(self.conn.execute(sql, params))

    def log(self, user_id, action, detail="", task_id=None, project_id=None):
        self.conn.execute(
            "INSERT INTO activity_log(user_id,action,detail,task_id,project_id,created_at) VALUES(?,?,?,?,?,?)",
            (user_id, action, detail, task_id, project_id, now_iso()),
        )

    def notify(self, user_id, title, title_ar="", body="", body_ar="", kind="info", task_id=None):
        if not user_id:
            return
        self.conn.execute(
            "INSERT INTO notifications(user_id,kind,title,title_ar,body,body_ar,task_id,created_at) VALUES(?,?,?,?,?,?,?,?)",
            (user_id, kind, title, title_ar, body, body_ar, task_id, now_iso()),
        )

    @staticmethod
    def public_user(user):
        if not user:
            return None
        return {k: v for k, v in user.items() if k != "password_hash"}

    @staticmethod
    def require(user, *roles):
        if not user:
            raise PlatformError("Authentication required", 401)
        if roles and user["role"] not in roles:
            raise PlatformError("You do not have permission for this action", 403)

    @staticmethod
    def clean_date(value, field):
        if value in (None, ""):
            return None
        try:
            return date.fromisoformat(str(value)[:10]).isoformat()
        except ValueError:
            raise PlatformError(f"{field} must be a valid date")

    # ---------- auth and users ----------
    def create_user(self, name, email, password, role="member", name_ar="", title="",
                    title_ar="", color="#6c5ce7", capacity_hours=40, actor=None,
                    password_hash=None):
        if actor is not None:
            self.require(actor, "admin")
        name = (name or "").strip()
        email = (email or "").strip().lower()
        if len(name) < 2:
            raise PlatformError("Name is too short")
        if not EMAIL_RE.match(email):
            raise PlatformError("A valid email is required")
        if role not in ROLES:
            raise PlatformError("Unknown role")
        if self.one("SELECT id FROM users WHERE email=?", (email,)):
            raise PlatformError("Email is already registered", 409)
        cur = self.conn.execute(
            "INSERT INTO users(name,name_ar,email,password_hash,role,title,title_ar,color,capacity_hours,created_at)"
            " VALUES(?,?,?,?,?,?,?,?,?,?)",
            (name, name_ar, email, password_hash or hash_password(password), role, title, title_ar,
             color, float(capacity_hours or 40), now_iso()),
        )
        self.conn.commit()
        return self.public_user(self.one("SELECT * FROM users WHERE id=?", (cur.lastrowid,)))

    def register(self, name, email, password, name_ar=""):
        return self.create_user(name, email, password, "member", name_ar=name_ar)

    def login(self, email, password):
        user = self.one("SELECT * FROM users WHERE email=? AND active=1",
                        ((email or "").strip().lower(),))
        if not user or not verify_password(password or "", user["password_hash"]):
            raise PlatformError("Invalid email or password", 401)
        token = new_token()
        expires = (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(timespec="seconds")
        self.conn.execute("INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)",
                          (token, user["id"], expires))
        self.conn.commit()
        return {"token": token, "user": self.public_user(user)}

    def user_for_token(self, token):
        if not token:
            return None
        row = self.one(
            "SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id"
            " WHERE s.token=? AND s.expires_at>? AND u.active=1",
            (token, now_iso()),
        )
        return row

    def logout(self, token):
        self.conn.execute("DELETE FROM sessions WHERE token=?", (token,))
        self.conn.commit()
        return {"ok": True}

    def list_users(self, actor):
        self.require(actor)
        return [self.public_user(u) for u in self.all("SELECT * FROM users ORDER BY role DESC, name")]

    def update_user_role(self, actor, user_id, role):
        self.require(actor, "admin")
        if role not in ROLES:
            raise PlatformError("Unknown role")
        if actor["id"] == int(user_id) and role != "admin":
            raise PlatformError("You cannot remove your own admin role")
        cur = self.conn.execute("UPDATE users SET role=? WHERE id=?", (role, user_id))
        if not cur.rowcount:
            raise PlatformError("User not found", 404)
        self.conn.commit()
        return self.public_user(self.one("SELECT * FROM users WHERE id=?", (user_id,)))

    # ---------- workspaces and projects ----------
    def create_workspace(self, actor, name, name_ar="", description="", description_ar="",
                         color="#6c5ce7", is_demo=0):
        self.require(actor, "manager", "admin")
        if len((name or "").strip()) < 2:
            raise PlatformError("Workspace name is too short")
        cur = self.conn.execute(
            "INSERT INTO workspaces(name,name_ar,description,description_ar,color,owner_id,is_demo,created_at)"
            " VALUES(?,?,?,?,?,?,?,?)",
            (name.strip(), name_ar, description, description_ar, color, actor["id"], is_demo, now_iso()),
        )
        self.log(actor["id"], "workspace.created", name.strip())
        self.conn.commit()
        return self.one("SELECT * FROM workspaces WHERE id=?", (cur.lastrowid,))

    def list_workspaces(self, actor):
        self.require(actor)
        return self.all(
            "SELECT w.*, (SELECT COUNT(*) FROM projects p WHERE p.workspace_id=w.id) AS project_count"
            " FROM workspaces w ORDER BY w.id"
        )

    def create_project(self, actor, workspace_id, name, name_ar="", description="",
                       description_ar="", color="#00b894", start_date=None, due_date=None,
                       status="active", is_demo=0):
        self.require(actor, "manager", "admin")
        if not self.one("SELECT id FROM workspaces WHERE id=?", (workspace_id,)):
            raise PlatformError("Workspace not found", 404)
        if len((name or "").strip()) < 2:
            raise PlatformError("Project name is too short")
        if status not in ("active", "paused", "completed", "archived"):
            raise PlatformError("Unknown project status")
        start = self.clean_date(start_date, "Start date")
        due = self.clean_date(due_date, "Due date")
        if start and due and due < start:
            raise PlatformError("Due date cannot be before start date")
        cur = self.conn.execute(
            "INSERT INTO projects(workspace_id,name,name_ar,description,description_ar,status,color,"
            "start_date,due_date,owner_id,is_demo,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
            (workspace_id, name.strip(), name_ar, description, description_ar, status, color,
             start, due, actor["id"], is_demo, now_iso()),
        )
        self.log(actor["id"], "project.created", name.strip(), project_id=cur.lastrowid)
        self.conn.commit()
        return self.get_project(actor, cur.lastrowid)

    def get_project(self, actor, project_id):
        self.require(actor)
        project = self.one("SELECT * FROM projects WHERE id=?", (project_id,))
        if not project:
            raise PlatformError("Project not found", 404)
        stats = self.one(
            "SELECT COUNT(*) AS total, SUM(CASE WHEN status='done' THEN 1 ELSE 0 END) AS done"
            " FROM tasks WHERE project_id=?", (project_id,))
        project["task_total"] = stats["total"] or 0
        project["task_done"] = stats["done"] or 0
        project["progress"] = round(100 * project["task_done"] / project["task_total"]) if project["task_total"] else 0
        return project

    def list_projects(self, actor, workspace_id=None):
        self.require(actor)
        sql = "SELECT * FROM projects"
        params = ()
        if workspace_id:
            sql += " WHERE workspace_id=?"
            params = (workspace_id,)
        projects = self.all(sql + " ORDER BY id", params)
        return [self.get_project(actor, p["id"]) for p in projects]

    def update_project(self, actor, project_id, **fields):
        self.require(actor, "manager", "admin")
        project = self.get_project(actor, project_id)
        allowed = {"name", "name_ar", "description", "description_ar", "status", "color",
                   "start_date", "due_date", "workspace_id"}
        updates = {k: v for k, v in fields.items() if k in allowed and v is not None}
        if not updates:
            return project
        if "status" in updates and updates["status"] not in ("active", "paused", "completed", "archived"):
            raise PlatformError("Unknown project status")
        for field in ("start_date", "due_date"):
            if field in updates:
                updates[field] = self.clean_date(updates[field], field)
        assignments = ", ".join(f"{k}=?" for k in updates)
        self.conn.execute(f"UPDATE projects SET {assignments} WHERE id=?",
                          (*updates.values(), project_id))
        self.conn.commit()
        return self.get_project(actor, project_id)

    def delete_project(self, actor, project_id):
        self.require(actor, "admin")
        cur = self.conn.execute("DELETE FROM projects WHERE id=?", (project_id,))
        if not cur.rowcount:
            raise PlatformError("Project not found", 404)
        self.conn.commit()
        return {"ok": True}

    # ---------- labels ----------
    def create_label(self, actor, name, name_ar="", color="#6c5ce7"):
        self.require(actor, "manager", "admin")
        name = (name or "").strip()
        if not name:
            raise PlatformError("Label name is required")
        self.conn.execute("INSERT OR IGNORE INTO labels(name,name_ar,color) VALUES(?,?,?)",
                          (name, name_ar, color))
        self.conn.commit()
        return self.one("SELECT * FROM labels WHERE name=?", (name,))

    def list_labels(self, actor):
        self.require(actor)
        return self.all("SELECT * FROM labels ORDER BY name")

    def set_task_labels(self, actor, task_id, label_ids):
        task = self.get_task(actor, task_id)
        self.require(actor, "manager", "admin") if actor["role"] == "member" and task["assignee_id"] != actor["id"] else None
        self.conn.execute("DELETE FROM task_labels WHERE task_id=?", (task_id,))
        for label_id in label_ids or []:
            if self.one("SELECT id FROM labels WHERE id=?", (label_id,)):
                self.conn.execute("INSERT OR IGNORE INTO task_labels(task_id,label_id) VALUES(?,?)",
                                  (task_id, label_id))
        self.conn.commit()
        return self.get_task(actor, task_id)

    # ---------- tasks ----------
    def create_task(self, actor, project_id, title, title_ar="", description="",
                    description_ar="", status="todo", priority="medium", assignee_id=None,
                    start_date=None, due_date=None, estimate_hours=0, label_ids=None,
                    checklist=None, is_demo=0):
        self.require(actor, "manager", "admin")
        if not self.one("SELECT id FROM projects WHERE id=?", (project_id,)):
            raise PlatformError("Project not found", 404)
        if len((title or "").strip()) < 2:
            raise PlatformError("Task title is too short")
        if status not in STATUSES:
            raise PlatformError("Unknown task status")
        if priority not in PRIORITIES:
            raise PlatformError("Unknown priority")
        if assignee_id and not self.one("SELECT id FROM users WHERE id=?", (assignee_id,)):
            raise PlatformError("Assignee not found", 404)
        start = self.clean_date(start_date, "Start date")
        due = self.clean_date(due_date, "Due date")
        if start and due and due < start:
            raise PlatformError("Due date cannot be before start date")
        position = self.one(
            "SELECT COALESCE(MAX(position),0)+1 AS p FROM tasks WHERE project_id=? AND status=?",
            (project_id, status))["p"]
        completed = now_iso() if status == "done" else None
        cur = self.conn.execute(
            "INSERT INTO tasks(project_id,title,title_ar,description,description_ar,status,priority,"
            "assignee_id,reporter_id,start_date,due_date,estimate_hours,position,completed_at,is_demo,"
            "created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (project_id, title.strip(), title_ar, description, description_ar, status, priority,
             assignee_id, actor["id"], start, due, float(estimate_hours or 0), position,
             completed, is_demo, now_iso(), now_iso()),
        )
        task_id = cur.lastrowid
        for item in checklist or []:
            if isinstance(item, dict):
                text, text_ar = item.get("text", ""), item.get("text_ar", "")
                done = 1 if item.get("done") else 0
            else:
                text, text_ar, done = str(item), "", 0
            if text.strip():
                self.conn.execute(
                    "INSERT INTO checklist_items(task_id,text,text_ar,done) VALUES(?,?,?,?)",
                    (task_id, text.strip(), text_ar, done))
        for label_id in label_ids or []:
            self.conn.execute("INSERT OR IGNORE INTO task_labels(task_id,label_id) VALUES(?,?)",
                              (task_id, label_id))
        self.log(actor["id"], "task.created", title.strip(), task_id=task_id, project_id=project_id)
        if assignee_id and assignee_id != actor["id"]:
            self.notify(assignee_id, f"New task assigned: {title.strip()}",
                        f"مهمة جديدة مسندة إليك: {title_ar or title.strip()}",
                        kind="assignment", task_id=task_id)
        self.conn.commit()
        return self.get_task(actor, task_id)

    def enrich_task(self, task):
        task = dict(task)
        task["labels"] = self.all(
            "SELECT l.* FROM labels l JOIN task_labels tl ON tl.label_id=l.id WHERE tl.task_id=?",
            (task["id"],))
        task["checklist"] = self.all(
            "SELECT * FROM checklist_items WHERE task_id=? ORDER BY position, id", (task["id"],))
        task["comments"] = self.all(
            "SELECT c.*, u.name AS user_name, u.name_ar AS user_name_ar, u.color AS user_color"
            " FROM comments c JOIN users u ON u.id=c.user_id WHERE c.task_id=? ORDER BY c.id",
            (task["id"],))
        task["time_minutes"] = self.one(
            "SELECT COALESCE(SUM(minutes),0) AS m FROM time_entries WHERE task_id=?",
            (task["id"],))["m"]
        task["overdue"] = bool(task.get("due_date") and task["status"] != "done"
                               and task["due_date"] < today().isoformat())
        return task

    def get_task(self, actor, task_id):
        self.require(actor)
        task = self.one(
            "SELECT t.*, p.name AS project_name, p.name_ar AS project_name_ar, p.color AS project_color,"
            " u.name AS assignee_name, u.name_ar AS assignee_name_ar, u.color AS assignee_color"
            " FROM tasks t JOIN projects p ON p.id=t.project_id"
            " LEFT JOIN users u ON u.id=t.assignee_id WHERE t.id=?", (task_id,))
        if not task:
            raise PlatformError("Task not found", 404)
        return self.enrich_task(task)

    def list_tasks(self, actor, project_id=None, status=None, priority=None, assignee_id=None,
                   search=None, label_id=None, due_before=None, overdue_only=False):
        self.require(actor)
        sql = ("SELECT t.*, p.name AS project_name, p.name_ar AS project_name_ar, p.color AS project_color,"
               " u.name AS assignee_name, u.name_ar AS assignee_name_ar, u.color AS assignee_color"
               " FROM tasks t JOIN projects p ON p.id=t.project_id"
               " LEFT JOIN users u ON u.id=t.assignee_id WHERE 1=1")
        params = []
        if project_id:
            sql += " AND t.project_id=?"; params.append(project_id)
        if status:
            if status not in STATUSES:
                raise PlatformError("Unknown task status")
            sql += " AND t.status=?"; params.append(status)
        if priority:
            if priority not in PRIORITIES:
                raise PlatformError("Unknown priority")
            sql += " AND t.priority=?"; params.append(priority)
        if assignee_id:
            sql += " AND t.assignee_id=?"; params.append(assignee_id)
        if label_id:
            sql += " AND t.id IN (SELECT task_id FROM task_labels WHERE label_id=?)"; params.append(label_id)
        if due_before:
            sql += " AND t.due_date IS NOT NULL AND t.due_date<=?"; params.append(self.clean_date(due_before, "Due date"))
        if overdue_only:
            sql += " AND t.status!='done' AND t.due_date<?"; params.append(today().isoformat())
        if search:
            like = f"%{search.strip()}%"
            sql += " AND (t.title LIKE ? OR t.title_ar LIKE ? OR t.description LIKE ? OR p.name LIKE ?)"
            params.extend([like] * 4)
        sql += " ORDER BY CASE t.priority WHEN 'urgent' THEN 0 WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END,"
        sql += " t.due_date IS NULL, t.due_date, t.position, t.id"
        return [self.enrich_task(t) for t in self.all(sql, params)]

    def can_edit_task(self, actor, task):
        return actor["role"] in ("manager", "admin") or task["assignee_id"] == actor["id"] \
            or task["reporter_id"] == actor["id"]

    def update_task(self, actor, task_id, **fields):
        self.require(actor)
        task = self.get_task(actor, task_id)
        if not self.can_edit_task(actor, task):
            raise PlatformError("You can only update tasks assigned to you", 403)
        allowed = {"title", "title_ar", "description", "description_ar", "status", "priority",
                   "assignee_id", "start_date", "due_date", "estimate_hours", "project_id", "position"}
        updates = {k: v for k, v in fields.items() if k in allowed}
        # Members may move and edit their work, but not reassign or move projects.
        if actor["role"] == "member":
            updates.pop("assignee_id", None)
            updates.pop("project_id", None)
        if not updates:
            return task
        if "status" in updates and updates["status"] not in STATUSES:
            raise PlatformError("Unknown task status")
        if "priority" in updates and updates["priority"] not in PRIORITIES:
            raise PlatformError("Unknown priority")
        if "title" in updates and len(str(updates["title"]).strip()) < 2:
            raise PlatformError("Task title is too short")
        for field in ("start_date", "due_date"):
            if field in updates:
                updates[field] = self.clean_date(updates[field], field)
        if "assignee_id" in updates and updates["assignee_id"] in ("", 0):
            updates["assignee_id"] = None
        if updates.get("assignee_id") and not self.one(
                "SELECT id FROM users WHERE id=?", (updates["assignee_id"],)):
            raise PlatformError("Assignee not found", 404)
        if "status" in updates:
            updates["completed_at"] = now_iso() if updates["status"] == "done" else None
        updates["updated_at"] = now_iso()
        assignments = ", ".join(f"{k}=?" for k in updates)
        self.conn.execute(f"UPDATE tasks SET {assignments} WHERE id=?", (*updates.values(), task_id))
        if "status" in updates and updates["status"] != task["status"]:
            self.log(actor["id"], "task.moved", f"{task['title']} to {updates['status']}",
                     task_id=task_id, project_id=task["project_id"])
            if task["reporter_id"] and task["reporter_id"] != actor["id"]:
                self.notify(task["reporter_id"], f"Task updated: {task['title']}",
                            f"تم تحديث المهمة: {task['title_ar'] or task['title']}",
                            kind="status", task_id=task_id)
        if updates.get("assignee_id") and updates["assignee_id"] != task["assignee_id"] \
                and updates["assignee_id"] != actor["id"]:
            self.notify(updates["assignee_id"], f"Task assigned to you: {task['title']}",
                        f"أُسندت إليك مهمة: {task['title_ar'] or task['title']}",
                        kind="assignment", task_id=task_id)
        self.conn.commit()
        return self.get_task(actor, task_id)

    def move_task(self, actor, task_id, status, position=None):
        fields = {"status": status}
        if position is not None:
            fields["position"] = int(position)
        return self.update_task(actor, task_id, **fields)

    def delete_task(self, actor, task_id):
        self.require(actor, "manager", "admin")
        cur = self.conn.execute("DELETE FROM tasks WHERE id=?", (task_id,))
        if not cur.rowcount:
            raise PlatformError("Task not found", 404)
        self.conn.commit()
        return {"ok": True}

    # ---------- checklist, comments, time ----------
    def add_checklist_item(self, actor, task_id, text, text_ar=""):
        task = self.get_task(actor, task_id)
        if not self.can_edit_task(actor, task):
            raise PlatformError("You cannot edit this task", 403)
        if not (text or "").strip():
            raise PlatformError("Checklist text is required")
        cur = self.conn.execute(
            "INSERT INTO checklist_items(task_id,text,text_ar) VALUES(?,?,?)",
            (task_id, text.strip(), text_ar))
        self.conn.commit()
        return self.one("SELECT * FROM checklist_items WHERE id=?", (cur.lastrowid,))

    def toggle_checklist_item(self, actor, item_id, done=None):
        self.require(actor)
        item = self.one("SELECT * FROM checklist_items WHERE id=?", (item_id,))
        if not item:
            raise PlatformError("Checklist item not found", 404)
        task = self.get_task(actor, item["task_id"])
        if not self.can_edit_task(actor, task):
            raise PlatformError("You cannot edit this task", 403)
        new_done = (0 if item["done"] else 1) if done is None else (1 if done else 0)
        self.conn.execute("UPDATE checklist_items SET done=? WHERE id=?", (new_done, item_id))
        self.conn.commit()
        return self.one("SELECT * FROM checklist_items WHERE id=?", (item_id,))

    def delete_checklist_item(self, actor, item_id):
        self.require(actor, "manager", "admin")
        cur = self.conn.execute("DELETE FROM checklist_items WHERE id=?", (item_id,))
        if not cur.rowcount:
            raise PlatformError("Checklist item not found", 404)
        self.conn.commit()
        return {"ok": True}

    def add_comment(self, actor, task_id, body):
        task = self.get_task(actor, task_id)
        if not (body or "").strip():
            raise PlatformError("Comment cannot be empty")
        cur = self.conn.execute(
            "INSERT INTO comments(task_id,user_id,body,created_at) VALUES(?,?,?,?)",
            (task_id, actor["id"], body.strip(), now_iso()))
        for uid in {task["assignee_id"], task["reporter_id"]}:
            if uid and uid != actor["id"]:
                self.notify(uid, f"New comment on: {task['title']}",
                            f"تعليق جديد على: {task['title_ar'] or task['title']}",
                            body.strip()[:160], kind="comment", task_id=task_id)
        self.log(actor["id"], "task.comment", task["title"], task_id=task_id)
        self.conn.commit()
        return self.one(
            "SELECT c.*, u.name AS user_name, u.name_ar AS user_name_ar, u.color AS user_color"
            " FROM comments c JOIN users u ON u.id=c.user_id WHERE c.id=?", (cur.lastrowid,))

    def log_time(self, actor, task_id, minutes, note="", entry_date=None):
        task = self.get_task(actor, task_id)
        try:
            minutes = int(minutes)
        except (TypeError, ValueError):
            raise PlatformError("Minutes must be a number")
        if minutes <= 0 or minutes > 24 * 60:
            raise PlatformError("Minutes must be between 1 and 1440")
        when = self.clean_date(entry_date, "Entry date") or today().isoformat()
        cur = self.conn.execute(
            "INSERT INTO time_entries(task_id,user_id,minutes,note,entry_date,created_at) VALUES(?,?,?,?,?,?)",
            (task_id, actor["id"], minutes, note or "", when, now_iso()))
        self.log(actor["id"], "task.time", f"{minutes} minutes on {task['title']}", task_id=task_id)
        self.conn.commit()
        return self.one("SELECT * FROM time_entries WHERE id=?", (cur.lastrowid,))

    def list_time_entries(self, actor, task_id=None, user_id=None):
        self.require(actor)
        sql = ("SELECT te.*, u.name AS user_name, t.title AS task_title FROM time_entries te"
               " JOIN users u ON u.id=te.user_id JOIN tasks t ON t.id=te.task_id WHERE 1=1")
        params = []
        if task_id:
            sql += " AND te.task_id=?"; params.append(task_id)
        if user_id:
            sql += " AND te.user_id=?"; params.append(user_id)
        return self.all(sql + " ORDER BY te.entry_date DESC, te.id DESC", params)

    # ---------- notifications ----------
    def list_notifications(self, actor, unread_only=False):
        self.require(actor)
        sql = "SELECT * FROM notifications WHERE user_id=?"
        if unread_only:
            sql += " AND is_read=0"
        return self.all(sql + " ORDER BY id DESC LIMIT 100", (actor["id"],))

    def mark_notification_read(self, actor, notification_id):
        self.require(actor)
        cur = self.conn.execute(
            "UPDATE notifications SET is_read=1 WHERE id=? AND user_id=?",
            (notification_id, actor["id"]))
        if not cur.rowcount:
            raise PlatformError("Notification not found", 404)
        self.conn.commit()
        return {"ok": True}

    def mark_all_notifications_read(self, actor):
        self.require(actor)
        self.conn.execute("UPDATE notifications SET is_read=1 WHERE user_id=?", (actor["id"],))
        self.conn.commit()
        return {"ok": True}

    # ---------- templates ----------
    def create_template(self, actor, name, payload, name_ar="", description="",
                        description_ar="", category="general", color="#6c5ce7"):
        self.require(actor, "manager", "admin")
        if not isinstance(payload, list) or not payload:
            raise PlatformError("Template needs at least one task")
        cur = self.conn.execute(
            "INSERT INTO templates(name,name_ar,description,description_ar,category,color,payload,created_by)"
            " VALUES(?,?,?,?,?,?,?,?)",
            (name, name_ar, description, description_ar, category, color,
             json.dumps(payload, ensure_ascii=False), actor["id"]))
        self.conn.commit()
        return self.get_template(actor, cur.lastrowid)

    def get_template(self, actor, template_id):
        self.require(actor)
        tpl = self.one("SELECT * FROM templates WHERE id=?", (template_id,))
        if not tpl:
            raise PlatformError("Template not found", 404)
        tpl["tasks"] = json.loads(tpl.pop("payload") or "[]")
        return tpl

    def list_templates(self, actor):
        self.require(actor)
        return [self.get_template(actor, t["id"]) for t in self.all("SELECT id FROM templates ORDER BY id")]

    def apply_template(self, actor, template_id, workspace_id, project_name=None, assignee_id=None):
        self.require(actor, "manager", "admin")
        tpl = self.get_template(actor, template_id)
        project = self.create_project(
            actor, workspace_id, project_name or tpl["name"],
            name_ar=tpl["name_ar"], description=tpl["description"],
            description_ar=tpl["description_ar"], color=tpl["color"],
            start_date=today().isoformat(),
            due_date=(today() + timedelta(days=30)).isoformat())
        created = []
        for item in tpl["tasks"]:
            offset = int(item.get("due_offset_days", 7))
            created.append(self.create_task(
                actor, project["id"], item["title"], title_ar=item.get("title_ar", ""),
                description=item.get("description", ""), priority=item.get("priority", "medium"),
                status=item.get("status", "todo"), assignee_id=assignee_id,
                start_date=today().isoformat(),
                due_date=(today() + timedelta(days=offset)).isoformat(),
                estimate_hours=item.get("estimate_hours", 0),
                checklist=item.get("checklist", [])))
        return {"project": self.get_project(actor, project["id"]), "tasks": created}

    # ---------- analytics ----------
    def analytics(self, actor):
        self.require(actor)
        tasks = self.all("SELECT * FROM tasks")
        total = len(tasks)
        done = [t for t in tasks if t["status"] == "done"]
        open_tasks = [t for t in tasks if t["status"] != "done"]
        overdue = [t for t in open_tasks if t["due_date"] and t["due_date"] < today().isoformat()]
        due_soon = [t for t in open_tasks if t["due_date"]
                    and today().isoformat() <= t["due_date"] <= (today() + timedelta(days=7)).isoformat()]
        by_status = Counter(t["status"] for t in tasks)
        by_priority = Counter(t["priority"] for t in open_tasks)
        users = self.all("SELECT * FROM users WHERE active=1")
        workload = []
        for user in users:
            mine = [t for t in tasks if t["assignee_id"] == user["id"]]
            mine_open = [t for t in mine if t["status"] != "done"]
            minutes = self.one(
                "SELECT COALESCE(SUM(minutes),0) AS m FROM time_entries WHERE user_id=?",
                (user["id"],))["m"]
            estimate = sum(t["estimate_hours"] or 0 for t in mine_open)
            workload.append({
                "user_id": user["id"], "name": user["name"], "name_ar": user["name_ar"],
                "role": user["role"], "color": user["color"],
                "open": len(mine_open), "done": len(mine) - len(mine_open),
                "overdue": len([t for t in mine_open if t["due_date"] and t["due_date"] < today().isoformat()]),
                "estimate_hours": round(estimate, 1),
                "capacity_hours": user["capacity_hours"],
                "utilization": round(100 * estimate / user["capacity_hours"]) if user["capacity_hours"] else 0,
                "logged_hours": round(minutes / 60, 1),
            })
        projects = []
        for project in self.all("SELECT * FROM projects ORDER BY id"):
            pt = [t for t in tasks if t["project_id"] == project["id"]]
            pdone = len([t for t in pt if t["status"] == "done"])
            projects.append({
                "project_id": project["id"], "name": project["name"], "name_ar": project["name_ar"],
                "color": project["color"], "total": len(pt), "done": pdone,
                "open": len(pt) - pdone,
                "progress": round(100 * pdone / len(pt)) if pt else 0,
            })
        velocity = []
        for offset in range(13, -1, -1):
            day = today() - timedelta(days=offset)
            created = len([t for t in tasks if (t["created_at"] or "")[:10] == day.isoformat()])
            completed = len([t for t in tasks if (t["completed_at"] or "")[:10] == day.isoformat()])
            velocity.append({"date": day.isoformat(), "created": created, "completed": completed})
        total_minutes = self.one("SELECT COALESCE(SUM(minutes),0) AS m FROM time_entries")["m"]
        completion_rate = round(100 * len(done) / total) if total else 0
        # Simple transparent productivity score, documented in the README.
        score = max(0, min(100, round(completion_rate * 0.7
                                      + (30 if not overdue else max(0, 30 - len(overdue) * 5)))))
        return {
            "total": total, "done": len(done), "open": len(open_tasks),
            "overdue": len(overdue), "due_soon": len(due_soon),
            "completion_rate": completion_rate, "productivity_score": score,
            "by_status": {s: by_status.get(s, 0) for s in STATUSES},
            "by_priority": {p: by_priority.get(p, 0) for p in PRIORITIES},
            "workload": sorted(workload, key=lambda w: w["open"], reverse=True),
            "projects": projects, "velocity": velocity,
            "logged_hours": round(total_minutes / 60, 1),
            "estimate_hours": round(sum(t["estimate_hours"] or 0 for t in open_tasks), 1),
        }

    def calendar(self, actor, start=None, end=None):
        self.require(actor)
        start = self.clean_date(start, "Start date") or (today() - timedelta(days=7)).isoformat()
        end = self.clean_date(end, "End date") or (today() + timedelta(days=35)).isoformat()
        return [t for t in self.list_tasks(actor)
                if t["due_date"] and start <= t["due_date"] <= end]

    def timeline(self, actor):
        self.require(actor)
        items = []
        for task in self.list_tasks(actor):
            start = task["start_date"] or task["due_date"] or today().isoformat()
            end = task["due_date"] or start
            items.append({**task, "timeline_start": start, "timeline_end": end})
        return sorted(items, key=lambda t: (t["timeline_start"], t["timeline_end"]))

    def state(self, actor):
        self.require(actor)
        return {
            "me": self.public_user(actor),
            "users": self.list_users(actor),
            "workspaces": self.list_workspaces(actor),
            "projects": self.list_projects(actor),
            "tasks": self.list_tasks(actor),
            "labels": self.list_labels(actor),
            "templates": self.list_templates(actor),
            "notifications": self.list_notifications(actor),
            "time_entries": self.list_time_entries(actor),
            "analytics": self.analytics(actor),
            "activity": self.all(
                "SELECT a.*, u.name AS user_name, u.name_ar AS user_name_ar FROM activity_log a"
                " LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 40"),
            "credit": "Abdalmahmoud Adil Alnoor Suliman",
            "credit_ar": "عبدالمحمود عادل النور سليمان",
        }
