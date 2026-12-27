import {
  FaqSection,
  PricingSection,
  ServicesDetailSection,
} from "@/components/sections/services-sections";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "Software Development Services Egypt — ERP, Web, Mobile | EHATA",
  description:
    "Custom software, web & SaaS platforms, ERP systems, UI/UX design, programming courses and consulting — with fixed-price, dedicated-team and hourly engagement models.",
  path: "/services/",
  enPath: "/services/",
  arPath: "/ar/services/",
  locale: "en",
  ogTitle: "Software Development Services Egypt — ERP, Web, Mobile | EHATA",
  ogDescription:
    "Six practice areas, three engagement models, one production-grade standard.",
});

export default function ServicesPage() {
  return (
    <>
      <StaticPageSchema
        path="/services/"
        name="Software Development Services Egypt — ERP, Web, Mobile | EHATA"
        description="Custom software, web, SaaS, ERP, UI/UX, training and consulting services."
        locale="en"
        type="CollectionPage"
      />
      <ServicesDetailSection />
      <PricingSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
