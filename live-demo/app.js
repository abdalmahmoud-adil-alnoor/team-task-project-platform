"use strict";
/* Team Task and Project Management Platform
   Created by Abdalmahmoud Adil Alnoor Suliman
   عبدالمحمود عادل النور سليمان
   Self contained bilingual frontend. Works with the Python REST API when
   served by the backend, and with browser local storage as a live demo. */

const CREDIT = "Abdalmahmoud Adil Alnoor Suliman";
const CREDIT_AR = "عبدالمحمود عادل النور سليمان";
const STORE_KEY = "teamTaskPlatformDemoV1";
const PREF_KEY = "teamTaskPlatformPrefsV1";
const STATUSES = ["backlog", "todo", "in_progress", "review", "done"];
const PRIORITIES = ["low", "medium", "high", "urgent"];

const I18N = {
  en: {
    appName: "Team Task and Project Platform", tagline: "Plan together. Deliver with clarity.",
    heroText: "A premium workspace for teams: Kanban boards, Gantt timeline, calendar, workload balance, time tracking, templates, notifications and productivity analytics in Arabic and English.",
    createdBy: "Created by", demoNote: "Demo data is fictional and clearly labelled. Explore freely, your changes stay in this browser in the live demo.",
    signIn: "Sign in", signInSub: "Choose a one click demo account, or sign in with your account.",
    oneClick: "One click demo accounts", orEmail: "or continue with email", email: "Email", password: "Password",
    name: "Full name", login: "Sign in", register: "Create account", noAccount: "New here? Create a member account.",
    haveAccount: "Already have an account? Sign in.", demoPassword: "Demo password for every demo account",
    dashboard: "Dashboard", board: "Kanban Board", projects: "Projects", timeline: "Timeline",
    calendar: "Calendar", workload: "Workload", analytics: "Analytics", templates: "Templates",
    team: "Team", notifications: "Notifications", logout: "Sign out",
    welcome: "Welcome back", dashboardSub: "Here is what needs attention across your team today.",
    boardSub: "Drag cards between columns, or use the move buttons on touch screens.",
    projectsSub: "Every project with progress, dates and ownership at a glance.",
    timelineSub: "A Gantt style view of planned work across all projects.",
    calendarSub: "Tasks placed on their due dates. Select a task to open it.",
    workloadSub: "Open work, estimated hours and capacity for every team member.",
    analyticsSub: "Productivity, completion, velocity and time insight for the whole team.",
    templatesSub: "Start a complete project in one click from a proven structure.",
    teamSub: "People, roles and capacity. Admins can change roles here.",
    notificationsSub: "Assignments, comments and status changes for you.",
    totalTasks: "Total tasks", openTasks: "Open tasks", completed: "Completed", overdue: "Overdue",
    dueSoon: "Due in 7 days", completion: "Completion rate", productivity: "Productivity score",
    loggedHours: "Logged hours", estimatedOpen: "Estimated open hours", myTasks: "My open tasks",
    needsAttention: "Needs attention", projectProgress: "Project progress", recentActivity: "Recent activity",
    searchPlaceholder: "Search tasks, projects and descriptions", allProjects: "All projects",
    allPeople: "All people", allPriorities: "All priorities", allLabels: "All labels",
    overdueOnly: "Overdue only", clearFilters: "Clear filters", newTask: "New task",
    newProject: "New project", newWorkspace: "New workspace", workspaces: "Workspaces",
    backlog: "Backlog", todo: "To do", in_progress: "In progress", review: "In review", done: "Done",
    low: "Low", medium: "Medium", high: "High", urgent: "Urgent",
    admin: "Admin", manager: "Manager", member: "Member",
    due: "Due", starts: "Starts", unassigned: "Unassigned", noTasks: "No tasks match here yet.",
    noData: "Nothing to show yet.", moveBack: "Back", moveNext: "Next",
    title: "Title", titleAr: "Arabic title", description: "Description", descriptionAr: "Arabic description",
    project: "Project", assignee: "Assignee", priority: "Priority", status: "Status",
    startDate: "Start date", dueDate: "Due date", estimate: "Estimate in hours", labels: "Labels",
    save: "Save changes", create: "Create", cancel: "Cancel", deleteTask: "Delete task",
    checklist: "Subtasks and checklist", addItem: "Add checklist item", add: "Add",
    comments: "Comments", writeComment: "Write a comment", postComment: "Post comment",
    timeTracking: "Time tracking", minutes: "Minutes", timeNote: "What did you work on?",
    logTime: "Log time", totalLogged: "Total logged", hoursShort: "h", minutesShort: "min",
    taskSaved: "Task saved successfully.", taskCreated: "Task created successfully.",
    taskMoved: "Task moved successfully.", taskDeleted: "Task deleted.",
    projectCreated: "Project created successfully.", workspaceCreated: "Workspace created successfully.",
    commentAdded: "Comment added.", timeLogged: "Time logged successfully.",
    templateApplied: "Template applied. Your new project is ready.",
    markAllRead: "Mark all as read", unread: "unread", allRead: "You are all caught up.",
    useTemplate: "Use template", tasksInside: "tasks inside", applyTo: "Apply into workspace",
    projectNameOptional: "Project name, optional", saveAsTemplate: "Save as template",
    templateSaved: "Project saved as a reusable template.",
    byStatus: "Tasks by status", byPriority: "Open tasks by priority", velocity: "Created and completed, last 14 days",
    created: "Created", completedLabel: "Completed", workloadTable: "Team workload detail",
    person: "Person", role: "Role", open: "Open", estimateHours: "Estimated hours",
    capacity: "Weekly capacity", utilization: "Utilization", progress: "Progress",
    active: "Active", paused: "Paused", archived: "Archived",
    workspace: "Workspace", color: "Color", owner: "Owner", dates: "Dates",
    addUser: "Add team member", userAdded: "Team member added.", roleUpdated: "Role updated.",
    confirmDelete: "Delete this task permanently?", yesDelete: "Yes, delete",
    requiredFields: "Please complete the required fields.",
    invalidLogin: "Invalid email or password. Demo password is Demo1234.",
    registered: "Account created. You can sign in now.",
    resetDemo: "Reset demo data", demoReset: "Demo data has been reset.",
    lightMode: "Light mode", darkMode: "Dark mode", language: "العربية",
    today: "Today", previous: "Previous", next: "Next",
    features: ["Kanban board", "Gantt timeline", "Calendar", "Workload", "Time tracking", "Analytics", "Templates", "Arabic and English"],
    footerText: "Team Task and Project Management Platform. Built with care for productive teams.",
    openTask: "Open task", checklistDone: "checklist done", commentsCount: "comments",
    balanced: "Balanced", busy: "Busy", overloaded: "Overloaded", available: "Available",
    scoreHint: "Based on completion and overdue work", completionHint: "of all tasks are done",
    overdueHint: "need attention now", openHint: "still in motion",
    viewBoard: "Open board", viewAnalytics: "View analytics",
    activityCreated: "created", activityMoved: "moved", activityComment: "commented on",
    activityTime: "logged time on", activityProject: "created a project",
    memberHint: "Members can update tasks assigned to them.",
    managerHint: "Managers can create projects, tasks and templates.",
    adminHint: "Admins have full control including team roles."
  },
  ar: {
    appName: "منصة مهام ومشاريع الفريق", tagline: "خططوا معاً. وأنجزوا بوضوح.",
    heroText: "مساحة عمل احترافية للفرق: لوحة كانبان، وخط زمني بأسلوب جانت، وتقويم، وتوازن أعباء العمل، وتتبع للوقت، وقوالب جاهزة، وإشعارات، وتحليلات إنتاجية بالعربية والإنجليزية.",
    createdBy: "من إعداد وتطوير", demoNote: "بيانات العرض خيالية وموسومة بوضوح. استكشف بحرية، وتغييراتك تبقى في هذا المتصفح في العرض التجريبي.",
    signIn: "تسجيل الدخول", signInSub: "اختر حساباً تجريبياً بنقرة واحدة، أو سجل الدخول بحسابك.",
    oneClick: "حسابات تجريبية بنقرة واحدة", orEmail: "أو تابع بالبريد الإلكتروني", email: "البريد الإلكتروني", password: "كلمة المرور",
    name: "الاسم الكامل", login: "تسجيل الدخول", register: "إنشاء حساب", noAccount: "جديد هنا؟ أنشئ حساب عضو.",
    haveAccount: "لديك حساب بالفعل؟ سجل الدخول.", demoPassword: "كلمة مرور كل الحسابات التجريبية",
    dashboard: "لوحة القيادة", board: "لوحة كانبان", projects: "المشاريع", timeline: "الخط الزمني",
    calendar: "التقويم", workload: "أعباء العمل", analytics: "التحليلات", templates: "القوالب",
    team: "الفريق", notifications: "الإشعارات", logout: "تسجيل الخروج",
    welcome: "مرحباً بعودتك", dashboardSub: "إليك ما يحتاج إلى انتباه فريقك اليوم.",
    boardSub: "اسحب البطاقات بين الأعمدة، أو استخدم أزرار النقل على شاشات اللمس.",
    projectsSub: "كل مشروع مع تقدمه ومواعيده ومسؤوليته في نظرة واحدة.",
    timelineSub: "عرض بأسلوب جانت للأعمال المخططة في كل المشاريع.",
    calendarSub: "المهام مرتبة على مواعيد استحقاقها. اختر مهمة لفتحها.",
    workloadSub: "العمل المفتوح والساعات المقدرة والسعة لكل عضو في الفريق.",
    analyticsSub: "رؤى الإنتاجية والإنجاز والسرعة والوقت للفريق كله.",
    templatesSub: "ابدأ مشروعاً كاملاً بنقرة واحدة من بنية مجربة.",
    teamSub: "الأشخاص والأدوار والسعة. يمكن للمديرين العامين تغيير الأدوار هنا.",
    notificationsSub: "الإسنادات والتعليقات وتغييرات الحالة الخاصة بك.",
    totalTasks: "إجمالي المهام", openTasks: "المهام المفتوحة", completed: "المكتملة", overdue: "المتأخرة",
    dueSoon: "تستحق خلال ٧ أيام", completion: "معدل الإنجاز", productivity: "نقاط الإنتاجية",
    loggedHours: "الساعات المسجلة", estimatedOpen: "ساعات العمل المفتوح المقدرة", myTasks: "مهامي المفتوحة",
    needsAttention: "يحتاج إلى انتباه", projectProgress: "تقدم المشاريع", recentActivity: "النشاط الأخير",
    searchPlaceholder: "ابحث في المهام والمشاريع والأوصاف", allProjects: "كل المشاريع",
    allPeople: "كل الأشخاص", allPriorities: "كل الأولويات", allLabels: "كل الوسوم",
    overdueOnly: "المتأخرة فقط", clearFilters: "مسح المرشحات", newTask: "مهمة جديدة",
    newProject: "مشروع جديد", newWorkspace: "مساحة عمل جديدة", workspaces: "مساحات العمل",
    backlog: "قائمة الانتظار", todo: "للتنفيذ", in_progress: "قيد التنفيذ", review: "قيد المراجعة", done: "مكتملة",
    low: "منخفضة", medium: "متوسطة", high: "عالية", urgent: "عاجلة",
    admin: "مدير عام", manager: "مدير", member: "عضو",
    due: "الاستحقاق", starts: "البداية", unassigned: "غير مسندة", noTasks: "لا توجد مهام مطابقة هنا بعد.",
    noData: "لا يوجد ما يعرض بعد.", moveBack: "رجوع", moveNext: "التالي",
    title: "العنوان", titleAr: "العنوان بالعربية", description: "الوصف", descriptionAr: "الوصف بالعربية",
    project: "المشروع", assignee: "المسند إليه", priority: "الأولوية", status: "الحالة",
    startDate: "تاريخ البداية", dueDate: "تاريخ الاستحقاق", estimate: "التقدير بالساعات", labels: "الوسوم",
    save: "حفظ التغييرات", create: "إنشاء", cancel: "إلغاء", deleteTask: "حذف المهمة",
    checklist: "المهام الفرعية وقائمة التحقق", addItem: "أضف عنصراً لقائمة التحقق", add: "إضافة",
    comments: "التعليقات", writeComment: "اكتب تعليقاً", postComment: "نشر التعليق",
    timeTracking: "تتبع الوقت", minutes: "الدقائق", timeNote: "على ماذا عملت؟",
    logTime: "تسجيل الوقت", totalLogged: "إجمالي المسجل", hoursShort: "ساعة", minutesShort: "دقيقة",
    taskSaved: "تم حفظ المهمة بنجاح.", taskCreated: "تم إنشاء المهمة بنجاح.",
    taskMoved: "تم نقل المهمة بنجاح.", taskDeleted: "تم حذف المهمة.",
    projectCreated: "تم إنشاء المشروع بنجاح.", workspaceCreated: "تم إنشاء مساحة العمل بنجاح.",
    commentAdded: "تمت إضافة التعليق.", timeLogged: "تم تسجيل الوقت بنجاح.",
    templateApplied: "تم تطبيق القالب. مشروعك الجديد جاهز.",
    markAllRead: "تعليم الكل كمقروء", unread: "غير مقروء", allRead: "أنت مطلع على كل شيء.",
    useTemplate: "استخدام القالب", tasksInside: "مهام بداخله", applyTo: "التطبيق داخل مساحة العمل",
    projectNameOptional: "اسم المشروع، اختياري", saveAsTemplate: "حفظ كقالب",
    templateSaved: "تم حفظ المشروع كقالب قابل لإعادة الاستخدام.",
    byStatus: "المهام حسب الحالة", byPriority: "المهام المفتوحة حسب الأولوية", velocity: "المنشأة والمكتملة، آخر ١٤ يوماً",
    created: "منشأة", completedLabel: "مكتملة", workloadTable: "تفاصيل أعباء عمل الفريق",
    person: "الشخص", role: "الدور", open: "مفتوحة", estimateHours: "الساعات المقدرة",
    capacity: "السعة الأسبوعية", utilization: "نسبة الاستخدام", progress: "التقدم",
    active: "نشط", paused: "متوقف مؤقتاً", archived: "مؤرشف",
    workspace: "مساحة العمل", color: "اللون", owner: "المالك", dates: "المواعيد",
    addUser: "إضافة عضو للفريق", userAdded: "تمت إضافة عضو الفريق.", roleUpdated: "تم تحديث الدور.",
    confirmDelete: "حذف هذه المهمة نهائياً؟", yesDelete: "نعم، احذف",
    requiredFields: "يرجى إكمال الحقول المطلوبة.",
    invalidLogin: "البريد أو كلمة المرور غير صحيحة. كلمة مرور العرض هي Demo1234.",
    registered: "تم إنشاء الحساب. يمكنك تسجيل الدخول الآن.",
    resetDemo: "إعادة تعيين بيانات العرض", demoReset: "تمت إعادة تعيين بيانات العرض.",
    lightMode: "الوضع الفاتح", darkMode: "الوضع الداكن", language: "English",
    today: "اليوم", previous: "السابق", next: "التالي",
    features: ["لوحة كانبان", "خط زمني جانت", "تقويم", "أعباء العمل", "تتبع الوقت", "تحليلات", "قوالب", "العربية والإنجليزية"],
    footerText: "منصة مهام ومشاريع الفريق. بنيت بعناية لفرق منتجة.",
    openTask: "فتح المهمة", checklistDone: "من قائمة التحقق مكتمل", commentsCount: "تعليقات",
    balanced: "متوازن", busy: "مشغول", overloaded: "مثقل", available: "متاح",
    scoreHint: "بناء على الإنجاز والعمل المتأخر", completionHint: "من كل المهام مكتملة",
    overdueHint: "تحتاج إلى انتباه الآن", openHint: "ما زالت قيد الحركة",
    viewBoard: "فتح اللوحة", viewAnalytics: "عرض التحليلات",
    activityCreated: "أنشأ", activityMoved: "نقل", activityComment: "علق على",
    activityTime: "سجل وقتاً على", activityProject: "أنشأ مشروعاً",
    memberHint: "يمكن للأعضاء تحديث المهام المسندة إليهم.",
    managerHint: "يمكن للمديرين إنشاء المشاريع والمهام والقوالب.",
    adminHint: "للمديرين العامين تحكم كامل بما فيه أدوار الفريق."
  }
};

