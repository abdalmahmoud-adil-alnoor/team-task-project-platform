"""Honest demo seed data, clearly labelled as demo everywhere it appears.

Created by Abdalmahmoud Adil Alnoor Suliman (عبدالمحمود عادل النور سليمان).
All people, projects and numbers below are fictional demo data.
"""
from datetime import timedelta

from .auth import hash_password
from .service import today

DEMO_PASSWORD = "Demo1234"

DEMO_USERS = [
    ("Sara Alharbi (Demo Admin)", "سارة الحربي (مديرة تجريبية)", "admin@demo.example", "admin",
     "Operations Director (Demo)", "مديرة العمليات (تجريبي)", "#6c5ce7"),
    ("Omar Khalid (Demo Manager)", "عمر خالد (مدير تجريبي)", "manager@demo.example", "manager",
     "Project Manager (Demo)", "مدير مشاريع (تجريبي)", "#00b894"),
    ("Lina Nasser (Demo Member)", "لينا ناصر (عضوة تجريبية)", "member@demo.example", "member",
     "Product Designer (Demo)", "مصممة منتج (تجريبي)", "#e17055"),
    ("Yusuf Ahmed (Demo Member)", "يوسف أحمد (عضو تجريبي)", "yusuf@demo.example", "member",
     "Software Engineer (Demo)", "مهندس برمجيات (تجريبي)", "#0984e3"),
    ("Mona Adel (Demo Member)", "منى عادل (عضوة تجريبية)", "mona@demo.example", "member",
     "Data Analyst (Demo)", "محللة بيانات (تجريبي)", "#d63031"),
]

TEMPLATES = [
    ("Product Launch (Demo Template)", "إطلاق منتج (قالب تجريبي)",
     "A ready plan for launching a product with clear owners and dates.",
     "خطة جاهزة لإطلاق منتج بمسؤوليات ومواعيد واضحة.", "product", "#6c5ce7",
     [("Define launch goals", "تحديد أهداف الإطلاق", "high", 3, 4),
      ("Prepare landing page copy", "إعداد نص صفحة الهبوط", "medium", 7, 6),
      ("Build launch checklist", "بناء قائمة تحقق الإطلاق", "high", 10, 3),
      ("Train support team", "تدريب فريق الدعم", "medium", 14, 5),
      ("Review launch metrics", "مراجعة مؤشرات الإطلاق", "high", 21, 4)]),
    ("Marketing Campaign (Demo Template)", "حملة تسويقية (قالب تجريبي)",
     "Plan, design, publish and measure a complete campaign.",
     "تخطيط وتصميم ونشر وقياس حملة كاملة.", "marketing", "#e17055",
     [("Research audience", "دراسة الجمهور", "high", 4, 6),
      ("Write campaign messages", "كتابة رسائل الحملة", "medium", 8, 5),
      ("Design campaign visuals", "تصميم مرئيات الحملة", "medium", 12, 8),
      ("Schedule publishing", "جدولة النشر", "low", 15, 2),
      ("Measure campaign results", "قياس نتائج الحملة", "high", 25, 4)]),
    ("Software Sprint (Demo Template)", "سبرينت برمجي (قالب تجريبي)",
     "A two week sprint from planning to release notes.",
     "سبرينت لمدة أسبوعين من التخطيط حتى ملاحظات الإصدار.", "engineering", "#0984e3",
     [("Plan sprint backlog", "تخطيط قائمة السبرينت", "high", 2, 3),
      ("Implement core feature", "تنفيذ الميزة الأساسية", "urgent", 8, 16),
      ("Write automated tests", "كتابة اختبارات آلية", "high", 10, 8),
      ("Code review and fixes", "مراجعة الكود والإصلاحات", "medium", 12, 6),
      ("Publish release notes", "نشر ملاحظات الإصدار", "low", 14, 2)]),
    ("Client Onboarding (Demo Template)", "تهيئة عميل (قالب تجريبي)",
     "Welcome a new client with a smooth first month.",
     "استقبال عميل جديد بتجربة سلسة في الشهر الأول.", "operations", "#00b894",
     [("Kickoff meeting", "اجتماع الانطلاق", "high", 2, 2),
      ("Collect client requirements", "جمع متطلبات العميل", "high", 5, 4),
      ("Set up client workspace", "إعداد مساحة عمل العميل", "medium", 7, 3),
      ("First progress review", "مراجعة التقدم الأولى", "medium", 14, 2),
      ("Satisfaction check", "قياس رضا العميل", "low", 30, 1)]),
]


