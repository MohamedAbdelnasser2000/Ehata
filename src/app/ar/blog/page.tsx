import { BlogIndex } from "@/components/blog/blog-index";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "مدونة EHATA | أدلة الأعمال الرقمية",
  description:
    "أدلة عملية من EHATA حول اختيار أنظمة ERP وإدارة المخازن والتوصيل والتخطيط لتطبيقات Flutter.",
  path: "/ar/blog/",
  enPath: "/blog/",
  arPath: "/ar/blog/",
  locale: "ar",
  ogTitle: "مدونة EHATA | أدلة الأعمال الرقمية",
  ogDescription:
    "أدلة عملية للفرق التي تخطط لأنظمة الأعمال وإجراءات اللوجستيات ومنتجات الموبايل.",
});

export default function ArabicBlogPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/blog/"
        name="مدونة EHATA | أدلة الأعمال الرقمية"
        description="أدلة عملية لأنظمة الأعمال وإجراءات اللوجستيات ومنتجات الموبايل."
        locale="ar"
        type="CollectionPage"
      />
      <BlogIndex locale="ar" />
    </>
  );
}