let prefs = { lang: "en", theme: "light" };
try { prefs = Object.assign(prefs, JSON.parse(localStorage.getItem(PREF_KEY) || "{}")); } catch (e) {}
let lang = prefs.lang === "ar" ? "ar" : "en";
let theme = prefs.theme === "dark" ? "dark" : "light";
let view = "dashboard";
let state = null;
let me = null;
let apiMode = false;
let apiToken = localStorage.getItem("teamTaskPlatformToken") || "";
let showAuthRegister = false;
let showNotifications = false;
let calendarCursor = new Date(); calendarCursor.setDate(1);
let filters = { search: "", project: "", assignee: "", priority: "", label: "", overdue: false };

const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
const esc = (value) => String(value == null ? "" : value)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const pick = (obj, enKey, arKey) => lang === "ar" ? (obj[arKey] || obj[enKey] || "") : (obj[enKey] || obj[arKey] || "");
const todayStr = () => new Date().toISOString().slice(0, 10);
const offsetDate = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().slice(0, 10); };
const fmtDate = (value) => {
  if (!value) return "";
  const d = new Date(value + "T12:00:00");
  return d.toLocaleDateString(lang === "ar" ? "ar-SA-u-nu-latn" : "en-GB",
    { day: "numeric", month: "short", year: "numeric" });
};
const initials = (name) => String(name || "?").replace(/\(.*?\)/g, "").trim().split(/\s+/)
  .slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const userById = (id) => (state.users || []).find((u) => Number(u.id) === Number(id));
const projectById = (id) => (state.projects || []).find((p) => Number(p.id) === Number(id));
const taskById = (id) => (state.tasks || []).find((x) => Number(x.id) === Number(id));
const isManager = () => me && (me.role === "manager" || me.role === "admin");
const isAdmin = () => me && me.role === "admin";
const nextId = (list) => Math.max(0, ...list.map((x) => Number(x.id) || 0)) + 1;

