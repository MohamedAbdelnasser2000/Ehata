import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "معرض المشاريع والأنظمة المنفذة — EHATA",
  description:
    "استعرض نماذج ودراسات مشاريع إحاطة في تطبيقات الويب ومنصات SaaS والأنظمة الإدارية والتدريبية.",
  path: "/ar/projects/",
  enPath: "/projects/",
  arPath: "/ar/projects/",
  locale: "ar",
  ogTitle: "معرض المشاريع والأنظمة المنفذة — EHATA",
  ogDescription:
    "استعرض نماذج ودراسات المشاريع، مع توضيح نطاق كل مشروع وتقنياته.",
});

export default function ArabicProjectsPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/projects/"
        name="معرض المشاريع والأنظمة المنفذة — EHATA"
        description="دراسات مشاريع إحاطة في الويب وSaaS والأنظمة الإدارية والتدريبية."
        locale="ar"
        type="CollectionPage"
      />
      <ProjectsExplorer />
      <CtaBanner />
    </>
  );
}
