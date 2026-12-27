import { AcademyIndexSection } from "@/components/academy/academy-index";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "دورات برمجة احترافية بالقاهرة — أكاديمية EHATA",
  description:
    "مسارات تدريبية عملية في تطوير البرمجيات و.NET وPHP وتطبيقات الهواتف والذكاء الاصطناعي، بإشراف مهندسين وممارسين.",
  path: "/ar/academy/",
  enPath: "/academy/",
  arPath: "/ar/academy/",
  locale: "ar",
  ogTitle: "دورات برمجة احترافية بالقاهرة — أكاديمية EHATA",
  ogDescription:
    "اختر مسارًا تدريبيًا عمليًا في تطوير البرمجيات وابنِ مشاريع تساعدك على تطبيق ما تتعلمه.",
});

export default function ArabicAcademyPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/academy/"
        name="دورات برمجة احترافية بالقاهرة — أكاديمية EHATA"
        description="مسارات برمجية عملية بإشراف مهندسين وممارسين."
        locale="ar"
        type="CollectionPage"
      />
      <AcademyIndexSection />
    </>
  );
}
