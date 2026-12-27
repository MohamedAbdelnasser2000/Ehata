import { PrivacyPolicy } from "@/components/sections/privacy-policy";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "إشعار الخصوصية وإدارة البيانات | EHATA",
  description:
    "تعرف على كيفية تعامل EHATA مع طلبات التواصل وتفضيلات المتصفح في هذا الموقع.",
  path: "/ar/privacy/",
  enPath: "/privacy/",
  arPath: "/ar/privacy/",
  locale: "ar",
  ogTitle: "إشعار الخصوصية وإدارة البيانات | EHATA",
  ogDescription: "كيفية التعامل مع طلبات التواصل وتفضيلات المتصفح في الموقع.",
});

export default function ArabicPrivacyPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/privacy/"
        name="إشعار الخصوصية وإدارة البيانات | EHATA"
        description="كيف تتعامل إحاطة مع طلبات التواصل وتفضيلات المتصفح."
        locale="ar"
      />
      <PrivacyPolicy locale="ar" />
    </>
  );
}
