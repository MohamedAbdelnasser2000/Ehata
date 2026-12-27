import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "Software Projects Portfolio — Delivery, ERP, Clinic Systems | EHATA",
  description:
    "Case studies from EHATA – Digital Solutions: SaaS platforms, web apps, mobile products, ERP systems and training platforms.",
  path: "/projects/",
  enPath: "/projects/",
  arPath: "/ar/projects/",
  locale: "en",
  ogTitle: "Software Projects Portfolio — Delivery, ERP, Clinic Systems | EHATA",
  ogDescription:
    "Filterable portfolio with full case studies: challenge, solution, technology and results.",
});

export default function ProjectsPage() {
  return (
    <>
      <StaticPageSchema
        path="/projects/"
        name="Software Projects Portfolio — Delivery, ERP, Clinic Systems | EHATA"
        description="Case studies from EHATA across SaaS, ERP, web, mobile and training platforms."
        locale="en"
        type="CollectionPage"
      />
      <ProjectsExplorer />
      <CtaBanner />
    </>
  );
}
