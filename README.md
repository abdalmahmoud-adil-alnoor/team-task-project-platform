# Team Task and Project Management Platform

## منصة مهام ومشاريع الفريق

Created by **Abdalmahmoud Adil Alnoor Suliman**

من إعداد وتطوير **عبدالمحمود عادل النور سليمان**

A premium, bilingual team task and project management platform with a Kanban
board, Gantt style timeline, calendar, workload balancing, time tracking,
templates, notifications and productivity analytics. The full application
runs on the Python standard library with SQLite and zero external
dependencies. A self contained live demo version runs in the browser with
local storage, with no build step and no CDN.

منصة احترافية ثنائية اللغة لإدارة مهام ومشاريع الفرق، فيها لوحة كانبان وخط
زمني بأسلوب جانت وتقويم وتوازن أعباء العمل وتتبع للوقت وقوالب جاهزة
وإشعارات وتحليلات إنتاجية. يعمل التطبيق الكامل بمكتبة بايثون القياسية مع
قاعدة بيانات SQLite ودون أي اعتماديات خارجية، وتعمل النسخة التجريبية
المباشرة في المتصفح بالتخزين المحلي دون خطوة بناء ودون شبكات توصيل محتوى.

## Highlights

- 10 complete views: dashboard, Kanban board, projects, timeline, calendar,
  workload, analytics, templates, team and notifications.
- 26 product features, listed in full below.
- 41 REST API endpoints with token authentication and role checks.
- Complete Arabic RTL and English interface, 188 translation keys in each
  language, verified at parity.
- Dark and light themes, responsive layout and a mobile navigation bar.
- 36 automated tests covering authentication, roles, projects, tasks,
  labels, checklists, comments, time tracking, templates, analytics,
  notifications and the HTTP API.
- Honest demo data: every demo person, project and task is fictional and
  clearly labelled as demo in both languages.

## Feature list

1. Secure authentication with salted PBKDF2 password hashing and expiring
   session tokens.
2. Three roles with enforced permissions: admin, manager and member.
3. One click demo accounts for admin, manager and member.
4. Workspaces that group related projects, with colors and descriptions.
5. Projects with status, dates, owner and live completion progress.
6. Kanban board with five columns, drag and drop, and touch friendly move
   buttons.
7. Tasks with assignee, reporter, priority, start date, due date and hour
   estimates.
8. Subtasks and checklists with progress shown on every card.
9. Comments on tasks, with notifications to the assignee and reporter.
10. Color labels for tasks, usable as a board filter.
11. Time tracking in minutes per task, with totals per task and per person.
12. Search plus filters by project, person, priority, label and overdue.
13. Gantt style timeline across all projects.
14. Month calendar with tasks on their due dates.
15. Workload view with open work, estimates, capacity and utilization.
16. Analytics charts: status donut, open priority bars and 14 day velocity.
17. Transparent productivity score based on completion and overdue work.
18. Notifications for assignments, comments and status changes, with a
    bell panel and read tracking.
19. Four ready templates, one click application, and saving any project
    back as a reusable template.
20. Team management: admins add members and change roles.
21. Complete Arabic RTL and English translations, including demo content.
22. Dark and light themes with a responsive, mobile friendly layout.
23. REST API with 41 endpoints for every part of the product.
24. SQLite storage, Python standard library only, zero dependencies.
25. Activity feed showing who created, moved, commented and logged time.
26. Browser live demo with local storage persistence and one click reset.

## Quick start

Requirements: Python 3.10 or newer. Nothing to install.

```bash
python3 app.py serve --port 8000
```

Then open http://127.0.0.1:8000 in your browser. Demo data is added on
first run and is clearly labelled as fictional.

Other commands:

```bash
python3 app.py seed
python3 app.py analytics
python3 app.py init
python3 app.py serve --port 8000 --no-seed
```

## Demo accounts

All demo accounts share the password `Demo1234`. They are fictional and
exist only so anyone can explore every role immediately.

| Role | Email | What to try |
| --- | --- | --- |
| Admin | admin@demo.example | Team roles, adding members, full control |
| Manager | manager@demo.example | Projects, tasks, templates, assignments |
| Member | member@demo.example | Own tasks, comments, checklists, time |

