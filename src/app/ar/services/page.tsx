import {
  FaqSection,
  PricingSection,
  ServicesDetailSection,
} from "@/components/sections/services-sections";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "خدمات تطوير البرمجيات والأنظمة في مصر — EHATA",
  description:
    "استكشف خدمات EHATA في تطوير البرمجيات المخصصة وتطبيقات الويب وSaaS وأنظمة ERP والتصميم والتدريب والاستشارات التقنية.",
  path: "/ar/services/",
  enPath: "/services/",
  arPath: "/ar/services/",
  locale: "ar",
  ogTitle: "خدمات تطوير البرمجيات والأنظمة في مصر — EHATA",
  ogDescription: "حلول برمجية وتدريب تقني مصممان وفق احتياجاتك.",
});

export default function ArabicServicesPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/services/"
        name="خدمات تطوير البرمجيات والأنظمة في مصر — EHATA"
        description="خدمات البرمجيات المخصصة وSaaS وERP والتصميم والتدريب والاستشارات."
        locale="ar"
        type="CollectionPage"
      />
      <ServicesDetailSection />
      <PricingSection />
      <FaqSection />
    </>
  );
}
