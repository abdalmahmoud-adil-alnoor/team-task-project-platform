"""REST API and static file server, Python standard library only.

Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
"""
import json
import mimetypes
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from .seed import seed_demo
from .service import Platform, PlatformError

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"


def make_handler(platform):
    class Handler(BaseHTTPRequestHandler):
        server_version = "TeamTaskPlatform/1.0"

        def log_message(self, fmt, *args):
            pass

        def send_json(self, payload, status=200):
            body = json.dumps(payload, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("X-Created-By", "Abdalmahmoud Adil Alnoor Suliman")
            self.end_headers()
            self.wfile.write(body)

        def read_json(self):
            length = int(self.headers.get("Content-Length") or 0)
            if length > 1_000_000:
                raise PlatformError("Request body is too large", 413)
            if not length:
                return {}
            try:
                data = json.loads(self.rfile.read(length).decode())
            except (ValueError, UnicodeDecodeError):
                raise PlatformError("Request body must be valid JSON")
            if not isinstance(data, dict):
                raise PlatformError("Request body must be a JSON object")
            return data

        def actor(self):
            header = self.headers.get("Authorization") or ""
            token = header[7:] if header.lower().startswith("bearer ") else ""
            return platform.user_for_token(token), token

        def require_actor(self):
            actor, token = self.actor()
            if not actor:
                raise PlatformError("Authentication required", 401)
            return actor, token

        def do_GET(self):
            self.route("GET")

        def do_POST(self):
            self.route("POST")

        def do_PUT(self):
            self.route("PUT")

        def do_PATCH(self):
            self.route("PATCH")

        def do_DELETE(self):
            self.route("DELETE")

        def route(self, method):
            parsed = urlparse(self.path)
            path = parsed.path.rstrip("/") or "/"
            query = {k: v[0] for k, v in parse_qs(parsed.query).items()}
            try:
                if path.startswith("/api/"):
                    self.api(method, path, query)
                elif method == "GET":
                    self.static(path)
                else:
                    raise PlatformError("Not found", 404)
            except PlatformError as exc:
                self.send_json({"error": str(exc)}, exc.status)
            except Exception as exc:  # keep the API answer JSON shaped
                self.send_json({"error": f"Server error: {exc}"}, 500)

        def static(self, path):
            relative = "index.html" if path == "/" else path.lstrip("/")
            target = (WEB / relative).resolve()
            if WEB.resolve() not in target.parents and target != WEB.resolve():
                raise PlatformError("Not found", 404)
            if not target.is_file():
                target = WEB / "index.html"
            body = target.read_bytes()
            content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
            if content_type.startswith("text/") or content_type in (
                    "application/javascript", "application/json"):
                content_type += "; charset=utf-8"
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "same-origin")
            self.send_header("X-Created-By", "Abdalmahmoud Adil Alnoor Suliman")
            self.end_headers()
            self.wfile.write(body)

        def api(self, method, path, query):
            body = self.read_json() if method in ("POST", "PUT", "PATCH") else {}
            if path == "/api/health" and method == "GET":
                return self.send_json({"ok": True, "service": "Team Task and Project Management Platform",
                                       "created_by": "Abdalmahmoud Adil Alnoor Suliman",
                                       "created_by_ar": "عبدالمحمود عادل النور سليمان"})
            if path == "/api/auth/register" and method == "POST":
                user = platform.register(body.get("name"), body.get("email"),
                                         body.get("password"), body.get("name_ar", ""))
                return self.send_json({"user": user}, 201)
            if path == "/api/auth/login" and method == "POST":
                return self.send_json(platform.login(body.get("email"), body.get("password")))
            if path == "/api/auth/demo" and method == "POST":
                seed_demo(platform)
                email = {"admin": "admin@demo.example", "manager": "manager@demo.example",
                         "member": "member@demo.example"}.get(body.get("role", "manager"))
                if not email:
                    raise PlatformError("Unknown demo role")
                return self.send_json(platform.login(email, "Demo1234"))

            actor, token = self.require_actor()
            match = lambda pattern: re.fullmatch(pattern, path)

            if path == "/api/auth/logout" and method == "POST":
                return self.send_json(platform.logout(token))
            if path == "/api/me" and method == "GET":
                return self.send_json({"user": platform.public_user(actor)})
            if path == "/api/state" and method == "GET":
                return self.send_json(platform.state(actor))
            if path == "/api/analytics" and method == "GET":
                return self.send_json(platform.analytics(actor))
            if path == "/api/calendar" and method == "GET":
                return self.send_json({"tasks": platform.calendar(actor, query.get("start"), query.get("end"))})
            if path == "/api/timeline" and method == "GET":
                return self.send_json({"tasks": platform.timeline(actor)})
            if path == "/api/users" and method == "GET":
                return self.send_json({"users": platform.list_users(actor)})
            if path == "/api/users" and method == "POST":
                return self.send_json({"user": platform.create_user(
                    body.get("name"), body.get("email"), body.get("password"),
                    body.get("role", "member"), name_ar=body.get("name_ar", ""),
                    title=body.get("title", ""), title_ar=body.get("title_ar", ""),
                    color=body.get("color", "#6c5ce7"), actor=actor)}, 201)
            m = match(r"/api/users/(\d+)/role")
            if m and method == "PATCH":
                return self.send_json({"user": platform.update_user_role(actor, int(m.group(1)), body.get("role"))})
            if path == "/api/workspaces" and method == "GET":
                return self.send_json({"workspaces": platform.list_workspaces(actor)})
            if path == "/api/workspaces" and method == "POST":
                return self.send_json({"workspace": platform.create_workspace(
                    actor, body.get("name"), body.get("name_ar", ""), body.get("description", ""),
                    body.get("description_ar", ""), body.get("color", "#6c5ce7"))}, 201)
            if path == "/api/projects" and method == "GET":
                return self.send_json({"projects": platform.list_projects(actor, query.get("workspace_id"))})
            if path == "/api/projects" and method == "POST":
                return self.send_json({"project": platform.create_project(
                    actor, body.get("workspace_id"), body.get("name"), body.get("name_ar", ""),
                    body.get("description", ""), body.get("description_ar", ""),
                    body.get("color", "#00b894"), body.get("start_date"), body.get("due_date"),
                    body.get("status", "active"))}, 201)
            m = match(r"/api/projects/(\d+)")
            if m and method == "GET":
                return self.send_json({"project": platform.get_project(actor, int(m.group(1)))})
            if m and method == "PATCH":
                return self.send_json({"project": platform.update_project(actor, int(m.group(1)), **body)})
            if m and method == "DELETE":
                return self.send_json(platform.delete_project(actor, int(m.group(1))))
            if path == "/api/labels" and method == "GET":
                return self.send_json({"labels": platform.list_labels(actor)})
            if path == "/api/labels" and method == "POST":
                return self.send_json({"label": platform.create_label(
                    actor, body.get("name"), body.get("name_ar", ""), body.get("color", "#6c5ce7"))}, 201)
            if path == "/api/tasks" and method == "GET":
                return self.send_json({"tasks": platform.list_tasks(
                    actor, project_id=query.get("project_id"), status=query.get("status"),
                    priority=query.get("priority"), assignee_id=query.get("assignee_id"),
                    search=query.get("search"), label_id=query.get("label_id"),
                    due_before=query.get("due_before"),
                    overdue_only=query.get("overdue") in ("1", "true"))})
            if path == "/api/tasks" and method == "POST":
                return self.send_json({"task": platform.create_task(
                    actor, body.get("project_id"), body.get("title"), body.get("title_ar", ""),
                    body.get("description", ""), body.get("description_ar", ""),
                    body.get("status", "todo"), body.get("priority", "medium"),
                    body.get("assignee_id"), body.get("start_date"), body.get("due_date"),
                    body.get("estimate_hours", 0), body.get("label_ids"), body.get("checklist"))}, 201)
            m = match(r"/api/tasks/(\d+)")
            if m and method == "GET":
                return self.send_json({"task": platform.get_task(actor, int(m.group(1)))})
            if m and method == "PATCH":
                return self.send_json({"task": platform.update_task(actor, int(m.group(1)), **body)})
            if m and method == "DELETE":
                return self.send_json(platform.delete_task(actor, int(m.group(1))))
            m = match(r"/api/tasks/(\d+)/move")
            if m and method == "POST":
                return self.send_json({"task": platform.move_task(
                    actor, int(m.group(1)), body.get("status"), body.get("position"))})
            m = match(r"/api/tasks/(\d+)/labels")
            if m and method == "PUT":
                return self.send_json({"task": platform.set_task_labels(
                    actor, int(m.group(1)), body.get("label_ids", []))})
            m = match(r"/api/tasks/(\d+)/checklist")
            if m and method == "POST":
                return self.send_json({"item": platform.add_checklist_item(
                    actor, int(m.group(1)), body.get("text"), body.get("text_ar", ""))}, 201)
            m = match(r"/api/checklist/(\d+)")
            if m and method == "PATCH":
                return self.send_json({"item": platform.toggle_checklist_item(
                    actor, int(m.group(1)), body.get("done"))})
            if m and method == "DELETE":
                return self.send_json(platform.delete_checklist_item(actor, int(m.group(1))))
            m = match(r"/api/tasks/(\d+)/comments")
            if m and method == "POST":
                return self.send_json({"comment": platform.add_comment(
                    actor, int(m.group(1)), body.get("body"))}, 201)
            m = match(r"/api/tasks/(\d+)/time")
            if m and method == "POST":
                return self.send_json({"entry": platform.log_time(
                    actor, int(m.group(1)), body.get("minutes"), body.get("note", ""),
                    body.get("entry_date"))}, 201)
            if path == "/api/time" and method == "GET":
                return self.send_json({"entries": platform.list_time_entries(
                    actor, query.get("task_id"), query.get("user_id"))})
            if path == "/api/notifications" and method == "GET":
                return self.send_json({"notifications": platform.list_notifications(
                    actor, query.get("unread") in ("1", "true"))})
            if path == "/api/notifications/read-all" and method == "POST":
                return self.send_json(platform.mark_all_notifications_read(actor))
            m = match(r"/api/notifications/(\d+)/read")
            if m and method == "POST":
                return self.send_json(platform.mark_notification_read(actor, int(m.group(1))))
            if path == "/api/templates" and method == "GET":
                return self.send_json({"templates": platform.list_templates(actor)})
            if path == "/api/templates" and method == "POST":
                return self.send_json({"template": platform.create_template(
                    actor, body.get("name"), body.get("tasks") or body.get("payload"),
                    body.get("name_ar", ""), body.get("description", ""),
                    body.get("description_ar", ""), body.get("category", "general"),
                    body.get("color", "#6c5ce7"))}, 201)
            m = match(r"/api/templates/(\d+)/apply")
            if m and method == "POST":
                return self.send_json(platform.apply_template(
                    actor, int(m.group(1)), body.get("workspace_id"),
                    body.get("project_name"), body.get("assignee_id")), 201)
            raise PlatformError("API route not found", 404)

    return Handler


def serve(db_path="data/platform.db", host="127.0.0.1", port=8000, seed=True):
    platform = Platform(db_path)
    if seed:
        seed_demo(platform)
    server = ThreadingHTTPServer((host, port), make_handler(platform))
    print("Team Task and Project Management Platform")
    print("Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان)")
    print(f"Open http://{host}:{server.server_address[1]}")
    print("Demo accounts use password Demo1234. Demo data is fictional and labelled.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
        platform.close()
    return server