def seed_demo(platform):
    """Seed fictional demo data once. Returns a summary dict."""
    existing = platform.one("SELECT id FROM users WHERE email='admin@demo.example'")
    if existing:
        return {"seeded": False, "reason": "Demo data already exists"}
    users = {}
    # Demo accounts share one published demo password, so one salted hash is
    # computed once and reused to keep seeding fast. Real accounts always
    # get their own salt through create_user.
    demo_hash = hash_password(DEMO_PASSWORD)
    for name, name_ar, email, role, title, title_ar, color in DEMO_USERS:
        users[email] = platform.create_user(
            name, email, DEMO_PASSWORD, role, name_ar=name_ar, title=title,
            title_ar=title_ar, color=color, password_hash=demo_hash)
    admin = platform.one("SELECT * FROM users WHERE email='admin@demo.example'")
    manager = platform.one("SELECT * FROM users WHERE email='manager@demo.example'")
    member = users["member@demo.example"]["id"]
    yusuf = users["yusuf@demo.example"]["id"]
    mona = users["mona@demo.example"]["id"]
    mgr_id = users["manager@demo.example"]["id"]

    workspace = platform.create_workspace(
        admin, "Demo Product Workspace", "مساحة عمل المنتج التجريبية",
        "Fictional demo workspace for exploring the platform.",
        "مساحة عمل تجريبية خيالية لاستكشاف المنصة.", "#6c5ce7", is_demo=1)
    workspace2 = platform.create_workspace(
        manager, "Demo Operations Workspace", "مساحة عمل العمليات التجريبية",
        "Fictional demo workspace for operations work.",
        "مساحة عمل تجريبية خيالية لأعمال العمليات.", "#00b894", is_demo=1)

    labels = {}
    for name, name_ar, color in [
            ("Design", "تصميم", "#e17055"), ("Engineering", "هندسة", "#0984e3"),
            ("Data", "بيانات", "#6c5ce7"), ("Marketing", "تسويق", "#fd79a8"),
            ("Urgent client", "عميل عاجل", "#d63031"), ("Research", "بحث", "#00b894")]:
        labels[name] = platform.create_label(manager, name, name_ar, color)["id"]

    def d(offset):
        return (today() + timedelta(days=offset)).isoformat()

    projects = [
        platform.create_project(manager, workspace["id"], "Demo Website Redesign",
                                "إعادة تصميم الموقع التجريبي",
                                "Fictional demo project to redesign a company website.",
                                "مشروع تجريبي خيالي لإعادة تصميم موقع شركة.",
                                "#6c5ce7", d(-14), d(21), is_demo=1),
        platform.create_project(manager, workspace["id"], "Demo Mobile App Launch",
                                "إطلاق التطبيق التجريبي",
                                "Fictional demo project for a mobile app launch.",
                                "مشروع تجريبي خيالي لإطلاق تطبيق جوال.",
                                "#0984e3", d(-7), d(35), is_demo=1),
        platform.create_project(manager, workspace2["id"], "Demo Sales Analytics",
                                "تحليلات المبيعات التجريبية",
                                "Fictional demo project for sales reporting and insight.",
                                "مشروع تجريبي خيالي لتقارير المبيعات والرؤى.",
                                "#00b894", d(-21), d(14), is_demo=1),
    ]
    p1, p2, p3 = [p["id"] for p in projects]

    task_specs = [
        (p1, "Research competitor websites (Demo)", "دراسة مواقع المنافسين (تجريبي)", "done", "high", member, -14, -9, 8, ["Research"]),
        (p1, "Design new homepage (Demo)", "تصميم الصفحة الرئيسية الجديدة (تجريبي)", "in_progress", "urgent", member, -5, 2, 16, ["Design"]),
        (p1, "Write Arabic and English copy (Demo)", "كتابة النص العربي والإنجليزي (تجريبي)", "review", "high", mona, -3, 1, 10, ["Marketing"]),
        (p1, "Build responsive navigation (Demo)", "بناء تنقل متجاوب (تجريبي)", "todo", "medium", yusuf, 1, 7, 12, ["Engineering"]),
        (p1, "Test checkout journey (Demo)", "اختبار رحلة الشراء (تجريبي)", "backlog", "medium", yusuf, 8, 14, 6, ["Engineering"]),
        (p1, "Fix slow image loading (Demo)", "إصلاح بطء تحميل الصور (تجريبي)", "todo", "high", yusuf, -2, -1, 4, ["Engineering", "Urgent client"]),
        (p2, "Define app onboarding flow (Demo)", "تحديد تدفق تهيئة التطبيق (تجريبي)", "done", "high", member, -7, -4, 8, ["Design"]),
        (p2, "Implement login screens (Demo)", "تنفيذ شاشات تسجيل الدخول (تجريبي)", "in_progress", "urgent", yusuf, -2, 3, 14, ["Engineering"]),
        (p2, "Prepare store listing (Demo)", "إعداد صفحة المتجر (تجريبي)", "todo", "medium", mona, 2, 10, 5, ["Marketing"]),
        (p2, "Plan beta testers group (Demo)", "تخطيط مجموعة المختبرين (تجريبي)", "backlog", "low", mgr_id, 5, 18, 4, ["Research"]),
        (p2, "Review privacy wording (Demo)", "مراجعة نصوص الخصوصية (تجريبي)", "review", "high", mgr_id, -1, 2, 3, []),
        (p3, "Clean sales dataset (Demo)", "تنظيف بيانات المبيعات (تجريبي)", "done", "high", mona, -21, -16, 12, ["Data"]),
        (p3, "Build weekly sales dashboard (Demo)", "بناء لوحة مبيعات أسبوعية (تجريبي)", "in_progress", "urgent", mona, -4, 2, 18, ["Data"]),
        (p3, "Forecast next quarter demand (Demo)", "توقع طلب الربع القادم (تجريبي)", "todo", "high", mona, 1, 9, 14, ["Data", "Research"]),
        (p3, "Share insights with managers (Demo)", "مشاركة الرؤى مع المديرين (تجريبي)", "backlog", "medium", mgr_id, 10, 14, 3, ["Data"]),
        (p3, "Validate revenue totals (Demo)", "التحقق من إجماليات الإيرادات (تجريبي)", "done", "medium", yusuf, -10, -8, 6, ["Data"]),
        (p1, "Accessibility review (Demo)", "مراجعة إمكانية الوصول (تجريبي)", "todo", "medium", member, 3, 12, 6, ["Design", "Research"]),
        (p2, "Push notifications design (Demo)", "تصميم إشعارات الدفع (تجريبي)", "todo", "low", member, 4, 16, 7, ["Design"]),
    ]
    created = []
    for project_id, title, title_ar, status, priority, assignee, start_off, due_off, estimate, label_names in task_specs:
        task = platform.create_task(
            manager, project_id, title, title_ar=title_ar,
            description="Fictional demo task. Edit, move, comment and track time freely.",
            description_ar="مهمة تجريبية خيالية. عدّل وانقل وعلّق وسجّل الوقت بحرية.",
            status=status, priority=priority, assignee_id=assignee,
            start_date=d(start_off), due_date=d(due_off), estimate_hours=estimate,
            label_ids=[labels[n] for n in label_names],
            checklist=[
                {"text": "Prepare first draft (Demo)", "text_ar": "إعداد المسودة الأولى (تجريبي)",
                 "done": status in ("review", "done", "in_progress")},
                {"text": "Review with the team (Demo)", "text_ar": "المراجعة مع الفريق (تجريبي)",
                 "done": status == "done"},
                {"text": "Final quality check (Demo)", "text_ar": "فحص الجودة النهائي (تجريبي)",
                 "done": status == "done"},
            ], is_demo=1)
        created.append(task)

    member_row = platform.one("SELECT * FROM users WHERE id=?", (member,))
    mona_row = platform.one("SELECT * FROM users WHERE id=?", (mona,))
    yusuf_row = platform.one("SELECT * FROM users WHERE id=?", (yusuf,))
    platform.add_comment(manager, created[1]["id"],
                         "Demo comment: please keep the hero section light and fast on mobile.")
    platform.add_comment(member_row, created[1]["id"],
                         "تعليق تجريبي: سأشارك نسخة محدثة اليوم بإذن الله.")
    platform.add_comment(mona_row, created[12]["id"],
                         "Demo comment: weekly revenue view is ready for review.")
    platform.log_time(member_row, created[1]["id"], 150, "Demo design session", d(-1))
    platform.log_time(yusuf_row, created[7]["id"], 210, "Demo implementation session", d(-1))
    platform.log_time(mona_row, created[12]["id"], 180, "Demo dashboard session", d(0))
    platform.log_time(mona_row, created[11]["id"], 300, "Demo data cleaning", d(-16))

    for name, name_ar, desc, desc_ar, category, color, items in TEMPLATES:
        payload = [{"title": t, "title_ar": ta, "priority": pr,
                    "due_offset_days": off, "estimate_hours": est,
                    "checklist": [{"text": "Prepare (Demo)", "text_ar": "التحضير (تجريبي)"},
                                  {"text": "Review (Demo)", "text_ar": "المراجعة (تجريبي)"}]}
                   for t, ta, pr, off, est in items]
        platform.create_template(manager, name, payload, name_ar=name_ar,
                                 description=desc, description_ar=desc_ar,
                                 category=category, color=color)
    return {"seeded": True, "users": len(DEMO_USERS), "workspaces": 2,
            "projects": 3, "tasks": len(created), "templates": len(TEMPLATES),
            "demo_password": DEMO_PASSWORD}
