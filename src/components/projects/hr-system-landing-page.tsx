import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck2,
  Check,
  CircleDollarSign,
  ClipboardCheck,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { whatsappChatHref } from "@/data/site";
import type { Project } from "@/data/types";
import type { Locale } from "@/lib/i18n";
import { getProjectPath, getProjectsPath } from "@/lib/project-routes";
import { StaticPageSchema } from "@/components/ui/static-page-schema";

const icons: LucideIcon[] = [
  UsersRound,
  CalendarCheck2,
  CircleDollarSign,
  BriefcaseBusiness,
  ShieldCheck,
  ClipboardCheck,
  BarChart3,
];

export function HrSystemLandingPage({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const isArabic = locale === "ar";
  const path = getProjectPath("hr-system", locale);
  const features = project.caseStudy.features.map((feature) => ({
    title: feature.title[locale],
    description: feature.description[locale],
  }));
  const contactUrl = whatsappChatHref(
    isArabic
      ? "مرحباً، أود معرفة تفاصيل نظام الموارد البشرية والباقات المناسبة."
      : "Hello, I would like to learn more about the HR system and suitable plans.",
  );

  const copy = isArabic
    ? {
        back: "كل المشاريع",
        eyebrow: "منظومة شاملة لتشغيل الموارد البشرية",
        title: "من ملف الموظف إلى آخر قرار في الموارد البشرية.",
        text: "ربط بيانات القوى العاملة والحضور والإجازات والرواتب والتوظيف والموافقات والصلاحيات في نظام واحد واضح وآمن.",
        demo: "افتح الديمو",
        featuresAction: "استكشف الوحدات",
        demoNote: "الديمو متاح مباشرة عبر موقع النظام المنشور.",
        preview: "لقطة فعلية من لوحة الموارد البشرية",
        previewNote: "بيانات تجريبية توضح واجهة النظام وأدوار الاستخدام.",
        challenge: "التحدي",
        challengeTitle: "إجراءات الموارد البشرية تتجزأ بسهولة.",
        solution: "الحل",
        solutionTitle: "مسار موحد لكل الموظف وإجراء.",
        overview: "ملخص المنظومة",
        screenshotsTitle: "لقطات حقيقية من النظام",
        screenshotNote: "لقطات من النسخة المحلية بحسابات الأدوار التجريبية والوضع الفاتح.",
        modulesTitle: "الوحدات الأساسية",
        plansTitle: "باقات تشغيل مقترحة",
        plansText: "الباقات التالية تجميع مقترح للميزات وليست اشتراكات حالية داخل المشروع.",
        plans: [
          {
            name: "الأساس",
            audience: "للشركات الصغيرة وفرق الموارد البشرية",
            description: "إدارة الموظفين والحضور والإجازات والخدمات الذاتية.",
            features: ["سجلات الموظفين والأقسام", "الحضور والورديات والإجازات", "الخدمات الذاتية", "التقارير الأساسية"],
          },
          {
            name: "النمو",
            audience: "للمؤسسات متعددة الأقسام",
            description: "أتمتة أكبر للرواتب والتوظيف والموافقات والتقارير.",
            features: ["جميع ميزات الأساس", "الرواتب والبدلات والاستقطاعات", "التوظيف وإجراءات دورة الموظف", "الموافقات والتقارير المتقدمة"],
            popular: true,
          },
          {
            name: "المؤسسة",
            audience: "للمجموعات والأدوار المتعددة",
            description: "تحكم مؤسسي كامل وصلاحيات وتدقيق تكاملي.",
            features: ["جميع ميزات النمو", "إدارة الأدوار والصلاحيات", "المصادقة الثنائية وسجل التدقيق", "الإعدادات والتكاملات والترخيص"],
          },
        ],
        accountsTitle: "حسابات تجربة الأدوار",
        accountsText: "يمكن استخدام الحسابات التالية للاختبار داخل بيئة التطوير.",
        accountRole: "الدور",
        accountAccess: "نطاق الصلاحيات",
        accounts: [
          ["admin@hrms.local", "Admin@Dev!2026", "Admin", "إدارة كاملة للنظام"],
          ["director@hrms.local", "Director@Dev!2026", "OfficeDirector", "إدارة المدير والموارد البشرية"],
          ["hr@hrms.local", "HrManager@Dev!2026", "HR", "الموارد البشرية دون إدارة المستخدمين والصلاحيات"],
          ["employee@hrms.local", "Employee@Dev!2026", "Employee", "الخدمات الذاتية دون الصفحات الإدارية"],
        ],
        securityTitle: "أمان قابل للرقابة",
        securityText: "كل دور يرى الصفحات التي يحتاجها فقط، مع سجل تدقيق للحركات الحساسة وإدارة دقيقة للمستخدمين والرخصة.",
        contactTitle: "هل تحتاج إلى تنفيذ منظومة موارد بشرية؟",
        contactText: "يمكننا تخصيص المسارات والصلاحيات والتقارير وفق عدد الموظفين وسياسات المنشأة.",
        contactAction: "تواصل عبر واتساب",
        allProjects: "العودة إلى المشاريع",
        publicLabel: "النسخة التجريبية",
      }
    : {
        back: "All projects",
        eyebrow: "Complete human resources operations",
        title: "From employee records to every HR decision.",
        text: "Connect workforce data, attendance, leave, payroll, recruitment, approvals, and permissions in one clear and secure system.",
        demo: "Open demo",
        featuresAction: "Explore modules",
        demoNote: "The demo is available directly through the deployed system.",
        preview: "Captured HR dashboard",
        previewNote: "Sample data demonstrates the system interface and role-based experience.",
        challenge: "Challenge",
        challengeTitle: "HR processes become fragmented quickly.",
        solution: "Solution",
        solutionTitle: "A unified flow for every employee action.",
        overview: "System overview",
        screenshotsTitle: "Real application screenshots",
        screenshotNote: "Captured locally with role-based demo accounts and light mode.",
        modulesTitle: "Core modules",
        plansTitle: "Suggested operating plans",
        plansText: "The following plans are proposed feature bundles, not active subscriptions in the app.",
        plans: [
          {
            name: "Essentials",
            audience: "For small companies and HR teams",
            description: "Employee records, attendance, leave, and self-service.",
            features: ["Employee and department records", "Attendance, shifts and leave", "Employee self-service", "Core reports"],
          },
          {
            name: "Growth",
            audience: "For multi-department organizations",
            description: "More automation for payroll, recruitment, approvals, and reporting.",
            features: ["Everything in Essentials", "Payroll, allowances and deductions", "Recruitment and employee lifecycle", "Advanced approvals and reports"],
            popular: true,
          },
          {
            name: "Enterprise",
            audience: "For groups and complex role models",
            description: "Complete institutional control, permissions, and integration.",
            features: ["Everything in Growth", "Role and permission management", "2FA and audit logging", "Settings, integrations and licensing"],
          },
        ],
        accountsTitle: "Role demo accounts",
        accountsText: "Use these accounts in the development environment.",
        accountRole: "Role",
        accountAccess: "Access scope",
        accounts: [
          ["admin@hrms.local", "Admin@Dev!2026", "Admin", "Full system administration"],
          ["director@hrms.local", "Director@Dev!2026", "OfficeDirector", "Director and HR operations"],
          ["hr@hrms.local", "HrManager@Dev!2026", "HR", "HR access without user and permission management"],
          ["employee@hrms.local", "Employee@Dev!2026", "Employee", "Self-service only, no administrative pages"],
        ],
        securityTitle: "Controllable security",
        securityText: "Each role sees only the pages it needs, with detailed audit logging and fine-grained administration.",
        contactTitle: "Ready to implement an HR system?",
        contactText: "We can tailor workflows, permissions, and reports to your employee count and company policy.",
        contactAction: "Chat on WhatsApp",
        allProjects: "Back to projects",
        publicLabel: "Live demo",
      };

  const screenshots = [
    ["hr-dashboard.png", isArabic ? "لوحة تحكم الموارد البشرية" : "HR dashboard", isArabic ? "المؤشرات والطلبات المعلقة والحضور والتوظيف ومركز العمليات في لقطة شاشة كاملة." : "Operational metrics, pending requests, attendance, recruitment, and actions in one full viewport."],
    ["director-dashboard.png", isArabic ? "لوحة المدير" : "Director dashboard", isArabic ? "رؤية المكتب الإداري للعمليات والموارد البشرية والتقارير." : "Executive visibility for operations, HR, and reporting."],
    ["hr-employees.png", isArabic ? "شؤون الموظفين" : "Employee management", isArabic ? "عرض سجلات الموظفين وأقسامهم وأوضاعهم الوظيفية." : "Employee records, departments, and employment status."],
    ["hr-departments.png", isArabic ? "الأقسام" : "Departments", isArabic ? "تنظيم الأقسام وتوزيع القوى العاملة داخل الهيكل الإداري." : "Department structure and workforce distribution."],
    ["hr-positions.png", isArabic ? "المناصب الوظيفية" : "Positions", isArabic ? "إدارة المناصب والمسميات والمستويات الوظيفية." : "Job titles, positions, and organizational levels."],
    ["hr-contracts.png", isArabic ? "العقود" : "Contracts", isArabic ? "متابعة العقود ومددها والتجديدات والانتهاء." : "Contract periods, renewals, and expiration tracking."],
    ["hr-org-chart.png", isArabic ? "الهيكل التنظيمي" : "Organization chart", isArabic ? "خريطة مرئية للعلاقات الإدارية والأقسام." : "Visual organizational hierarchy and reporting relationships."],
    ["hr-attendance.png", isArabic ? "الحضور والدوام" : "Attendance", isArabic ? "متابعة سجلات الحضور والورديات وتصحيحها." : "Review attendance records, shifts, and corrections."],
    ["hr-attendance-settings.png", isArabic ? "إعدادات الحضور" : "Attendance settings", isArabic ? "ضبط قواعد الحضور ومدة الدوام والإثباتات." : "Configure shifts, attendance rules, and proof settings."],
    ["hr-attendance-shifts.png", isArabic ? "الورديات" : "Shift management", isArabic ? "إنشاء الورديات ومواعيدها وأيام العمل." : "Create shifts, work schedules, and time periods."],
    ["hr-employee-shifts.png", isArabic ? "ربط الموظفين بالورديات" : "Employee shifts", isArabic ? "ربط الموظفين بالورديات المخصصة لهم." : "Assign employees to their scheduled shifts."],
    ["hr-attendance-corrections.png", isArabic ? "تصحيحات الحضور" : "Attendance corrections", isArabic ? "مراجعة طلبات تصحيح الحضور والموافقة عليها." : "Review and approve attendance corrections."],
    ["hr-leave-types.png", isArabic ? "أنواع الإجازات" : "Leave types", isArabic ? "إعداد أنواع الإجازات وأهدافها وقواعدها." : "Configure leave categories and rules."],
    ["hr-leave-allocations.png", isArabic ? "تخصيص الإجازات" : "Leave allocations", isArabic ? "تخصيص أرصدة الإجازات للموظفين والأقسام." : "Allocate leave balances to employees and departments."],
    ["hr-payroll.png", isArabic ? "الرواتب" : "Payroll", isArabic ? "دورات مسير الرواتب والمرتبات والمستحقات." : "Payroll cycles and employee compensation."],
    ["hr-allowances.png", isArabic ? "البدلات" : "Allowances", isArabic ? "إدارة البدلات وأنواعها والبيانات المرتبطة بالموظف." : "Manage allowance types and employee values."],
    ["hr-deductions.png", isArabic ? "الاستقطاعات" : "Deductions", isArabic ? "إدارة الاستقطاعات والمبالغ وقواعد تطبيقها." : "Configure deductions and payroll application rules."],
    ["hr-loans.png", isArabic ? "السلف" : "Employee loans", isArabic ? "متابعة طلبات السلف والأقساط والرصيد المتبقي." : "Track loan requests, installments, and balances."],
    ["hr-benefits.png", isArabic ? "المزايا" : "Employee benefits", isArabic ? "إدارة مزايا الموظفين وإعداداتها." : "Manage employee benefit records."],
    ["hr-leaves.png", isArabic ? "طلبات الإجازات" : "Leave requests", isArabic ? "مراجعة الطلبات والمواعيد والحالة والموافقات." : "Review leave requests, dates, status, and approvals."],
    ["hr-overtime.png", isArabic ? "العمل الإضافي" : "Overtime", isArabic ? "طلب ومراجعة وإدارة ساعات العمل الإضافي." : "Request and review overtime activity."],
    ["director-performance.png", isArabic ? "تقييم الأداء" : "Performance evaluations", isArabic ? "الأهداف والمقاييس والتقييمات والتغذية الراجعة." : "Goals, metrics, evaluations, and feedback."],
    ["director-performance-analytics.png", isArabic ? "تحليلات الأداء" : "Performance analytics", isArabic ? "تحليل مؤشرات الأداء والدرجات والتوجهات." : "Performance scores and organizational trends."],
    ["hr-training.png", isArabic ? "التدريب والتطوير" : "Training", isArabic ? "إدارة الدورات وبرامج التطوير والموظفين." : "Training programs and employee development."],
    ["hr-disciplinary.png", isArabic ? "الإجراءات التأديبية" : "Disciplinary actions", isArabic ? "التحذيرات والإجراءات التأديبية والاستقطاعات المرتبطة بها." : "Warnings, sanctions, and absence actions."],
    ["hr-recruitment.png", isArabic ? "التوظيف" : "Recruitment", isArabic ? "متابعة المرشحين والوظائف ومؤشرات التوظيف." : "Track candidates, vacancies, and recruitment activity."],
    ["hr-recruitment-vacancies.png", isArabic ? "الوظائف الشاغرة" : "Vacancies", isArabic ? "إنشاء ومتابعة الشواغر وطلبات التعيين." : "Create and track vacancies and hiring requests."],
    ["hr-recruitment-applications.png", isArabic ? "طلبات التوظيف" : "Recruitment applications", isArabic ? "مراجعة المتقدمين والملفات ومرحلة التوظيف." : "Review applicants and recruitment stages."],
    ["hr-recruitment-interviews.png", isArabic ? "المقابلات" : "Interviews", isArabic ? "جدولة المقابلات ومتابعة النتائج والملاحظات." : "Schedule interviews and track outcomes."],
    ["hr-recruitment-offers.png", isArabic ? "عروض العمل" : "Job offers", isArabic ? "إنشاء ومتابعة عروض التوظيف وحالتها." : "Create and track job offer status."],
    ["hr-assets.png", isArabic ? "عهد الموظفين" : "Employee assets", isArabic ? "إدارة الأصول وتسليمها واستلامها." : "Asset assignments and return tracking."],
    ["hr-policies.png", isArabic ? "سياسات الشركة" : "Company policies", isArabic ? "إدارة السياسات والنشرات التي تصل للموظفين." : "Publish and manage company policies."],
    ["hr-letters.png", isArabic ? "الخطابات والشهادات" : "Letters and certificates", isArabic ? "إنشاء الخطابات والشهادات المعتمدة للموظفين." : "Generate official letters and employee certificates."],
    ["hr-career.png", isArabic ? "التخطيط الوظيفي" : "Career planning", isArabic ? "مسارات التطوير والتخطيط للخلافة." : "Career paths and succession planning."],
    ["hr-approvals.png", isArabic ? "الموافقات" : "Approvals", isArabic ? "مراجعة الطلبات المعلقة واعتمادها أو رفضها." : "Review, approve, or reject pending workflows."],
    ["hr-reports.png", isArabic ? "تقارير الموارد البشرية" : "HR reports", isArabic ? "تقارير القوى العاملة والنشاط والتشغيل." : "Workforce, activity, and operational reporting."],
    ["hr-notifications.png", isArabic ? "الإشعارات" : "Notifications", isArabic ? "مركز تنبيهات النظام للطلبات والأحداث المهمة." : "System notifications for important tasks and events."],
    ["employee-dashboard.png", isArabic ? "لوحة الموظف" : "Employee dashboard", isArabic ? "واجهة الموظف لعرض نشاطه وخدماته الذاتية." : "Employee activity and self-service overview."],
    ["employee-profile.png", isArabic ? "ملف الموظف" : "My profile", isArabic ? "بيانات الموظف الأساسية والملف المرتبط بالحساب." : "Employee profile linked to the user account."],
    ["employee-attendance.png", isArabic ? "حضوري" : "My attendance", isArabic ? "سجل الحضور والانصراف الخاص بالموظف." : "Personal attendance and time records."],
    ["employee-leaves.png", isArabic ? "إجازاتي" : "My leaves", isArabic ? "طلب الإجازة ومتابعة حالتها وأرصدة الموظف." : "Leave requests, status, and balances."],
    ["employee-documents.png", isArabic ? "مستنداتي" : "My documents", isArabic ? "المستندات الشخصية الخاصة بالموظف." : "Personal employee documents."],
    ["employee-requests.png", isArabic ? "طلباتي" : "My requests", isArabic ? "المطالب والطلبات والخدمات المقدمة ذاتياً." : "Employee-submitted requests and services."],
    ["employee-salary.png", isArabic ? "راتبي" : "My salary", isArabic ? "عرض تفاصيل الراتب والمستحقات للموظف." : "Personal salary and compensation details."],
    ["employee-policies.png", isArabic ? "سياساتي" : "My policies", isArabic ? "السياسات والنشرات التي تخص الموظف." : "Policies and notices available to the employee."],
    ["admin-users.png", isArabic ? "إدارة المستخدمين" : "User management", isArabic ? "ربط حسابات النظام بالأدوار والموظفين." : "Manage system accounts, roles, and employee links."],
    ["admin-roles.png", isArabic ? "إدارة الأدوار" : "Role management", isArabic ? "الأدوار المختلفة ونطاق الوصول إلى الصفحات." : "Roles and their page and operation scope."],
    ["admin-permissions.png", isArabic ? "مصفوفة الصلاحيات" : "Permissions", isArabic ? "تحديد الصلاحيات التفصيلية لكل دور." : "Granular permission assignment for each role."],
    ["admin-audit.png", isArabic ? "سجل التدقيق" : "Audit logs", isArabic ? "تتبع الدخول والتغييرات والإجراءات الحساسة." : "Trace sign-ins, changes, and sensitive actions."],
    ["admin-two-factor.png", isArabic ? "المصادقة الثنائية" : "Two-factor authentication", isArabic ? "إدارة المصادقة الثنائية وحماية الحسابات." : "Manage two-factor account protection."],
    ["admin-integrations.png", isArabic ? "إعدادات التكامل" : "Integrations", isArabic ? "إدارة إعدادات التكامل والإشعارات الخارجية." : "Manage integration and external communication settings."],
    ["admin-company-settings.png", isArabic ? "إعدادات الشركة" : "Company settings", isArabic ? "البيانات العامة والعملة والشعار وإعدادات المؤسسة." : "Company details, currency, branding, and system settings."],
  ];

  return (
    <>
      <StaticPageSchema
        path={path}
        name={project.title[locale]}
        description={project.summary[locale]}
        locale={locale}
      />
      <article className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 md:px-8 md:pt-12">
      <div className="mb-6 flex items-center justify-between">
        <Link href={getProjectsPath(locale)} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-blue">
          {isArabic ? <ArrowUpRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          {copy.back}
        </Link>
        <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted">{copy.publicLabel}</span>
      </div>

      <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#08152f] px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-14">
        <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-10rem] right-[-6rem] h-96 w-96 rounded-full bg-blue/20 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-cyan-200">
              <BadgeCheck className="h-4 w-4" /> {copy.eyebrow}
            </span>
            <h1 className="mt-6 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{copy.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200">{copy.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://hrm-system.runasp.net/Identity/Account/Login" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-[#08152f] hover:-translate-y-0.5">
                {copy.demo} <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#hr-modules" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                {copy.featuresAction}
              </a>
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-300">{copy.demoNote}</p>
          </div>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl">
              <div className="aspect-[16/9] overflow-hidden rounded-xl bg-white">
                <img src="/images/projects/hr-system/hr-dashboard.png" alt={copy.preview} loading="eager" decoding="async" className="h-full w-full object-contain" />
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs text-slate-300">{copy.preview} — {copy.previewNote}</figcaption>
          </figure>
        </div>
      </section>

      <section className="grid gap-5 py-12 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue">{copy.challenge}</span>
          <h2 className="mt-3 text-2xl font-extrabold">{copy.challengeTitle}</h2>
          <p className="mt-4 text-sm leading-8 text-muted">{project.caseStudy.problem[locale]}</p>
        </div>
        <div className="rounded-3xl border border-cyan-900/10 bg-cyan-50 p-6 md:p-8 dark:border-cyan-200/10 dark:bg-cyan-950/20">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700">{copy.solution}</span>
          <h2 className="mt-3 text-2xl font-extrabold">{copy.solutionTitle}</h2>
          <p className="mt-4 text-sm leading-8 text-muted">{project.caseStudy.solution[locale]}</p>
        </div>
      </section>

      <section id="hr-modules" className="scroll-mt-24 py-12">
        <h2 className="mb-7 text-2xl font-extrabold md:text-3xl">{copy.modulesTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article key={feature.title} className="rounded-2xl border border-line bg-surface p-6">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-blue/10 text-blue"><Icon className="h-5 w-5" /></div>
                <h3 className="font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="hr-screenshots" className="scroll-mt-24 py-10">
        <div className="mb-7">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue">{copy.overview}</span>
          <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">{copy.screenshotsTitle}</h2>
          <p className="mt-3 text-sm text-muted">{copy.screenshotNote}</p>
        </div>
        <div className="grid gap-6">
          {screenshots.map(([file, title, description]) => (
            <figure key={file} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="aspect-[16/9] overflow-hidden bg-[#eef3f8]">
                <img src={`/images/projects/hr-system/${file}`} alt={title} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>
              <figcaption className="px-5 py-4">
                <span className="block font-bold">{title}</span>
                <span className="mt-1 block text-xs leading-6 text-muted">{description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="hr-plans" className="scroll-mt-24 py-12">
        <h2 className="text-2xl font-extrabold md:text-3xl">{copy.plansTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{copy.plansText}</p>
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {copy.plans.map((plan) => (
            <article key={plan.name} className="relative rounded-3xl border border-line bg-surface p-6">
              {"popular" in plan && plan.popular ? <span className="absolute end-5 top-5 rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">{isArabic ? "الأكثر شمولاً" : "Most comprehensive"}</span> : null}
              <h3 className="text-xl font-extrabold">{plan.name}</h3>
              <p className="mt-2 text-xs font-bold text-blue">{plan.audience}</p>
              <p className="mt-4 text-sm leading-7 text-muted">{plan.description}</p>
              <ul className="mt-5 space-y-3">
                {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{feature}</li>)}
              </ul>
              <a href={contactUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#08152f] px-4 py-2.5 text-sm font-bold text-white">{isArabic ? "اطلب عرضاً" : "Request a quote"}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="my-8 grid gap-5 rounded-3xl border border-line bg-surface p-6 md:p-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue">{isArabic ? "بيانات الدخول" : "Sign-in data"}</span>
          <h2 className="mt-3 text-2xl font-extrabold">{copy.accountsTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{copy.accountsText}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead><tr className="border-b border-line text-start text-muted"><th className="py-3">{isArabic ? "الحساب" : "Account"}</th><th>{isArabic ? "كلمة المرور" : "Password"}</th><th>{copy.accountRole}</th><th>{copy.accountAccess}</th></tr></thead>
            <tbody>
              {copy.accounts.map((account) => (
                <tr key={account[0]} className="border-b border-line/70">
                  <td className="py-3 font-semibold">{account[0]}</td><td dir="ltr">{account[1]}</td><td>{account[2]}</td><td>{account[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="my-12 rounded-3xl bg-[#08152f] p-6 text-white md:p-8">
        <ShieldCheck className="h-8 w-8 text-cyan-300" />
        <h2 className="mt-4 text-2xl font-extrabold">{copy.securityTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{copy.securityText}</p>
      </section>

      <section className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-surface p-6 md:flex-row md:items-center md:p-8">
        <div><h2 className="text-2xl font-extrabold">{copy.contactTitle}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{copy.contactText}</p></div>
        <a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-bold text-white">{copy.contactAction}<ArrowUpLeft className="h-4 w-4" /></a>
      </section>
      </article>
    </>
  );
}