Two more fictional demo members, Yusuf and Mona, appear in workload and
analytics so the numbers feel like a real team. Demo seed totals: 5 users,
2 workspaces, 3 projects, 18 tasks, 6 labels and 4 templates. On first
seed the analytics show 4 done, 14 open, 1 overdue, 22 percent completion,
a productivity score of 40 out of 100 and 14 logged hours.

## Live demo

The `live-demo` folder is a complete static version for GitHub Pages or any
static host. It needs no server: data persists in browser local storage,
demo accounts sign in with one click, and a reset button restores the
labelled demo data. See the README inside that folder.

## How it works

The same premium frontend powers both modes. When served by the Python
backend it detects the API and uses real authentication, SQLite storage and
role enforcement. When opened as static files it switches to local storage
with the same interface, the same demo data and the same interactions.

```text
Browser interface (Arabic RTL and English, dark and light)
        |
        +-- Python REST API (41 endpoints, token auth, roles)
        |         |
        |     SQLite database (users, projects, tasks, comments,
        |     checklists, labels, time, notifications, templates)
        |
        +-- Static live demo (browser local storage, one click reset)
```

## Roles and permissions

- Admin: everything, including adding team members and changing roles.
  An admin cannot remove their own admin role.
- Manager: creates workspaces, projects, tasks, labels and templates,
  assigns work and deletes tasks.
- Member: updates tasks assigned to them, moves them on the board, manages
  checklists, comments and logs time. Members cannot reassign tasks or
  create projects.

Passwords are never stored in plain text. They are hashed with
PBKDF2-HMAC-SHA256, 260000 iterations and a random per password salt, and
verified with constant time comparison. Session tokens expire after
7 days.

## Productivity score

The score is simple and transparent, so a team can trust and explain it:

```text
score = completion percent times 0.7
      + 30 if nothing is overdue, otherwise 30 minus 5 per overdue task
      clamped between 0 and 100
```

Workload utilization is estimated open hours divided by weekly capacity.
Above 110 percent is flagged as overloaded, 75 percent and above as busy,
35 percent and above as balanced, and below that as available.

## REST API

Base path: `/api`. Send the token from login as a Bearer authorization
header. Every response is JSON, and errors return a clear message with a
proper HTTP status code.

Main groups:

- Health, register, login, one click demo login, logout and current user.
- Full state, analytics, calendar and timeline for dashboards.
- Users, including admin creation and role changes.
- Workspaces and projects with full create, read, update and delete.
- Tasks with search and filters, move, labels, checklist, comments and
  time entries.
- Notifications with unread filtering and read actions.
- Templates with creation and one click application into a workspace.

Example:

```bash
curl -X POST http://127.0.0.1:8000/api/auth/demo \
  -H "Content-Type: application/json" \
  -d '{"role": "manager"}'
```

## Project structure

```text
app.py                  Command line entry point, serve, seed, analytics
taskplatform/           Backend package
  auth.py               Password hashing and session tokens
  db.py                 SQLite schema and connections
  service.py            Business logic, roles, analytics, templates
  seed.py               Clearly labelled fictional demo data
  server.py             REST API and static file server
web/                    Frontend served by the Python backend
live-demo/              Static browser demo for GitHub Pages
tests/                  36 automated tests
assets/                 Premium preview and feature images, 1200 by 750
make-assets.py          Regenerates the preview images with credit
```

## Tests

```bash
python3 -m unittest discover -s tests -v
```

Result at release: 36 tests, all passing. Coverage includes password
hashing, login and logout, role enforcement on both the service layer and
HTTP, workspace, project and task flows, board moves, search and filters,
labels, checklists, comments with notifications, time totals, template
application, analytics math, calendar and timeline, and static serving.

## Images

Both images are 1200 by 750 and carry the creator credit in English and
Arabic. Regenerate them any time with:

```bash
python3 make-assets.py
```

## License

MIT License. Copyright (c) 2026 Abdalmahmoud Adil Alnoor Suliman.
See the LICENSE file for the full text.

## Credit

Designed and built by **Abdalmahmoud Adil Alnoor Suliman**
(عبدالمحمود عادل النور سليمان), for productive teams everywhere.

## Portfolio

Project page: [Team Task and Project Management Platform by Abdalmahmoud Adil Alnoor Suliman](https://abdalmahmoud-adil.pages.dev/en/projects/team-task-project-platform/) · [Arabic project page](https://abdalmahmoud-adil.pages.dev/ar/projects/team-task-project-platform/) · [Portfolio](https://abdalmahmoud-adil.pages.dev/en/)