function savePrefs() {
  localStorage.setItem(PREF_KEY, JSON.stringify({ lang, theme }));
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = theme;
}
function toast(message, isError) {
  document.querySelectorAll(".toast").forEach((el) => el.remove());
  const el = document.createElement("div");
  el.className = "toast" + (isError ? " error" : "");
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

/* ---------- Demo seed, fictional and labelled ---------- */
function demoSeed() {
  const users = [
    { id: 1, name: "Sara Alharbi (Demo Admin)", name_ar: "سارة الحربي (مديرة تجريبية)", email: "admin@demo.example", password: "Demo1234", role: "admin", title: "Operations Director (Demo)", title_ar: "مديرة العمليات (تجريبي)", color: "#6c5ce7", capacity_hours: 40 },
    { id: 2, name: "Omar Khalid (Demo Manager)", name_ar: "عمر خالد (مدير تجريبي)", email: "manager@demo.example", password: "Demo1234", role: "manager", title: "Project Manager (Demo)", title_ar: "مدير مشاريع (تجريبي)", color: "#00b894", capacity_hours: 40 },
    { id: 3, name: "Lina Nasser (Demo Member)", name_ar: "لينا ناصر (عضوة تجريبية)", email: "member@demo.example", password: "Demo1234", role: "member", title: "Product Designer (Demo)", title_ar: "مصممة منتج (تجريبي)", color: "#e17055", capacity_hours: 40 },
    { id: 4, name: "Yusuf Ahmed (Demo Member)", name_ar: "يوسف أحمد (عضو تجريبي)", email: "yusuf@demo.example", password: "Demo1234", role: "member", title: "Software Engineer (Demo)", title_ar: "مهندس برمجيات (تجريبي)", color: "#0984e3", capacity_hours: 40 },
    { id: 5, name: "Mona Adel (Demo Member)", name_ar: "منى عادل (عضوة تجريبية)", email: "mona@demo.example", password: "Demo1234", role: "member", title: "Data Analyst (Demo)", title_ar: "محللة بيانات (تجريبي)", color: "#d63031", capacity_hours: 36 }
  ];
  const workspaces = [
    { id: 1, name: "Demo Product Workspace", name_ar: "مساحة عمل المنتج التجريبية", description: "Fictional demo workspace for exploring the platform.", description_ar: "مساحة عمل تجريبية خيالية لاستكشاف المنصة.", color: "#6c5ce7", owner_id: 1, is_demo: 1 },
    { id: 2, name: "Demo Operations Workspace", name_ar: "مساحة عمل العمليات التجريبية", description: "Fictional demo workspace for operations work.", description_ar: "مساحة عمل تجريبية خيالية لأعمال العمليات.", color: "#00b894", owner_id: 2, is_demo: 1 }
  ];
  const projects = [
    { id: 1, workspace_id: 1, name: "Demo Website Redesign", name_ar: "إعادة تصميم الموقع التجريبي", description: "Fictional demo project to redesign a company website.", description_ar: "مشروع تجريبي خيالي لإعادة تصميم موقع شركة.", status: "active", color: "#6c5ce7", start_date: offsetDate(-14), due_date: offsetDate(21), owner_id: 2, is_demo: 1 },
    { id: 2, workspace_id: 1, name: "Demo Mobile App Launch", name_ar: "إطلاق التطبيق التجريبي", description: "Fictional demo project for a mobile app launch.", description_ar: "مشروع تجريبي خيالي لإطلاق تطبيق جوال.", status: "active", color: "#0984e3", start_date: offsetDate(-7), due_date: offsetDate(35), owner_id: 2, is_demo: 1 },
    { id: 3, workspace_id: 2, name: "Demo Sales Analytics", name_ar: "تحليلات المبيعات التجريبية", description: "Fictional demo project for sales reporting and insight.", description_ar: "مشروع تجريبي خيالي لتقارير المبيعات والرؤى.", status: "active", color: "#00b894", start_date: offsetDate(-21), due_date: offsetDate(14), owner_id: 2, is_demo: 1 }
  ];
  const labels = [
    { id: 1, name: "Design", name_ar: "تصميم", color: "#e17055" },
    { id: 2, name: "Engineering", name_ar: "هندسة", color: "#0984e3" },
    { id: 3, name: "Data", name_ar: "بيانات", color: "#6c5ce7" },
    { id: 4, name: "Marketing", name_ar: "تسويق", color: "#d63384" },
    { id: 5, name: "Urgent client", name_ar: "عميل عاجل", color: "#d63031" },
    { id: 6, name: "Research", name_ar: "بحث", color: "#00b894" }
  ];
  const specs = [
    [1, "Research competitor websites (Demo)", "دراسة مواقع المنافسين (تجريبي)", "done", "high", 3, -14, -9, 8, [6]],
    [1, "Design new homepage (Demo)", "تصميم الصفحة الرئيسية الجديدة (تجريبي)", "in_progress", "urgent", 3, -5, 2, 16, [1]],
    [1, "Write Arabic and English copy (Demo)", "كتابة النص العربي والإنجليزي (تجريبي)", "review", "high", 5, -3, 1, 10, [4]],
    [1, "Build responsive navigation (Demo)", "بناء تنقل متجاوب (تجريبي)", "todo", "medium", 4, 1, 7, 12, [2]],
    [1, "Test checkout journey (Demo)", "اختبار رحلة الشراء (تجريبي)", "backlog", "medium", 4, 8, 14, 6, [2]],
    [1, "Fix slow image loading (Demo)", "إصلاح بطء تحميل الصور (تجريبي)", "todo", "high", 4, -2, -1, 4, [2, 5]],
    [2, "Define app onboarding flow (Demo)", "تحديد تدفق تهيئة التطبيق (تجريبي)", "done", "high", 3, -7, -4, 8, [1]],
    [2, "Implement login screens (Demo)", "تنفيذ شاشات تسجيل الدخول (تجريبي)", "in_progress", "urgent", 4, -2, 3, 14, [2]],
    [2, "Prepare store listing (Demo)", "إعداد صفحة المتجر (تجريبي)", "todo", "medium", 5, 2, 10, 5, [4]],
    [2, "Plan beta testers group (Demo)", "تخطيط مجموعة المختبرين (تجريبي)", "backlog", "low", 2, 5, 18, 4, [6]],
    [2, "Review privacy wording (Demo)", "مراجعة نصوص الخصوصية (تجريبي)", "review", "high", 2, -1, 2, 3, []],
    [3, "Clean sales dataset (Demo)", "تنظيف بيانات المبيعات (تجريبي)", "done", "high", 5, -21, -16, 12, [3]],
    [3, "Build weekly sales dashboard (Demo)", "بناء لوحة مبيعات أسبوعية (تجريبي)", "in_progress", "urgent", 5, -4, 2, 18, [3]],
    [3, "Forecast next quarter demand (Demo)", "توقع طلب الربع القادم (تجريبي)", "todo", "high", 5, 1, 9, 14, [3, 6]],
    [3, "Share insights with managers (Demo)", "مشاركة الرؤى مع المديرين (تجريبي)", "backlog", "medium", 2, 10, 14, 3, [3]],
    [3, "Validate revenue totals (Demo)", "التحقق من إجماليات الإيرادات (تجريبي)", "done", "medium", 4, -10, -8, 6, [3]],
    [1, "Accessibility review (Demo)", "مراجعة إمكانية الوصول (تجريبي)", "todo", "medium", 3, 3, 12, 6, [1, 6]],
    [2, "Push notifications design (Demo)", "تصميم إشعارات الدفع (تجريبي)", "todo", "low", 3, 4, 16, 7, [1]]
  ];
  let commentId = 1, checklistId = 1;
  const tasks = specs.map((s, i) => ({
    id: i + 1, project_id: s[0], title: s[1], title_ar: s[2],
    description: "Fictional demo task. Edit, move, comment and track time freely.",
    description_ar: "مهمة تجريبية خيالية. عدّل وانقل وعلّق وسجّل الوقت بحرية.",
    status: s[3], priority: s[4], assignee_id: s[5], reporter_id: 2,
    start_date: offsetDate(s[6]), due_date: offsetDate(s[7]), estimate_hours: s[8],
    position: i, is_demo: 1,
    created_at: offsetDate(Math.max(-13, s[6])) + "T09:00:00",
    completed_at: s[3] === "done" ? offsetDate(Math.max(-13, s[7])) + "T15:00:00" : null,
    labels: labels.filter((l) => s[9].includes(l.id)),
    checklist: [
      { id: checklistId++, text: "Prepare first draft (Demo)", text_ar: "إعداد المسودة الأولى (تجريبي)", done: ["review", "done", "in_progress"].includes(s[3]) ? 1 : 0 },
      { id: checklistId++, text: "Review with the team (Demo)", text_ar: "المراجعة مع الفريق (تجريبي)", done: s[3] === "done" ? 1 : 0 },
      { id: checklistId++, text: "Final quality check (Demo)", text_ar: "فحص الجودة النهائي (تجريبي)", done: s[3] === "done" ? 1 : 0 }
    ],
    comments: [], time_minutes: 0
  }));
  tasks[1].comments.push(
    { id: commentId++, user_id: 2, user_name: users[1].name, user_name_ar: users[1].name_ar, user_color: users[1].color, body: "Demo comment: please keep the hero section light and fast on mobile.", created_at: offsetDate(-1) + "T10:00:00" },
    { id: commentId++, user_id: 3, user_name: users[2].name, user_name_ar: users[2].name_ar, user_color: users[2].color, body: "تعليق تجريبي: سأشارك نسخة محدثة اليوم بإذن الله.", created_at: offsetDate(-1) + "T11:00:00" });
  tasks[12].comments.push(
    { id: commentId++, user_id: 5, user_name: users[4].name, user_name_ar: users[4].name_ar, user_color: users[4].color, body: "Demo comment: weekly revenue view is ready for review.", created_at: todayStr() + "T09:30:00" });
  const timeEntries = [
    { id: 1, task_id: 2, user_id: 3, minutes: 150, note: "Demo design session", entry_date: offsetDate(-1) },
    { id: 2, task_id: 8, user_id: 4, minutes: 210, note: "Demo implementation session", entry_date: offsetDate(-1) },
    { id: 3, task_id: 13, user_id: 5, minutes: 180, note: "Demo dashboard session", entry_date: todayStr() },
    { id: 4, task_id: 12, user_id: 5, minutes: 300, note: "Demo data cleaning", entry_date: offsetDate(-16) }
  ];
  timeEntries.forEach((e) => { const task = tasks.find((x) => x.id === e.task_id); if (task) task.time_minutes += e.minutes; });
  const mkTemplate = (id, name, nameAr, desc, descAr, category, color, items) => ({
    id, name, name_ar: nameAr, description: desc, description_ar: descAr, category, color,
    tasks: items.map((x) => ({ title: x[0], title_ar: x[1], priority: x[2], due_offset_days: x[3], estimate_hours: x[4],
      checklist: [{ text: "Prepare (Demo)", text_ar: "التحضير (تجريبي)" }, { text: "Review (Demo)", text_ar: "المراجعة (تجريبي)" }] }))
  });
  const templates = [
    mkTemplate(1, "Product Launch (Demo Template)", "إطلاق منتج (قالب تجريبي)", "A ready plan for launching a product with clear owners and dates.", "خطة جاهزة لإطلاق منتج بمسؤوليات ومواعيد واضحة.", "product", "#6c5ce7",
      [["Define launch goals", "تحديد أهداف الإطلاق", "high", 3, 4], ["Prepare landing page copy", "إعداد نص صفحة الهبوط", "medium", 7, 6], ["Build launch checklist", "بناء قائمة تحقق الإطلاق", "high", 10, 3], ["Train support team", "تدريب فريق الدعم", "medium", 14, 5], ["Review launch metrics", "مراجعة مؤشرات الإطلاق", "high", 21, 4]]),
    mkTemplate(2, "Marketing Campaign (Demo Template)", "حملة تسويقية (قالب تجريبي)", "Plan, design, publish and measure a complete campaign.", "تخطيط وتصميم ونشر وقياس حملة كاملة.", "marketing", "#e17055",
      [["Research audience", "دراسة الجمهور", "high", 4, 6], ["Write campaign messages", "كتابة رسائل الحملة", "medium", 8, 5], ["Design campaign visuals", "تصميم مرئيات الحملة", "medium", 12, 8], ["Schedule publishing", "جدولة النشر", "low", 15, 2], ["Measure campaign results", "قياس نتائج الحملة", "high", 25, 4]]),
    mkTemplate(3, "Software Sprint (Demo Template)", "سبرينت برمجي (قالب تجريبي)", "A two week sprint from planning to release notes.", "سبرينت لمدة أسبوعين من التخطيط حتى ملاحظات الإصدار.", "engineering", "#0984e3",
      [["Plan sprint backlog", "تخطيط قائمة السبرينت", "high", 2, 3], ["Implement core feature", "تنفيذ الميزة الأساسية", "urgent", 8, 16], ["Write automated tests", "كتابة اختبارات آلية", "high", 10, 8], ["Code review and fixes", "مراجعة الكود والإصلاحات", "medium", 12, 6], ["Publish release notes", "نشر ملاحظات الإصدار", "low", 14, 2]]),
    mkTemplate(4, "Client Onboarding (Demo Template)", "تهيئة عميل (قالب تجريبي)", "Welcome a new client with a smooth first month.", "استقبال عميل جديد بتجربة سلسة في الشهر الأول.", "operations", "#00b894",
      [["Kickoff meeting", "اجتماع الانطلاق", "high", 2, 2], ["Collect client requirements", "جمع متطلبات العميل", "high", 5, 4], ["Set up client workspace", "إعداد مساحة عمل العميل", "medium", 7, 3], ["First progress review", "مراجعة التقدم الأولى", "medium", 14, 2], ["Satisfaction check", "قياس رضا العميل", "low", 30, 1]])
  ];
  const notifications = users.map((u, i) => ({
    id: i + 1, user_id: u.id, kind: "assignment",
    title: "Welcome to the demo workspace", title_ar: "مرحباً بك في مساحة العمل التجريبية",
    body: "Fictional demo notification. Explore the board, timeline and analytics.",
    body_ar: "إشعار تجريبي خيالي. استكشف اللوحة والخط الزمني والتحليلات.",
    task_id: 2, is_read: 0, created_at: todayStr() + "T08:00:00"
  }));
  const activity = [
    { id: 3, user_id: 5, user_name: users[4].name, user_name_ar: users[4].name_ar, action: "task.comment", detail: tasks[12].title, created_at: todayStr() + "T09:30:00" },
    { id: 2, user_id: 3, user_name: users[2].name, user_name_ar: users[2].name_ar, action: "task.time", detail: tasks[1].title, created_at: offsetDate(-1) + "T12:00:00" },
    { id: 1, user_id: 2, user_name: users[1].name, user_name_ar: users[1].name_ar, action: "project.created", detail: projects[0].name, created_at: offsetDate(-14) + "T09:00:00" }
  ];
  return { users, workspaces, projects, tasks, labels, templates, notifications,
           time_entries: timeEntries, activity, sessionUserId: null };
}

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) { state = JSON.parse(raw); return; }
  } catch (e) {}
  state = demoSeed();
  saveLocal();
}
function saveLocal() { if (!apiMode) localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function refreshTaskDerived() {
  (state.tasks || []).forEach((task) => {
    task.overdue = Boolean(task.due_date && task.status !== "done" && task.due_date < todayStr());
    const project = projectById(task.project_id);
    if (project) { task.project_name = project.name; task.project_name_ar = project.name_ar; task.project_color = project.color; }
    const assignee = userById(task.assignee_id);
    task.assignee_name = assignee ? assignee.name : null;
    task.assignee_name_ar = assignee ? assignee.name_ar : null;
    task.assignee_color = assignee ? assignee.color : null;
  });
  (state.projects || []).forEach((project) => {
    const list = state.tasks.filter((x) => Number(x.project_id) === Number(project.id));
    project.task_total = list.length;
    project.task_done = list.filter((x) => x.status === "done").length;
    project.progress = list.length ? Math.round(100 * project.task_done / list.length) : 0;
  });
}

/* ---------- API layer with local fallback ---------- */
async function api(path, method, body) {
  const response = await fetch(path, {
    method: method || "GET",
    headers: { "Content-Type": "application/json", ...(apiToken ? { Authorization: "Bearer " + apiToken } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}
async function detectApi() {
  if (location.protocol === "file:") return false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const response = await fetch("api/health", { signal: controller.signal });
    clearTimeout(timer);
    if (!response.ok) return false;
    const data = await response.json();
    return Boolean(data.ok);
  } catch (e) { return false; }
}
async function reloadState() {
  if (apiMode) {
    const data = await api("api/state");
    state = data; me = data.me;
  }
  refreshTaskDerived();
}
async function mutate(apiCall, localCall, successMessage) {
  try {
    if (apiMode) { await apiCall(); await reloadState(); }
    else { localCall(); saveLocal(); refreshTaskDerived(); }
    if (successMessage) toast(successMessage);
    render();
    return true;
  } catch (error) {
    toast(error.message || String(error), true);
    return false;
  }
}
function localNotify(userId, title, titleAr, taskId, kind) {
  if (!userId || Number(userId) === Number(me.id)) return;
  state.notifications.unshift({ id: nextId(state.notifications), user_id: Number(userId),
    kind: kind || "info", title, title_ar: titleAr, body: "", body_ar: "",
    task_id: taskId || null, is_read: 0, created_at: new Date().toISOString() });
}
function localActivity(action, detail) {
  state.activity.unshift({ id: nextId(state.activity), user_id: me.id,
    user_name: me.name, user_name_ar: me.name_ar, action, detail,
    created_at: new Date().toISOString() });
  state.activity = state.activity.slice(0, 60);
}

/* ---------- Analytics computed from current state ---------- */
function computeAnalytics() {
  const tasks = state.tasks || [];
  const done = tasks.filter((x) => x.status === "done");
  const open = tasks.filter((x) => x.status !== "done");
  const overdue = open.filter((x) => x.due_date && x.due_date < todayStr());
  const dueSoon = open.filter((x) => x.due_date && x.due_date >= todayStr() && x.due_date <= offsetDate(7));
  const byStatus = {}; STATUSES.forEach((s) => byStatus[s] = tasks.filter((x) => x.status === s).length);
  const byPriority = {}; PRIORITIES.forEach((p) => byPriority[p] = open.filter((x) => x.priority === p).length);
  const workload = (state.users || []).map((user) => {
    const mine = tasks.filter((x) => Number(x.assignee_id) === Number(user.id));
    const mineOpen = mine.filter((x) => x.status !== "done");
    const estimate = mineOpen.reduce((sum, x) => sum + Number(x.estimate_hours || 0), 0);
    const minutes = (state.time_entries || []).filter((e) => Number(e.user_id) === Number(user.id))
      .reduce((sum, e) => sum + Number(e.minutes || 0), 0);
    return { user, open: mineOpen.length, done: mine.length - mineOpen.length,
      overdue: mineOpen.filter((x) => x.due_date && x.due_date < todayStr()).length,
      estimate: Math.round(estimate * 10) / 10, capacity: user.capacity_hours || 40,
      utilization: user.capacity_hours ? Math.round(100 * estimate / user.capacity_hours) : 0,
      logged: Math.round(minutes / 6) / 10 };
  }).sort((a, b) => b.open - a.open);
  const velocity = [];
  for (let i = 13; i >= 0; i--) {
    const day = offsetDate(-i);
    velocity.push({ date: day,
      created: tasks.filter((x) => String(x.created_at || "").slice(0, 10) === day).length,
      completed: tasks.filter((x) => String(x.completed_at || "").slice(0, 10) === day).length });
  }
  const completion = tasks.length ? Math.round(100 * done.length / tasks.length) : 0;
  const score = Math.max(0, Math.min(100, Math.round(completion * 0.7 +
    (overdue.length ? Math.max(0, 30 - overdue.length * 5) : 30))));
  return { total: tasks.length, done: done.length, open: open.length, overdue: overdue.length,
    dueSoon: dueSoon.length, completion, score, byStatus, byPriority, workload, velocity,
    loggedHours: Math.round((state.time_entries || []).reduce((s, e) => s + Number(e.minutes || 0), 0) / 6) / 10,
    estimateOpen: Math.round(open.reduce((s, x) => s + Number(x.estimate_hours || 0), 0) * 10) / 10 };
}
function filteredTasks() {
  const q = filters.search.trim().toLowerCase();
  return (state.tasks || []).filter((task) => {
    if (filters.project && Number(task.project_id) !== Number(filters.project)) return false;
    if (filters.assignee && Number(task.assignee_id) !== Number(filters.assignee)) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.label && !(task.labels || []).some((l) => Number(l.id) === Number(filters.label))) return false;
    if (filters.overdue && !task.overdue) return false;
    if (q) {
      const hay = [task.title, task.title_ar, task.description, task.project_name, task.project_name_ar]
        .join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/* ---------- Shared UI pieces ---------- */
const avatar = (user, size) => user
  ? `<span class="avatar" style="background:${esc(user.color || "#6c5ce7")}" title="${esc(pick(user, "name", "name_ar"))}">${esc(initials(pick(user, "name", "name_ar")))}</span>`
  : `<span class="avatar" style="background:#8395a7">?</span>`;
const priorityTag = (p) => `<span class="tag pri-${esc(p)}">${esc(t(p))}</span>`;
const statusTag = (s) => `<span class="tag st-${esc(s)}">${esc(t(s))}</span>`;
const labelTags = (task) => (task.labels || []).map((l) =>
  `<span class="tag" style="background:${esc(l.color)}">${esc(pick(l, "name", "name_ar"))}</span>`).join("");
function taskCard(task, draggable) {
  const assignee = userById(task.assignee_id);
  const checklist = task.checklist || [];
  const doneCount = checklist.filter((c) => Number(c.done)).length;
  const index = STATUSES.indexOf(task.status);
  return `<article class="taskCard" ${draggable ? `draggable="true" data-drag="${task.id}"` : ""}
    onclick="openTask(${task.id})" tabindex="0" role="button" aria-label="${esc(t("openTask"))}: ${esc(pick(task, "title", "title_ar"))}"
    onkeydown="if(event.key==='Enter')openTask(${task.id})">
    <div class="labelRow">${priorityTag(task.priority)}${labelTags(task)}</div>
    <h4>${esc(pick(task, "title", "title_ar"))}</h4>
    <p>${esc(pick(task, "description", "description_ar"))}</p>
    ${checklist.length ? `<div class="progress miniProgress"><span style="width:${Math.round(100 * doneCount / checklist.length)}%"></span></div>
      <div class="taskMeta" style="margin-top:6px">✓ ${doneCount}/${checklist.length} ${esc(t("checklistDone"))}</div>` : ""}
    <div class="taskMeta" style="margin-top:10px">
      ${avatar(assignee)}
      <span>${esc(assignee ? pick(assignee, "name", "name_ar") : t("unassigned"))}</span>
      ${task.due_date ? `<span class="${task.overdue ? "overdueText" : ""}">◷ ${esc(t("due"))} ${esc(fmtDate(task.due_date))}</span>` : ""}
      <span>💬 ${(task.comments || []).length}</span>
      ${task.time_minutes ? `<span>⏱ ${Math.round(task.time_minutes / 6) / 10}${esc(t("hoursShort"))}</span>` : ""}
    </div>
    <div class="taskMeta" style="margin-top:7px"><span class="tag soft" style="background:${esc(task.project_color || "#6c5ce7")}22;color:${esc(task.project_color || "#6c5ce7")}">${esc(pick(task, "project_name", "project_name_ar"))}</span></div>
    ${draggable ? `<div class="moveRow" onclick="event.stopPropagation()">
      <button ${index === 0 ? "disabled" : ""} onclick="moveTaskUi(${task.id},-1)">${lang === "ar" ? "→" : "←"} ${esc(t("moveBack"))}</button>
      <button ${index === STATUSES.length - 1 ? "disabled" : ""} onclick="moveTaskUi(${task.id},1)">${esc(t("moveNext"))} ${lang === "ar" ? "←" : "→"}</button>
    </div>` : ""}
  </article>`;
}
function taskRow(task) {
  const assignee = userById(task.assignee_id);
  return `<div class="listRow" onclick="openTask(${task.id})" style="cursor:pointer">
    ${avatar(assignee)}
    <div class="grow"><strong>${esc(pick(task, "title", "title_ar"))}</strong>
      <small>${esc(pick(task, "project_name", "project_name_ar"))}${task.due_date ? " · " + esc(t("due")) + " " + esc(fmtDate(task.due_date)) : ""}</small></div>
    ${priorityTag(task.priority)} ${statusTag(task.status)}
  </div>`;
}
function toolbarHtml() {
  return `<div class="toolbar" role="search">
    <div class="grow"><input id="filterSearch" type="search" placeholder="${esc(t("searchPlaceholder"))}"
      value="${esc(filters.search)}" oninput="setFilter('search',this.value)"></div>
    <div class="sel"><select onchange="setFilter('project',this.value)" aria-label="${esc(t("project"))}">
      <option value="">${esc(t("allProjects"))}</option>
      ${state.projects.map((p) => `<option value="${p.id}" ${String(filters.project) === String(p.id) ? "selected" : ""}>${esc(pick(p, "name", "name_ar"))}</option>`).join("")}
    </select></div>
    <div class="sel"><select onchange="setFilter('assignee',this.value)" aria-label="${esc(t("assignee"))}">
      <option value="">${esc(t("allPeople"))}</option>
      ${state.users.map((u) => `<option value="${u.id}" ${String(filters.assignee) === String(u.id) ? "selected" : ""}>${esc(pick(u, "name", "name_ar"))}</option>`).join("")}
    </select></div>
    <div class="sel"><select onchange="setFilter('priority',this.value)" aria-label="${esc(t("priority"))}">
      <option value="">${esc(t("allPriorities"))}</option>
      ${PRIORITIES.map((p) => `<option value="${p}" ${filters.priority === p ? "selected" : ""}>${esc(t(p))}</option>`).join("")}
    </select></div>
    <div class="sel"><select onchange="setFilter('label',this.value)" aria-label="${esc(t("labels"))}">
      <option value="">${esc(t("allLabels"))}</option>
      ${state.labels.map((l) => `<option value="${l.id}" ${String(filters.label) === String(l.id) ? "selected" : ""}>${esc(pick(l, "name", "name_ar"))}</option>`).join("")}
    </select></div>
    <label class="checkLabel"><input type="checkbox" ${filters.overdue ? "checked" : ""}
      onchange="setFilter('overdue',this.checked)"> ${esc(t("overdueOnly"))}</label>
    <button class="btn secondary" onclick="clearFilters()">${esc(t("clearFilters"))}</button>
  </div>`;
}
function setFilter(key, value) {
  filters[key] = value;
  const activeId = document.activeElement && document.activeElement.id;
  const pos = document.activeElement && document.activeElement.selectionStart;
  render();
  if (activeId === "filterSearch") {
    const input = document.getElementById("filterSearch");
    if (input) { input.focus(); try { input.setSelectionRange(pos, pos); } catch (e) {} }
  }
}
function clearFilters() {
  filters = { search: "", project: "", assignee: "", priority: "", label: "", overdue: false };
  render();
}
function kpi(label, value, hint, accent) {
  return `<div class="card kpi" style="--accent:${accent}"><div class="label">${esc(label)}</div>
    <div class="value">${esc(value)}</div><div class="hint">${esc(hint)}</div></div>`;
}
function emptyState(message) {
  return `<div class="empty"><span class="big">✦</span>${esc(message || t("noData"))}</div>`;
}
function activityText(item) {
  const verbs = { "task.created": t("activityCreated"), "task.moved": t("activityMoved"),
    "task.comment": t("activityComment"), "task.time": t("activityTime"),
    "project.created": t("activityProject"), "workspace.created": t("activityCreated") };
  const who = lang === "ar" ? (item.user_name_ar || item.user_name) : (item.user_name || item.user_name_ar);
  return `${who || ""} ${verbs[item.action] || item.action} ${item.detail || ""}`;
}

/* ---------- Views ---------- */
function dashboardView() {
  const a = computeAnalytics();
  const mine = state.tasks.filter((x) => Number(x.assignee_id) === Number(me.id) && x.status !== "done");
  const attention = state.tasks.filter((x) => x.overdue || (x.priority === "urgent" && x.status !== "done"))
    .sort((x, y) => String(x.due_date || "9999").localeCompare(String(y.due_date || "9999"))).slice(0, 6);
  return `
  <section class="grid kpis">
    ${kpi(t("totalTasks"), a.total, a.open + " " + t("openHint"), "#6c5ce7")}
    ${kpi(t("completion"), a.completion + "%", t("completionHint"), "#00b894")}
    ${kpi(t("overdue"), a.overdue, t("overdueHint"), "#d63031")}
    ${kpi(t("productivity"), a.score + "/100", t("scoreHint"), "#0984e3")}
  </section>
  <section class="grid two" style="margin-top:16px">
    <div class="card"><h3>⭐ ${esc(t("myTasks"))} (${mine.length})</h3>
      ${mine.length ? mine.slice(0, 6).map(taskRow).join("") : emptyState(t("noTasks"))}
      <button class="btn small" style="margin-top:12px" onclick="goView('board')">${esc(t("viewBoard"))}</button></div>
    <div class="card"><h3>⚠ ${esc(t("needsAttention"))}</h3>
      ${attention.length ? attention.map(taskRow).join("") : emptyState(t("allRead"))}</div>
  </section>
  <section class="grid two" style="margin-top:16px">
    <div class="card"><h3>◈ ${esc(t("projectProgress"))}</h3>
      ${state.projects.map((p) => `<div style="margin-bottom:16px">
        <div style="display:flex;gap:10px;align-items:center;margin-bottom:7px">
          <span class="tag" style="background:${esc(p.color)}">${esc(pick(p, "name", "name_ar"))}</span>
          <span style="margin-inline-start:auto;font-weight:900">${p.progress}%</span></div>
        <div class="progress"><span style="width:${p.progress}%"></span></div>
        <small style="color:var(--muted)">${p.task_done}/${p.task_total} · ${esc(t("due"))} ${esc(fmtDate(p.due_date))}</small>
      </div>`).join("")}</div>
    <div class="card"><h3>◷ ${esc(t("recentActivity"))}</h3>
      ${(state.activity || []).slice(0, 8).map((item) => `<div class="listRow">
        <div class="grow">${esc(activityText(item))}
        <small>${esc(fmtDate(String(item.created_at || "").slice(0, 10)))}</small></div></div>`).join("") || emptyState()}
      <button class="btn secondary small" style="margin-top:12px" onclick="goView('analytics')">${esc(t("viewAnalytics"))}</button></div>
  </section>`;
}
function boardView() {
  const tasks = filteredTasks();
  const colors = { backlog: "#8395a7", todo: "#0984e3", in_progress: "#6c5ce7", review: "#e1a100", done: "#00b894" };
  return toolbarHtml() + `<section class="board">${STATUSES.map((status) => {
    const list = tasks.filter((x) => x.status === status);
    return `<div class="column" data-column="${status}">
      <div class="columnHead"><span class="dot" style="background:${colors[status]}"></span>
        ${esc(t(status))}<span class="n">${list.length}</span></div>
      ${list.length ? list.map((task) => taskCard(task, true)).join("") : emptyState(t("noTasks"))}
    </div>`;
  }).join("")}</section>`;
}
function projectsView() {
  return `<section class="card" style="margin-bottom:16px"><h3>▦ ${esc(t("workspaces"))}</h3>
    <div class="grid three">${state.workspaces.map((w) => `<div class="card" style="box-shadow:none">
      <span class="tag" style="background:${esc(w.color)}">${esc(pick(w, "name", "name_ar"))}</span>
      <p style="color:var(--muted);line-height:1.65">${esc(pick(w, "description", "description_ar"))}</p>
      <small>${state.projects.filter((p) => Number(p.workspace_id) === Number(w.id)).length} ${esc(t("projects"))}</small>
    </div>`).join("")}</div></section>
  <section class="grid three">${state.projects.map((p) => {
    const workspace = state.workspaces.find((w) => Number(w.id) === Number(p.workspace_id));
    const owner = userById(p.owner_id);
    return `<article class="card">
      <div style="display:flex;gap:9px;align-items:center;flex-wrap:wrap">
        <span class="tag" style="background:${esc(p.color)}">${esc(pick(p, "name", "name_ar"))}</span>
        <span class="tag soft">${esc(t(p.status) || p.status)}</span></div>
      <p style="color:var(--muted);line-height:1.7;min-height:52px">${esc(pick(p, "description", "description_ar"))}</p>
      <div class="progress"><span style="width:${p.progress}%"></span></div>
      <p><strong>${p.progress}%</strong> · ${p.task_done}/${p.task_total} ${esc(t("completed"))}</p>
      <p style="color:var(--muted);line-height:1.8">
        ${esc(t("workspace"))}: ${esc(workspace ? pick(workspace, "name", "name_ar") : "")}<br>
        ${esc(t("dates"))}: ${esc(fmtDate(p.start_date))} ← ${esc(fmtDate(p.due_date))}<br>
        ${esc(t("owner"))}: ${esc(owner ? pick(owner, "name", "name_ar") : t("unassigned"))}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn small" onclick="filterToProject(${p.id})">${esc(t("viewBoard"))}</button>
        ${isManager() ? `<button class="btn secondary small" onclick="saveProjectAsTemplate(${p.id})">${esc(t("saveAsTemplate"))}</button>` : ""}
      </div></article>`;
  }).join("")}</section>`;
}
function filterToProject(id) { filters.project = String(id); goView("board"); }
function timelineView() {
  const tasks = filteredTasks().filter((x) => x.start_date || x.due_date)
    .sort((a, b) => String(a.start_date || a.due_date).localeCompare(String(b.start_date || b.due_date)));
  if (!tasks.length) return toolbarHtml() + `<div class="card">${emptyState(t("noTasks"))}</div>`;
  const starts = tasks.map((x) => new Date((x.start_date || x.due_date) + "T12:00:00").getTime());
  const ends = tasks.map((x) => new Date((x.due_date || x.start_date) + "T12:00:00").getTime());
  const min = Math.min(...starts), max = Math.max(...ends), span = Math.max(1, max - min);
  return toolbarHtml() + `<section class="card gantt">
    <p style="color:var(--muted)">${esc(fmtDate(new Date(min).toISOString().slice(0, 10)))} ← ${esc(fmtDate(new Date(max).toISOString().slice(0, 10)))}</p>
    ${tasks.map((task) => {
      const start = new Date((task.start_date || task.due_date) + "T12:00:00").getTime();
      const end = new Date((task.due_date || task.start_date) + "T12:00:00").getTime();
      const left = ((start - min) / span) * 100;
      const width = Math.max(4, ((end - start) / span) * 100);
      const pos = lang === "ar" ? `right:${left}%` : `left:${left}%`;
      return `<div class="ganttRow">
        <div><strong>${esc(pick(task, "title", "title_ar"))}</strong>
          <small style="display:block;color:var(--muted)">${esc(pick(task, "project_name", "project_name_ar"))} · ${esc(t(task.status))}</small></div>
        <div class="ganttTrack"><div class="ganttBar" title="${esc(pick(task, "title", "title_ar"))}"
          style="${pos};width:${width}%;background:${esc(task.project_color || "#6c5ce7")}"
          onclick="openTask(${task.id})">${esc(fmtDate(task.due_date))}</div></div>
      </div>`;
    }).join("")}</section>`;
}
function calendarView() {
  const year = calendarCursor.getFullYear(), month = calendarCursor.getMonth();
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - startOffset);
  const monthName = first.toLocaleDateString(lang === "ar" ? "ar-SA-u-nu-latn" : "en-GB", { month: "long", year: "numeric" });
  const dow = lang === "ar" ? ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let cells = "";
  for (let i = 0; i < 42; i++) {
    const day = new Date(gridStart); day.setDate(gridStart.getDate() + i);
    const key = day.toISOString().slice(0, 10);
    const list = filteredTasks().filter((x) => x.due_date === key);
    cells += `<div class="calDay ${day.getMonth() !== month ? "other" : ""} ${key === todayStr() ? "todayCell" : ""}">
      <div class="dnum">${day.getDate()}</div>
      ${list.map((task) => `<button class="calChip" style="background:${esc(task.project_color || "#6c5ce7")}"
        onclick="openTask(${task.id})" title="${esc(pick(task, "title", "title_ar"))}">${esc(pick(task, "title", "title_ar"))}</button>`).join("")}
    </div>`;
  }
  return toolbarHtml() + `<section class="card">
    <div class="calHead">
      <button class="btn secondary small" onclick="moveCalendar(-1)">${esc(t("previous"))}</button>
      <h3>${esc(monthName)}</h3>
      <button class="btn secondary small" onclick="moveCalendar(0)">${esc(t("today"))}</button>
      <button class="btn secondary small" onclick="moveCalendar(1)">${esc(t("next"))}</button>
    </div>
    <div class="calendar">${dow.map((d) => `<div class="calDow">${esc(d)}</div>`).join("")}${cells}</div>
  </section>`;
}
function moveCalendar(step) {
  if (step === 0) { calendarCursor = new Date(); calendarCursor.setDate(1); }
  else calendarCursor.setMonth(calendarCursor.getMonth() + step);
  render();
}
function workloadView() {
  const a = computeAnalytics();
  const badge = (u) => u >= 110 ? [t("overloaded"), "#d63031"] : u >= 75 ? [t("busy"), "#e17055"]
    : u >= 35 ? [t("balanced"), "#00b894"] : [t("available"), "#0984e3"];
  return `<section class="card">${a.workload.map((w) => {
    const [label, color] = badge(w.utilization);
    return `<div class="workRow">
      <div style="display:flex;gap:11px;align-items:center">${avatar(w.user)}
        <div><strong>${esc(pick(w.user, "name", "name_ar"))}</strong>
        <small style="display:block;color:var(--muted)">${esc(pick(w.user, "title", "title_ar"))} · ${esc(t(w.user.role))}</small></div></div>
      <div><div class="progress"><span style="width:${Math.min(100, w.utilization)}%;background:${color}"></span></div>
        <small style="color:var(--muted)">${w.estimate} / ${w.capacity} ${esc(t("estimateHours"))} · ${w.open} ${esc(t("open"))} · ${w.done} ${esc(t("completed"))} · ${w.overdue} ${esc(t("overdue"))} · ${w.logged}${esc(t("hoursShort"))} ${esc(t("loggedHours"))}</small></div>
      <div style="text-align:end"><strong style="font-size:1.35rem">${w.utilization}%</strong>
        <span class="tag" style="background:${color}">${esc(label)}</span></div>
    </div>`;
  }).join("")}</section>`;
}
function analyticsView() {
  const a = computeAnalytics();
  return `<section class="grid kpis">
    ${kpi(t("productivity"), a.score + "/100", t("scoreHint"), "#6c5ce7")}
    ${kpi(t("completion"), a.completion + "%", a.done + "/" + a.total, "#00b894")}
    ${kpi(t("dueSoon"), a.dueSoon, t("dueSoon"), "#e1a100")}
    ${kpi(t("loggedHours"), a.loggedHours + t("hoursShort"), a.estimateOpen + t("hoursShort") + " " + t("estimatedOpen"), "#0984e3")}
  </section>
  <section class="grid two" style="margin-top:16px">
    <div class="card"><h3>◐ ${esc(t("byStatus"))}</h3><canvas class="chart" id="statusChart" width="640" height="420"></canvas>
      <div class="legend">${STATUSES.map((s, i) => `<span><i style="background:${["#8395a7", "#0984e3", "#6c5ce7", "#e1a100", "#00b894"][i]}"></i>${esc(t(s))}: ${a.byStatus[s]}</span>`).join("")}</div></div>
    <div class="card"><h3>▥ ${esc(t("byPriority"))}</h3><canvas class="chart" id="priorityChart" width="640" height="420"></canvas>
      <div class="legend">${PRIORITIES.map((p, i) => `<span><i style="background:${["#8395a7", "#0984e3", "#e17055", "#d63031"][i]}"></i>${esc(t(p))}: ${a.byPriority[p]}</span>`).join("")}</div></div>
  </section>
  <section class="card" style="margin-top:16px"><h3>↗ ${esc(t("velocity"))}</h3>
    <canvas class="chart" id="velocityChart" width="1100" height="420"></canvas>
    <div class="legend"><span><i style="background:#0984e3"></i>${esc(t("created"))}</span>
    <span><i style="background:#00b894"></i>${esc(t("completedLabel"))}</span></div></section>
  <section class="card" style="margin-top:16px"><h3>☰ ${esc(t("workloadTable"))}</h3>
    <div class="tableWrap"><table><thead><tr>
      <th>${esc(t("person"))}</th><th>${esc(t("role"))}</th><th>${esc(t("open"))}</th>
      <th>${esc(t("completed"))}</th><th>${esc(t("overdue"))}</th><th>${esc(t("estimateHours"))}</th>
      <th>${esc(t("loggedHours"))}</th><th>${esc(t("utilization"))}</th></tr></thead>
      <tbody>${a.workload.map((w) => `<tr>
        <td><strong>${esc(pick(w.user, "name", "name_ar"))}</strong></td><td>${esc(t(w.user.role))}</td>
        <td>${w.open}</td><td>${w.done}</td><td>${w.overdue}</td><td>${w.estimate}</td>
        <td>${w.logged}</td><td><strong>${w.utilization}%</strong></td></tr>`).join("")}</tbody></table></div></section>`;
}
function drawCharts() {
  const a = computeAnalytics();
  const setup = (id) => {
    const canvas = document.getElementById(id);
    if (!canvas || !canvas.getContext) return null;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "600 22px system-ui";
    return [canvas, ctx];
  };
  let item = setup("statusChart");
  if (item) {
    const [canvas, ctx] = item;
    const colors = ["#8395a7", "#0984e3", "#6c5ce7", "#e1a100", "#00b894"];
    const values = STATUSES.map((s) => a.byStatus[s]);
    const total = Math.max(1, values.reduce((x, y) => x + y, 0));
    let angle = -Math.PI / 2;
    values.forEach((value, i) => {
      const sweep = (value / total) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(320, 205);
      ctx.arc(320, 205, 155, angle, angle + sweep); ctx.closePath();
      ctx.fillStyle = colors[i]; ctx.fill(); angle += sweep;
    });
    ctx.beginPath(); ctx.arc(320, 205, 92, 0, Math.PI * 2);
    ctx.fillStyle = theme === "dark" ? "#171e38" : "#ffffff"; ctx.fill();
    ctx.fillStyle = theme === "dark" ? "#eef1ff" : "#17203a";
    ctx.textAlign = "center"; ctx.font = "900 52px system-ui";
    ctx.fillText(a.completion + "%", 320, 222);
  }
  item = setup("priorityChart");
  if (item) {
    const [canvas, ctx] = item;
    const colors = ["#8395a7", "#0984e3", "#e17055", "#d63031"];
    const values = PRIORITIES.map((p) => a.byPriority[p]);
    const max = Math.max(1, ...values);
    values.forEach((value, i) => {
      const x = 70 + i * 140, h = (value / max) * 285;
      ctx.fillStyle = colors[i];
      ctx.beginPath(); ctx.roundRect(x, 360 - h, 88, h, 14); ctx.fill();
      ctx.fillStyle = theme === "dark" ? "#eef1ff" : "#17203a"; ctx.textAlign = "center";
      ctx.fillText(String(value), x + 44, 340 - h);
      ctx.font = "600 19px system-ui";
      ctx.fillText(t(PRIORITIES[i]), x + 44, 398);
      ctx.font = "600 22px system-ui";
    });
  }
  item = setup("velocityChart");
  if (item) {
    const [canvas, ctx] = item;
    const max = Math.max(1, ...a.velocity.flatMap((v) => [v.created, v.completed]));
    const step = 1000 / a.velocity.length;
    a.velocity.forEach((v, i) => {
      const x = 45 + i * step;
      const h1 = (v.created / max) * 300, h2 = (v.completed / max) * 300;
      ctx.fillStyle = "#0984e3"; ctx.beginPath(); ctx.roundRect(x, 365 - h1, step * 0.34, h1, 7); ctx.fill();
      ctx.fillStyle = "#00b894"; ctx.beginPath(); ctx.roundRect(x + step * 0.4, 365 - h2, step * 0.34, h2, 7); ctx.fill();
      if (i % 2 === 0) {
        ctx.fillStyle = theme === "dark" ? "#a7b0cf" : "#68738f";
        ctx.font = "600 17px system-ui"; ctx.textAlign = "center";
        ctx.fillText(v.date.slice(5), x + step * 0.36, 402);
      }
    });
  }
}
function templatesView() {
  return `<section class="grid three">${state.templates.map((tpl) => `<article class="card">
    <span class="tag" style="background:${esc(tpl.color)}">${esc(pick(tpl, "name", "name_ar"))}</span>
    <p style="color:var(--muted);line-height:1.7;min-height:52px">${esc(pick(tpl, "description", "description_ar"))}</p>
    <p><strong>${(tpl.tasks || []).length}</strong> ${esc(t("tasksInside"))}</p>
    <ol style="color:var(--muted);line-height:1.9;padding-inline-start:22px">
      ${(tpl.tasks || []).slice(0, 5).map((x) => `<li>${esc(pick(x, "title", "title_ar"))}</li>`).join("")}</ol>
    ${isManager() ? `<button class="btn block" onclick="openApplyTemplate(${tpl.id})">${esc(t("useTemplate"))}</button>`
      : `<p style="color:var(--muted)">${esc(t("managerHint"))}</p>`}
  </article>`).join("")}</section>`;
}
function teamView() {
  const a = computeAnalytics();
  return `<section class="grid three">${state.users.map((user) => {
    const w = a.workload.find((x) => Number(x.user.id) === Number(user.id));
    return `<article class="card"><div style="display:flex;gap:13px;align-items:center">
      ${avatar(user)}<div><strong>${esc(pick(user, "name", "name_ar"))}</strong>
      <small style="display:block;color:var(--muted)">${esc(pick(user, "title", "title_ar"))}</small>
      <small style="color:var(--muted)">${esc(user.email)}</small></div>
      <span class="roleBadge">${esc(t(user.role))}</span></div>
      <p style="color:var(--muted)">${w ? w.open : 0} ${esc(t("open"))} · ${w ? w.done : 0} ${esc(t("completed"))} ·
      ${w ? w.utilization : 0}% ${esc(t("utilization"))}</p>
      <div class="progress"><span style="width:${Math.min(100, w ? w.utilization : 0)}%"></span></div>
      ${isAdmin() && Number(user.id) !== Number(me.id) ? `<div class="field"><label>${esc(t("role"))}</label>
        <select onchange="changeRole(${user.id},this.value)">
          ${["member", "manager", "admin"].map((r) => `<option value="${r}" ${user.role === r ? "selected" : ""}>${esc(t(r))}</option>`).join("")}
        </select></div>` : ""}
    </article>`;
  }).join("")}</section>
  ${isAdmin() ? `<section class="card" style="margin-top:16px"><h3>＋ ${esc(t("addUser"))}</h3>
    <form onsubmit="return addUser(event)"><div class="formGrid">
      <div class="field"><label>${esc(t("name"))}</label><input name="name" required></div>
      <div class="field"><label>${esc(t("email"))}</label><input name="email" type="email" required></div>
      <div class="field"><label>${esc(t("password"))}</label><input name="password" type="password" required minlength="8"></div>
      <div class="field"><label>${esc(t("role"))}</label><select name="role">
        <option value="member">${esc(t("member"))}</option><option value="manager">${esc(t("manager"))}</option>
        <option value="admin">${esc(t("admin"))}</option></select></div>
    </div><button class="btn">${esc(t("addUser"))}</button></form></section>` : ""}`;
}
function notificationsView() {
  const mine = (state.notifications || []).filter((n) => Number(n.user_id) === Number(me.id));
  return `<section class="card">
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:14px">
      <strong>${mine.filter((n) => !Number(n.is_read)).length} ${esc(t("unread"))}</strong>
      <button class="btn secondary small" style="margin-inline-start:auto" onclick="markAllRead()">${esc(t("markAllRead"))}</button></div>
    ${mine.length ? mine.map((n) => `<div class="notifItem ${Number(n.is_read) ? "" : "unread"}"
      onclick="openNotification(${n.id},${n.task_id || "null"})">
      <strong>${esc(pick(n, "title", "title_ar"))}</strong>
      <p style="color:var(--muted);margin:5px 0">${esc(pick(n, "body", "body_ar"))}</p>
      <small>${esc(fmtDate(String(n.created_at || "").slice(0, 10)))}</small></div>`).join("")
      : emptyState(t("allRead"))}
  </section>`;
}

/* ---------- Modals and actions ---------- */
function closeModal() { document.querySelectorAll(".overlay").forEach((el) => el.remove()); }
function showModal(html, wide) {
  closeModal();
  const overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.innerHTML = `<div class="modal ${wide ? "wide" : ""}" role="dialog" aria-modal="true">${html}</div>`;
  overlay.addEventListener("click", (event) => { if (event.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
  const first = overlay.querySelector("input,select,textarea,button");
  if (first) first.focus();
}
function modalHead(title) {
  return `<div class="modalHead"><h2>${esc(title)}</h2>
    <button class="iconBtn" onclick="closeModal()" aria-label="${esc(t("cancel"))}">✕</button></div>`;
}
function openTask(id) {
  const task = taskById(id);
  if (!task) return;
  const checklist = task.checklist || [];
  const comments = task.comments || [];
  showModal(`${modalHead(pick(task, "title", "title_ar"))}
    <div class="labelRow">${statusTag(task.status)}${priorityTag(task.priority)}${labelTags(task)}</div>
    <form onsubmit="return saveTask(event,${task.id})"><div class="formGrid">
      <div class="field"><label>${esc(t("title"))}</label><input name="title" required value="${esc(task.title)}"></div>
      <div class="field"><label>${esc(t("titleAr"))}</label><input name="title_ar" value="${esc(task.title_ar || "")}"></div>
      <div class="field full"><label>${esc(t("description"))}</label><textarea name="description">${esc(task.description || "")}</textarea></div>
      <div class="field full"><label>${esc(t("descriptionAr"))}</label><textarea name="description_ar">${esc(task.description_ar || "")}</textarea></div>
      <div class="field"><label>${esc(t("project"))}</label><select name="project_id" ${isManager() ? "" : "disabled"}>
        ${state.projects.map((p) => `<option value="${p.id}" ${Number(p.id) === Number(task.project_id) ? "selected" : ""}>${esc(pick(p, "name", "name_ar"))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("assignee"))}</label><select name="assignee_id" ${isManager() ? "" : "disabled"}>
        <option value="">${esc(t("unassigned"))}</option>
        ${state.users.map((u) => `<option value="${u.id}" ${Number(u.id) === Number(task.assignee_id) ? "selected" : ""}>${esc(pick(u, "name", "name_ar"))} · ${esc(t(u.role))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("status"))}</label><select name="status">
        ${STATUSES.map((s) => `<option value="${s}" ${task.status === s ? "selected" : ""}>${esc(t(s))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("priority"))}</label><select name="priority">
        ${PRIORITIES.map((p) => `<option value="${p}" ${task.priority === p ? "selected" : ""}>${esc(t(p))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("startDate"))}</label><input type="date" name="start_date" value="${esc(task.start_date || "")}"></div>
      <div class="field"><label>${esc(t("dueDate"))}</label><input type="date" name="due_date" value="${esc(task.due_date || "")}"></div>
      <div class="field"><label>${esc(t("estimate"))}</label><input type="number" min="0" step="0.5" name="estimate_hours" value="${esc(task.estimate_hours || 0)}"></div>
      <div class="field"><label>${esc(t("labels"))}</label><select name="label_ids" multiple size="4">
        ${state.labels.map((l) => `<option value="${l.id}" ${(task.labels || []).some((x) => Number(x.id) === Number(l.id)) ? "selected" : ""}>${esc(pick(l, "name", "name_ar"))}</option>`).join("")}</select></div>
    </div>
    <div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:8px">
      <button class="btn">${esc(t("save"))}</button>
      <button type="button" class="btn secondary" onclick="closeModal()">${esc(t("cancel"))}</button>
      ${isManager() ? `<button type="button" class="btn danger" style="margin-inline-start:auto" onclick="deleteTaskUi(${task.id})">${esc(t("deleteTask"))}</button>` : ""}
    </div></form>
    <hr style="border:0;border-top:1px solid var(--line);margin:24px 0">
    <h3>✓ ${esc(t("checklist"))}</h3>
    <div class="checkList">${checklist.length ? checklist.map((item) => `
      <label class="checkItem ${Number(item.done) ? "done" : ""}">
        <input type="checkbox" ${Number(item.done) ? "checked" : ""} onchange="toggleChecklist(${task.id},${item.id},this.checked)">
        <span>${esc(pick(item, "text", "text_ar"))}</span></label>`).join("") : emptyState(t("noData"))}</div>
    <form class="inlineForm" onsubmit="return addChecklist(event,${task.id})">
      <input name="text" required placeholder="${esc(t("addItem"))}">
      <button class="btn secondary">${esc(t("add"))}</button></form>
    <hr style="border:0;border-top:1px solid var(--line);margin:24px 0">
    <h3>⏱ ${esc(t("timeTracking"))} · ${esc(t("totalLogged"))}: ${Math.round((task.time_minutes || 0) / 6) / 10}${esc(t("hoursShort"))}</h3>
    <form class="inlineForm" onsubmit="return logTimeUi(event,${task.id})">
      <input name="minutes" type="number" min="1" max="1440" required placeholder="${esc(t("minutes"))}">
      <input name="note" placeholder="${esc(t("timeNote"))}">
      <input name="entry_date" type="date" value="${todayStr()}">
      <button class="btn teal">${esc(t("logTime"))}</button></form>
    <hr style="border:0;border-top:1px solid var(--line);margin:24px 0">
    <h3>💬 ${esc(t("comments"))} (${comments.length})</h3>
    <div>${comments.length ? comments.map((c) => {
      const author = userById(c.user_id) || { name: c.user_name, name_ar: c.user_name_ar, color: c.user_color };
      return `<div class="comment">${avatar(author)}<div>
        <strong>${esc(pick(author, "name", "name_ar"))}</strong>
        <small> · ${esc(fmtDate(String(c.created_at || "").slice(0, 10)))}</small>
        <p>${esc(c.body)}</p></div></div>`;
    }).join("") : emptyState(t("noData"))}</div>
    <form class="inlineForm" onsubmit="return addCommentUi(event,${task.id})">
      <input name="body" required placeholder="${esc(t("writeComment"))}">
      <button class="btn">${esc(t("postComment"))}</button></form>
    <p style="color:var(--muted);margin-top:22px">${esc(t("createdBy"))} <strong>${esc(CREDIT)}</strong> · ${esc(CREDIT_AR)}</p>`, true);
}
function formData(event) {
  event.preventDefault();
  return Object.fromEntries(new FormData(event.target).entries());
}
async function saveTask(event, id) {
  const data = formData(event);
  const select = event.target.querySelector("[name=label_ids]");
  const labelIds = select ? Array.from(select.selectedOptions).map((o) => Number(o.value)) : [];
  const payload = { title: data.title, title_ar: data.title_ar, description: data.description,
    description_ar: data.description_ar, status: data.status, priority: data.priority,
    start_date: data.start_date || null, due_date: data.due_date || null,
    estimate_hours: Number(data.estimate_hours || 0) };
  if (isManager()) {
    payload.project_id = Number(data.project_id);
    payload.assignee_id = data.assignee_id ? Number(data.assignee_id) : null;
  }
  const ok = await mutate(
    async () => { await api("api/tasks/" + id, "PATCH", payload);
      await api("api/tasks/" + id + "/labels", "PUT", { label_ids: labelIds }); },
    () => {
      const task = taskById(id);
      Object.assign(task, payload);
      task.labels = state.labels.filter((l) => labelIds.includes(Number(l.id)));
      task.completed_at = task.status === "done" ? (task.completed_at || new Date().toISOString()) : null;
      localActivity("task.moved", task.title);
      localNotify(task.assignee_id, "Task updated: " + task.title, "تم تحديث المهمة: " + (task.title_ar || task.title), task.id, "status");
    }, t("taskSaved"));
  if (ok) openTask(id);
  return false;
}
function openNewTask() {
  if (!isManager()) { toast(t("managerHint"), true); return; }
  showModal(`${modalHead(t("newTask"))}
    <form onsubmit="return createTaskUi(event)"><div class="formGrid">
      <div class="field"><label>${esc(t("title"))}</label><input name="title" required></div>
      <div class="field"><label>${esc(t("titleAr"))}</label><input name="title_ar"></div>
      <div class="field full"><label>${esc(t("description"))}</label><textarea name="description"></textarea></div>
      <div class="field full"><label>${esc(t("descriptionAr"))}</label><textarea name="description_ar"></textarea></div>
      <div class="field"><label>${esc(t("project"))}</label><select name="project_id" required>
        ${state.projects.map((p) => `<option value="${p.id}">${esc(pick(p, "name", "name_ar"))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("assignee"))}</label><select name="assignee_id">
        <option value="">${esc(t("unassigned"))}</option>
        ${state.users.map((u) => `<option value="${u.id}">${esc(pick(u, "name", "name_ar"))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("status"))}</label><select name="status">
        ${STATUSES.map((s) => `<option value="${s}" ${s === "todo" ? "selected" : ""}>${esc(t(s))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("priority"))}</label><select name="priority">
        ${PRIORITIES.map((p) => `<option value="${p}" ${p === "medium" ? "selected" : ""}>${esc(t(p))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("startDate"))}</label><input type="date" name="start_date" value="${todayStr()}"></div>
      <div class="field"><label>${esc(t("dueDate"))}</label><input type="date" name="due_date" value="${offsetDate(7)}"></div>
      <div class="field"><label>${esc(t("estimate"))}</label><input type="number" min="0" step="0.5" name="estimate_hours" value="4"></div>
      <div class="field"><label>${esc(t("labels"))}</label><select name="label_ids" multiple size="4">
        ${state.labels.map((l) => `<option value="${l.id}">${esc(pick(l, "name", "name_ar"))}</option>`).join("")}</select></div>
    </div><div style="display:flex;gap:9px;margin-top:10px">
      <button class="btn">${esc(t("create"))}</button>
      <button type="button" class="btn secondary" onclick="closeModal()">${esc(t("cancel"))}</button></div></form>`, true);
}
async function createTaskUi(event) {
  const data = formData(event);
  const select = event.target.querySelector("[name=label_ids]");
  const labelIds = select ? Array.from(select.selectedOptions).map((o) => Number(o.value)) : [];
  const payload = { project_id: Number(data.project_id), title: data.title, title_ar: data.title_ar,
    description: data.description, description_ar: data.description_ar, status: data.status,
    priority: data.priority, assignee_id: data.assignee_id ? Number(data.assignee_id) : null,
    start_date: data.start_date || null, due_date: data.due_date || null,
    estimate_hours: Number(data.estimate_hours || 0), label_ids: labelIds,
    checklist: [{ text: "Prepare first draft", text_ar: "إعداد المسودة الأولى" },
                { text: "Review with the team", text_ar: "المراجعة مع الفريق" }] };
  const ok = await mutate(
    () => api("api/tasks", "POST", payload),
    () => {
      const id = nextId(state.tasks);
      let cid = Math.max(0, ...state.tasks.flatMap((x) => (x.checklist || []).map((c) => c.id))) + 1;
      state.tasks.push({ id, ...payload, reporter_id: me.id, position: state.tasks.length,
        created_at: new Date().toISOString(), completed_at: payload.status === "done" ? new Date().toISOString() : null,
        labels: state.labels.filter((l) => labelIds.includes(Number(l.id))),
        checklist: payload.checklist.map((c) => ({ id: cid++, ...c, done: 0 })),
        comments: [], time_minutes: 0 });
      localActivity("task.created", payload.title);
      localNotify(payload.assignee_id, "New task assigned: " + payload.title,
        "مهمة جديدة مسندة إليك: " + (payload.title_ar || payload.title), id, "assignment");
    }, t("taskCreated"));
  if (ok) closeModal();
  return false;
}
async function moveTaskTo(id, status) {
  await mutate(
    () => api("api/tasks/" + id + "/move", "POST", { status }),
    () => {
      const task = taskById(id);
      task.status = status;
      task.completed_at = status === "done" ? new Date().toISOString() : null;
      localActivity("task.moved", task.title);
      localNotify(task.reporter_id, "Task updated: " + task.title,
        "تم تحديث المهمة: " + (task.title_ar || task.title), task.id, "status");
    }, t("taskMoved"));
}
function moveTaskUi(id, step) {
  const task = taskById(id);
  const index = STATUSES.indexOf(task.status) + step;
  if (index >= 0 && index < STATUSES.length) moveTaskTo(id, STATUSES[index]);
}
async function deleteTaskUi(id) {
  showModal(`${modalHead(t("confirmDelete"))}
    <p style="color:var(--muted)">${esc(pick(taskById(id), "title", "title_ar"))}</p>
    <div style="display:flex;gap:9px"><button class="btn danger" onclick="confirmDeleteTask(${id})">${esc(t("yesDelete"))}</button>
    <button class="btn secondary" onclick="openTask(${id})">${esc(t("cancel"))}</button></div>`);
}
async function confirmDeleteTask(id) {
  const ok = await mutate(
    () => api("api/tasks/" + id, "DELETE"),
    () => { state.tasks = state.tasks.filter((x) => Number(x.id) !== Number(id));
      state.notifications = state.notifications.filter((n) => Number(n.task_id) !== Number(id)); },
    t("taskDeleted"));
  if (ok) closeModal();
}
async function toggleChecklist(taskId, itemId, checked) {
  const ok = await mutate(
    () => api("api/checklist/" + itemId, "PATCH", { done: checked }),
    () => { const item = taskById(taskId).checklist.find((c) => Number(c.id) === Number(itemId));
      if (item) item.done = checked ? 1 : 0; }, null);
  if (ok) openTask(taskId);
}
async function addChecklist(event, taskId) {
  const data = formData(event);
  const ok = await mutate(
    () => api("api/tasks/" + taskId + "/checklist", "POST", { text: data.text }),
    () => { const task = taskById(taskId);
      const id = Math.max(0, ...state.tasks.flatMap((x) => (x.checklist || []).map((c) => c.id))) + 1;
      task.checklist.push({ id, text: data.text, text_ar: "", done: 0 }); }, null);
  if (ok) openTask(taskId);
  return false;
}
async function addCommentUi(event, taskId) {
  const data = formData(event);
  const ok = await mutate(
    () => api("api/tasks/" + taskId + "/comments", "POST", { body: data.body }),
    () => { const task = taskById(taskId);
      const id = Math.max(0, ...state.tasks.flatMap((x) => (x.comments || []).map((c) => c.id))) + 1;
      task.comments.push({ id, user_id: me.id, user_name: me.name, user_name_ar: me.name_ar,
        user_color: me.color, body: data.body, created_at: new Date().toISOString() });
      localActivity("task.comment", task.title);
      localNotify(task.assignee_id, "New comment on: " + task.title,
        "تعليق جديد على: " + (task.title_ar || task.title), task.id, "comment");
    }, t("commentAdded"));
  if (ok) openTask(taskId);
  return false;
}
async function logTimeUi(event, taskId) {
  const data = formData(event);
  const ok = await mutate(
    () => api("api/tasks/" + taskId + "/time", "POST",
      { minutes: Number(data.minutes), note: data.note, entry_date: data.entry_date }),
    () => { const task = taskById(taskId);
      state.time_entries.push({ id: nextId(state.time_entries), task_id: taskId, user_id: me.id,
        minutes: Number(data.minutes), note: data.note, entry_date: data.entry_date || todayStr() });
      task.time_minutes = (task.time_minutes || 0) + Number(data.minutes);
      localActivity("task.time", task.title);
    }, t("timeLogged"));
  if (ok) openTask(taskId);
  return false;
}
function openNewProject() {
  if (!isManager()) { toast(t("managerHint"), true); return; }
  showModal(`${modalHead(t("newProject"))}
    <form onsubmit="return createProjectUi(event)"><div class="formGrid">
      <div class="field"><label>${esc(t("title"))}</label><input name="name" required></div>
      <div class="field"><label>${esc(t("titleAr"))}</label><input name="name_ar"></div>
      <div class="field full"><label>${esc(t("description"))}</label><textarea name="description"></textarea></div>
      <div class="field full"><label>${esc(t("descriptionAr"))}</label><textarea name="description_ar"></textarea></div>
      <div class="field"><label>${esc(t("workspace"))}</label><select name="workspace_id">
        ${state.workspaces.map((w) => `<option value="${w.id}">${esc(pick(w, "name", "name_ar"))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("color"))}</label><input type="color" name="color" value="#00b894"></div>
      <div class="field"><label>${esc(t("startDate"))}</label><input type="date" name="start_date" value="${todayStr()}"></div>
      <div class="field"><label>${esc(t("dueDate"))}</label><input type="date" name="due_date" value="${offsetDate(30)}"></div>
    </div><div style="display:flex;gap:9px;margin-top:10px"><button class="btn">${esc(t("create"))}</button>
    <button type="button" class="btn secondary" onclick="closeModal()">${esc(t("cancel"))}</button></div></form>`);
}
async function createProjectUi(event) {
  const data = formData(event);
  const payload = { workspace_id: Number(data.workspace_id), name: data.name, name_ar: data.name_ar,
    description: data.description, description_ar: data.description_ar, color: data.color,
    start_date: data.start_date || null, due_date: data.due_date || null };
  const ok = await mutate(
    () => api("api/projects", "POST", payload),
    () => { state.projects.push({ id: nextId(state.projects), ...payload, status: "active", owner_id: me.id });
      localActivity("project.created", payload.name); }, t("projectCreated"));
  if (ok) { closeModal(); goView("projects"); }
  return false;
}
function openNewWorkspace() {
  if (!isManager()) { toast(t("managerHint"), true); return; }
  showModal(`${modalHead(t("newWorkspace"))}
    <form onsubmit="return createWorkspaceUi(event)"><div class="formGrid">
      <div class="field"><label>${esc(t("title"))}</label><input name="name" required></div>
      <div class="field"><label>${esc(t("titleAr"))}</label><input name="name_ar"></div>
      <div class="field full"><label>${esc(t("description"))}</label><textarea name="description"></textarea></div>
      <div class="field full"><label>${esc(t("descriptionAr"))}</label><textarea name="description_ar"></textarea></div>
      <div class="field"><label>${esc(t("color"))}</label><input type="color" name="color" value="#6c5ce7"></div>
    </div><div style="display:flex;gap:9px;margin-top:10px"><button class="btn">${esc(t("create"))}</button>
    <button type="button" class="btn secondary" onclick="closeModal()">${esc(t("cancel"))}</button></div></form>`);
}
async function createWorkspaceUi(event) {
  const data = formData(event);
  const ok = await mutate(
    () => api("api/workspaces", "POST", data),
    () => { state.workspaces.push({ id: nextId(state.workspaces), ...data, owner_id: me.id }); },
    t("workspaceCreated"));
  if (ok) { closeModal(); goView("projects"); }
  return false;
}
function openApplyTemplate(id) {
  const tpl = state.templates.find((x) => Number(x.id) === Number(id));
  showModal(`${modalHead(t("useTemplate") + ": " + pick(tpl, "name", "name_ar"))}
    <form onsubmit="return applyTemplateUi(event,${id})">
      <div class="field"><label>${esc(t("applyTo"))}</label><select name="workspace_id">
        ${state.workspaces.map((w) => `<option value="${w.id}">${esc(pick(w, "name", "name_ar"))}</option>`).join("")}</select></div>
      <div class="field"><label>${esc(t("projectNameOptional"))}</label><input name="project_name"></div>
      <div class="field"><label>${esc(t("assignee"))}</label><select name="assignee_id">
        <option value="">${esc(t("unassigned"))}</option>
        ${state.users.map((u) => `<option value="${u.id}">${esc(pick(u, "name", "name_ar"))}</option>`).join("")}</select></div>
      <div style="display:flex;gap:9px"><button class="btn">${esc(t("useTemplate"))}</button>
      <button type="button" class="btn secondary" onclick="closeModal()">${esc(t("cancel"))}</button></div></form>`);
}
async function applyTemplateUi(event, id) {
  const data = formData(event);
  const tpl = state.templates.find((x) => Number(x.id) === Number(id));
  const ok = await mutate(
    () => api("api/templates/" + id + "/apply", "POST",
      { workspace_id: Number(data.workspace_id), project_name: data.project_name || null,
        assignee_id: data.assignee_id ? Number(data.assignee_id) : null }),
    () => {
      const projectId = nextId(state.projects);
      state.projects.push({ id: projectId, workspace_id: Number(data.workspace_id),
        name: data.project_name || tpl.name, name_ar: tpl.name_ar,
        description: tpl.description, description_ar: tpl.description_ar,
        status: "active", color: tpl.color, start_date: todayStr(),
        due_date: offsetDate(30), owner_id: me.id });
      let taskId = nextId(state.tasks);
      let cid = Math.max(0, ...state.tasks.flatMap((x) => (x.checklist || []).map((c) => c.id))) + 1;
      (tpl.tasks || []).forEach((item) => {
        state.tasks.push({ id: taskId++, project_id: projectId, title: item.title,
          title_ar: item.title_ar || "", description: item.description || "", description_ar: "",
          status: item.status || "todo", priority: item.priority || "medium",
          assignee_id: data.assignee_id ? Number(data.assignee_id) : null, reporter_id: me.id,
          start_date: todayStr(), due_date: offsetDate(Number(item.due_offset_days || 7)),
          estimate_hours: Number(item.estimate_hours || 0), position: taskId,
          created_at: new Date().toISOString(), completed_at: null, labels: [],
          checklist: (item.checklist || []).map((c) => ({ id: cid++, text: c.text, text_ar: c.text_ar || "", done: 0 })),
          comments: [], time_minutes: 0 });
      });
      localActivity("project.created", data.project_name || tpl.name);
    }, t("templateApplied"));
  if (ok) { closeModal(); goView("projects"); }
  return false;
}
async function saveProjectAsTemplate(projectId) {
  const project = projectById(projectId);
  const tasks = state.tasks.filter((x) => Number(x.project_id) === Number(projectId)).map((x) => ({
    title: x.title, title_ar: x.title_ar, description: x.description, priority: x.priority,
    status: "todo", due_offset_days: 7, estimate_hours: x.estimate_hours,
    checklist: (x.checklist || []).map((c) => ({ text: c.text, text_ar: c.text_ar }))
  }));
  if (!tasks.length) { toast(t("noTasks"), true); return; }
  await mutate(
    () => api("api/templates", "POST", { name: project.name + " Template", name_ar: project.name_ar,
      description: project.description, description_ar: project.description_ar,
      color: project.color, tasks }),
    () => { state.templates.push({ id: nextId(state.templates),
      name: project.name + " Template", name_ar: project.name_ar,
      description: project.description, description_ar: project.description_ar,
      category: "custom", color: project.color, tasks }); }, t("templateSaved"));
}
async function changeRole(userId, role) {
  await mutate(
    () => api("api/users/" + userId + "/role", "PATCH", { role }),
    () => { userById(userId).role = role; }, t("roleUpdated"));
}
async function addUser(event) {
  const data = formData(event);
  const ok = await mutate(
    () => api("api/users", "POST", data),
    () => {
      if (state.users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        throw new Error(t("invalidLogin"));
      }
      state.users.push({ id: nextId(state.users), name: data.name, name_ar: "",
        email: data.email, password: data.password, role: data.role,
        title: "", title_ar: "", color: "#6c5ce7", capacity_hours: 40 });
    }, t("userAdded"));
  return false;
}
async function markAllRead() {
  showNotifications = false;
  await mutate(
    () => api("api/notifications/read-all", "POST", {}),
    () => { state.notifications.forEach((n) => { if (Number(n.user_id) === Number(me.id)) n.is_read = 1; }); },
    t("allRead"));
}
async function openNotification(id, taskId) {
  showNotifications = false;
  await mutate(
    () => api("api/notifications/" + id + "/read", "POST", {}),
    () => { const n = state.notifications.find((x) => Number(x.id) === Number(id)); if (n) n.is_read = 1; },
    null);
  if (taskId && taskById(taskId)) openTask(taskId);
}
function resetDemo() {
  if (apiMode) return;
  const sessionUserId = state.sessionUserId;
  state = demoSeed();
  state.sessionUserId = sessionUserId;
  me = userById(sessionUserId);
  saveLocal(); refreshTaskDerived();
  toast(t("demoReset"));
  render();
}

/* ---------- Auth and shell ---------- */
const NAV = [
  ["dashboard", "▦"], ["board", "▤"], ["projects", "◈"], ["timeline", "↔"],
  ["calendar", "▦"], ["workload", "⚖"], ["analytics", "↗"], ["templates", "⧉"],
  ["team", "👥"], ["notifications", "🔔"]
];
function unreadCount() {
  return (state.notifications || []).filter((n) =>
    Number(n.user_id) === Number(me.id) && !Number(n.is_read)).length;
}
function viewTitle() {
  const titles = { dashboard: t("welcome") + ", " + pick(me, "name", "name_ar").replace(/\(.*?\)/g, "").trim(),
    board: t("board"), projects: t("projects"), timeline: t("timeline"), calendar: t("calendar"),
    workload: t("workload"), analytics: t("analytics"), templates: t("templates"),
    team: t("team"), notifications: t("notifications") };
  const subs = { dashboard: t("dashboardSub"), board: t("boardSub"), projects: t("projectsSub"),
    timeline: t("timelineSub"), calendar: t("calendarSub"), workload: t("workloadSub"),
    analytics: t("analyticsSub"), templates: t("templatesSub"), team: t("teamSub"),
    notifications: t("notificationsSub") };
  return [titles[view] || t("appName"), subs[view] || ""];
}
function goView(next) { view = next; showNotifications = false; render(); window.scrollTo({ top: 0 }); }
function toggleLang() { lang = lang === "ar" ? "en" : "ar"; savePrefs(); render(); }
function toggleTheme() { theme = theme === "dark" ? "light" : "dark"; savePrefs(); render(); }
function togglesHtml() {
  return `<button class="iconBtn langBtn" onclick="toggleLang()" aria-label="Language">${esc(t("language"))}</button>
    <button class="iconBtn" onclick="toggleTheme()" title="${esc(theme === "dark" ? t("lightMode") : t("darkMode"))}"
      aria-label="${esc(theme === "dark" ? t("lightMode") : t("darkMode"))}">${theme === "dark" ? "☀" : "☾"}</button>`;
}
function authView() {
  const demoUsers = (state.users || []).filter((u) =>
    ["admin@demo.example", "manager@demo.example", "member@demo.example"].includes(u.email));
  return `<div class="topToggles">${togglesHtml()}</div>
  <main class="authWrap">
    <section class="hero">
      <div class="logoMark">✓</div>
      <h1>${esc(t("appName"))}<br><span class="grad">${esc(t("tagline"))}</span></h1>
      <p>${esc(t("heroText"))}</p>
      <div class="featurePills">${t("features").map((f) => `<span class="pill">${esc(f)}</span>`).join("")}</div>
      <div class="creditLine">${esc(t("createdBy"))} <strong>${esc(CREDIT)}</strong><br>
        ${esc(t("createdBy"))} <strong>${esc(CREDIT_AR)}</strong></div>
    </section>
    <section class="authCard">
      <h2>${esc(t("signIn"))}</h2>
      <p class="sub">${esc(t("signInSub"))}</p>
      <h3 style="margin:20px 0 4px">${esc(t("oneClick"))}</h3>
      <div class="demoGrid">${demoUsers.map((user) => `
        <button class="demoBtn" onclick="demoLogin('${esc(user.role)}')">
          ${avatar(user)}
          <span><strong>${esc(pick(user, "name", "name_ar"))}</strong>
          <small>${esc(pick(user, "title", "title_ar"))} · ${esc(user.email)}</small></span>
          <span class="roleBadge">${esc(t(user.role))}</span>
        </button>`).join("")}</div>
      <p class="sub">${esc(t("demoPassword"))}: <strong>Demo1234</strong></p>
      <div class="divider">${esc(t("orEmail"))}</div>
      ${showAuthRegister ? `
        <form onsubmit="return registerUi(event)">
          <div class="field"><label>${esc(t("name"))}</label><input name="name" required></div>
          <div class="field"><label>${esc(t("email"))}</label><input name="email" type="email" required></div>
          <div class="field"><label>${esc(t("password"))}</label><input name="password" type="password" required minlength="8"></div>
          <button class="btn block">${esc(t("register"))}</button></form>
        <p class="sub"><a href="#" onclick="showAuthRegister=false;render();return false">${esc(t("haveAccount"))}</a></p>`
      : `
        <form onsubmit="return loginUi(event)">
          <div class="field"><label>${esc(t("email"))}</label><input name="email" type="email" required placeholder="manager@demo.example"></div>
          <div class="field"><label>${esc(t("password"))}</label><input name="password" type="password" required placeholder="Demo1234"></div>
          <button class="btn block">${esc(t("login"))}</button></form>
        <p class="sub"><a href="#" onclick="showAuthRegister=true;render();return false">${esc(t("noAccount"))}</a></p>`}
      <p class="sub" style="margin-top:18px">⚠ ${esc(t("demoNote"))}</p>
      <p class="sub">${esc(t("createdBy"))} <strong>${esc(CREDIT)}</strong> · ${esc(CREDIT_AR)}</p>
    </section>
  </main>`;
}
async function demoLogin(role) {
  try {
    if (apiMode) {
      const data = await api("api/auth/demo", "POST", { role });
      apiToken = data.token;
      localStorage.setItem("teamTaskPlatformToken", apiToken);
      await reloadState();
    } else {
      const user = state.users.find((u) => u.role === role && u.email.endsWith("@demo.example"));
      state.sessionUserId = user.id; me = user; saveLocal(); refreshTaskDerived();
    }
    view = "dashboard"; render();
  } catch (error) { toast(error.message, true); }
}
async function loginUi(event) {
  const data = formData(event);
  try {
    if (apiMode) {
      const result = await api("api/auth/login", "POST", data);
      apiToken = result.token;
      localStorage.setItem("teamTaskPlatformToken", apiToken);
      await reloadState();
    } else {
      const user = state.users.find((u) =>
        u.email.toLowerCase() === data.email.trim().toLowerCase() && u.password === data.password);
      if (!user) throw new Error(t("invalidLogin"));
      state.sessionUserId = user.id; me = user; saveLocal(); refreshTaskDerived();
    }
    view = "dashboard"; render();
  } catch (error) { toast(error.message || t("invalidLogin"), true); }
  return false;
}
async function registerUi(event) {
  const data = formData(event);
  try {
    if (apiMode) {
      await api("api/auth/register", "POST", data);
    } else {
      if (state.users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        throw new Error(t("invalidLogin"));
      }
      state.users.push({ id: nextId(state.users), name: data.name, name_ar: "",
        email: data.email, password: data.password, role: "member",
        title: "", title_ar: "", color: "#6c5ce7", capacity_hours: 40 });
      saveLocal();
    }
    showAuthRegister = false;
    toast(t("registered"));
    render();
  } catch (error) { toast(error.message, true); }
  return false;
}
async function logout() {
  if (apiMode) {
    try { await api("api/auth/logout", "POST", {}); } catch (e) {}
    apiToken = ""; localStorage.removeItem("teamTaskPlatformToken");
    loadLocal();
  } else {
    state.sessionUserId = null; saveLocal();
  }
  me = null; showNotifications = false; closeModal(); render();
}
function shellView() {
  const [title, sub] = viewTitle();
  const views = { dashboard: dashboardView, board: boardView, projects: projectsView,
    timeline: timelineView, calendar: calendarView, workload: workloadView,
    analytics: analyticsView, templates: templatesView, team: teamView,
    notifications: notificationsView };
  const unread = unreadCount();
  const mineNotifs = (state.notifications || []).filter((n) => Number(n.user_id) === Number(me.id)).slice(0, 8);
  return `<div class="shell">
    <aside class="sidebar">
      <div class="brand"><div class="logoMark">✓</div>
        <div><strong>${esc(t("appName"))}</strong>
        <small>${esc(t("createdBy"))} ${esc(lang === "ar" ? CREDIT_AR : CREDIT)}</small></div></div>
      ${NAV.map(([key, icon]) => `<button class="navBtn ${view === key ? "active" : ""}" onclick="goView('${key}')">
        <span>${icon}</span>${esc(t(key))}
        ${key === "notifications" && unread ? `<span class="count">${unread}</span>` : ""}</button>`).join("")}
      <button class="navBtn" onclick="logout()"><span>⎋</span>${esc(t("logout"))}</button>
      <div class="sideCredit">${esc(t("createdBy"))}<br><strong>${esc(CREDIT)}</strong><br>${esc(CREDIT_AR)}
        ${apiMode ? "" : `<br><button class="btn secondary small" style="margin-top:10px" onclick="resetDemo()">${esc(t("resetDemo"))}</button>`}
      </div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div><h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div></div>
        <div class="topActions">
          ${isManager() ? `<button class="btn secondary" onclick="openNewWorkspace()">＋ ${esc(t("newWorkspace"))}</button>
          <button class="btn secondary" onclick="openNewProject()">＋ ${esc(t("newProject"))}</button>
          <button class="btn" onclick="openNewTask()">＋ ${esc(t("newTask"))}</button>` : ""}
          ${togglesHtml()}
          <button class="iconBtn" onclick="showNotifications=!showNotifications;render()" aria-label="${esc(t("notifications"))}">🔔
            ${unread ? `<span class="bellDot">${unread}</span>` : ""}</button>
          <div class="userChip">${avatar(me)}<div><strong>${esc(pick(me, "name", "name_ar"))}</strong>
            <small>${esc(t(me.role))} · ${esc(pick(me, "title", "title_ar"))}</small></div></div>
        </div>
      </header>
      <div class="demoBanner">⚠ <span>${esc(t("demoNote"))}</span>
        <span style="margin-inline-start:auto">${esc(me.role === "admin" ? t("adminHint") : me.role === "manager" ? t("managerHint") : t("memberHint"))}</span></div>
      ${(views[view] || dashboardView)()}
      <footer class="footer">${esc(t("footerText"))}<br>
        ${esc(t("createdBy"))} <strong>${esc(CREDIT)}</strong> · <strong>${esc(CREDIT_AR)}</strong></footer>
    </main>
  </div>
  ${showNotifications ? `<section class="notifPanel">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <strong style="flex:1">🔔 ${esc(t("notifications"))}</strong>
      <button class="btn secondary small" onclick="markAllRead()">${esc(t("markAllRead"))}</button>
      <button class="iconBtn" onclick="showNotifications=false;render()">✕</button></div>
    ${mineNotifs.length ? mineNotifs.map((n) => `<div class="notifItem ${Number(n.is_read) ? "" : "unread"}"
      onclick="openNotification(${n.id},${n.task_id || "null"})">
      <strong>${esc(pick(n, "title", "title_ar"))}</strong>
      <p style="color:var(--muted);margin:5px 0">${esc(pick(n, "body", "body_ar"))}</p>
      <small>${esc(fmtDate(String(n.created_at || "").slice(0, 10)))}</small></div>`).join("")
      : emptyState(t("allRead"))}
  </section>` : ""}
  <nav class="mobileNav">${NAV.slice(0, 5).concat([["analytics", "↗"], ["notifications", "🔔"]])
    .map(([key, icon]) => `<button class="${view === key ? "active" : ""}" onclick="goView('${key}')">
      <span class="ic">${icon}</span>${esc(t(key))}</button>`).join("")}</nav>`;
}
function bindBoardDrag() {
  document.querySelectorAll("[data-drag]").forEach((card) => {
    card.addEventListener("dragstart", (event) => {
      card.classList.add("dragging");
      event.dataTransfer.setData("text/plain", card.dataset.drag);
      event.dataTransfer.effectAllowed = "move";
    });
    card.addEventListener("dragend", () => card.classList.remove("dragging"));
  });
  document.querySelectorAll("[data-column]").forEach((column) => {
    column.addEventListener("dragover", (event) => {
      event.preventDefault(); column.classList.add("dragOver");
    });
    column.addEventListener("dragleave", () => column.classList.remove("dragOver"));
    column.addEventListener("drop", (event) => {
      event.preventDefault(); column.classList.remove("dragOver");
      const id = Number(event.dataTransfer.getData("text/plain"));
      if (id) moveTaskTo(id, column.dataset.column);
    });
  });
}
function render() {
  savePrefs();
  const app = document.getElementById("app");
  app.innerHTML = me ? shellView() : authView();
  if (me) { bindBoardDrag(); if (view === "analytics") drawCharts(); }
}
async function init() {
  savePrefs();
  apiMode = await detectApi();
  if (apiMode && apiToken) {
    try { await reloadState(); }
    catch (e) { apiToken = ""; localStorage.removeItem("teamTaskPlatformToken"); }
  }
  if (!me) {
    loadLocal();
    if (!apiMode && state.sessionUserId) me = userById(state.sessionUserId);
    refreshTaskDerived();
    if (apiMode) {
      // Show demo choices on the sign in screen; real data loads after login.
      const localDemo = demoSeed();
      state = { ...localDemo, users: localDemo.users };
      refreshTaskDerived();
    }
  }
  render();
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { closeModal(); showNotifications = false; if (me) render(); }
});
init();
