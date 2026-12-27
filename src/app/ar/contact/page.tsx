import { ContactHead, ContactMain } from "@/components/sections/contact-sections";
import { FaqSection } from "@/components/sections/services-sections";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "تواصل مع EHATA — احجز جلسة تحديد نطاق مجانية",
  description:
    "تواصل مع EHATA لمناقشة تطوير البرمجيات أو تطبيقات الويب وERP أو التدريب والاستشارات التقنية.",
  path: "/ar/contact/",
  enPath: "/contact/",
  arPath: "/ar/contact/",
  locale: "ar",
  ogTitle: "تواصل مع EHATA — احجز جلسة تحديد نطاق مجانية",
  ogDescription: "أخبرنا عن احتياجك وسنناقش معك الخطوة المناسبة.",
});

export default function ArabicContactPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/contact/"
        name="تواصل مع EHATA — احجز جلسة تحديد نطاق مجانية"
        description="تواصل مع EHATA لمناقشة البرمجيات وSaaS وERP والتدريب."
        locale="ar"
        type="ContactPage"
      />
      <ContactHead />
      <ContactMain />
      <FaqSection />
    </>
  );
}
