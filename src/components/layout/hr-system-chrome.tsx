import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, BriefcaseBusiness, MessageCircle } from "lucide-react";
import { whatsappChatHref } from "@/data/site";
import type { Locale } from "@/lib/i18n";
import { getProjectPath, getProjectsPath } from "@/lib/project-routes";

function getCopy(locale: Locale) {
  return locale === "ar"
    ? {
        brand: "نظام الموارد البشرية",
        tagline: "منظومة شؤون الموظفين والرواتب",
        screenshots: "لقطات النظام",
        modules: "الوحدات",
        plans: "الباقات",
        contact: "تواصل معنا",
        language: "EN",
        title: "تشغيل الموارد البشرية في مسار واحد.",
        text: "الموظفون والحضور والإجازات والرواتب والتوظيف والصلاحيات.",
        links: "روابط سريعة",
        back: "العودة إلى المشاريع",
        rights: "جميع الحقوق محفوظة.",
        message: "مرحباً، أود معرفة المزيد عن نظام الموارد البشرية.",
      }
    : {
        brand: "HR Management",
        tagline: "Employee operations system",
        screenshots: "Screenshots",
        modules: "Modules",
        plans: "Plans",
        contact: "Contact us",
        language: "عربي",
        title: "Human resources in one operational flow.",
        text: "Employees, attendance, leave, payroll, recruitment, and permissions.",
        links: "Quick links",
        back: "Back to projects",
        rights: "All rights reserved.",
        message: "Hello, I would like to learn more about the HR management system.",
      };
}

export function HrSystemHeader({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const isArabic = locale === "ar";
  const projectPath = getProjectPath("hr-system", locale);
  const languagePath = getProjectPath("hr-system", isArabic ? "en" : "ar");
  const contactUrl = whatsappChatHref(copy.message);

  return (
    <header className="sticky top-0 z-[75] border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#08152f]/90">
      <nav aria-label={isArabic ? "التنقل في مشروع الموارد البشرية" : "HR system navigation"} className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-5 md:px-8">
        <Link href={projectPath} className="flex min-h-11 min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#08152f] text-cyan-300"><BriefcaseBusiness className="h-5 w-5" /></span>
          <span className="min-w-0"><span className="block truncate text-sm font-extrabold sm:text-base">{copy.brand}</span><span className="hidden text-[11px] text-muted sm:block">{copy.tagline}</span></span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {[["#hr-screenshots", copy.screenshots], ["#hr-modules", copy.modules], ["#hr-plans", copy.plans]].map(([href, label]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-semibold text-muted hover:bg-slate-100 hover:text-foreground dark:hover:bg-white/10">{label}</a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link href={languagePath} className="inline-flex min-h-11 items-center rounded-full border border-line px-3 py-2 text-xs font-bold text-muted hover:border-cyan-500/40 hover:text-cyan-700">{copy.language}</Link>
          <a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#08152f] px-3 py-2 text-xs font-bold text-white sm:px-4 sm:text-sm"><MessageCircle className="h-4 w-4" /><span className="hidden sm:inline">{copy.contact}</span></a>
        </div>
      </nav>
    </header>
  );
}

export function HrSystemFooter({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const isArabic = locale === "ar";
  const projectPath = getProjectPath("hr-system", locale);
  const projectsPath = getProjectsPath(locale);
  const contactUrl = whatsappChatHref(copy.message);
  const BackIcon = isArabic ? ArrowUpRight : ArrowUpLeft;

  return (
    <footer className="mt-10 border-t border-slate-800 bg-[#08152f] text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_0.8fr_1fr] md:px-8">
        <div>
          <Link href={projectPath} className="inline-flex min-h-11 items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan-300"><BriefcaseBusiness className="h-5 w-5" /></span><span className="font-extrabold">{copy.brand}</span></Link>
          <h2 className="mt-5 max-w-sm text-xl font-extrabold">{copy.title}</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">{copy.text}</p>
        </div>
        <nav aria-label={copy.links}>
          <h3 className="mb-4 text-sm font-bold">{copy.links}</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><a href="#hr-screenshots" className="inline-flex min-h-11 items-center hover:text-white">{copy.screenshots}</a></li>
            <li><a href="#hr-modules" className="inline-flex min-h-11 items-center hover:text-white">{copy.modules}</a></li>
            <li><a href="#hr-plans" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-white">{copy.plans}</a></li>
            <li><Link href={projectsPath} className="inline-flex min-h-11 items-center gap-2 hover:text-white"><BackIcon className="h-4 w-4" />{copy.back}</Link></li>
          </ul>
        </nav>
        <div><h3 className="mb-3 text-sm font-bold">{copy.contact}</h3><a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-bold"><MessageCircle className="h-4 w-4 text-cyan-300" />{copy.contact}</a></div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-slate-400 sm:flex-row md:px-8"><p>© {new Date().getFullYear()} {copy.brand}. {copy.rights}</p><Link href={projectsPath} className="inline-flex min-h-11 items-center">{copy.back}</Link></div></div>
    </footer>
  );
}
