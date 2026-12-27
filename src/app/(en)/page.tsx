import { organizationSchema } from "@/data/organization-schema";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessStepsSection } from "@/components/sections/process-steps-section";
import { ServicesPreviewSection } from "@/components/sections/services-preview-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { BlogHighlightsSection } from "@/components/sections/blog-highlights-section";
import { CoursesHighlightSection } from "@/components/sections/courses-highlight-section";
import { TechMarqueeSection } from "@/components/sections/tech-marquee-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "Custom Business Software Egypt — EHATA",
  description:
    "EHATA builds custom business software for Egyptian companies: delivery platforms, ERP systems, clinic operations, and SaaS products. Cairo-based engineering team.",
  path: "/",
  enPath: "/",
  arPath: "/ar/",
  locale: "en",
  ogTitle: "Custom Business Software Egypt — EHATA",
  ogDescription:
    "EHATA builds custom business software for Egyptian companies: delivery platforms, ERP systems, clinic operations, and SaaS products. Cairo-based engineering team.",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <StaticPageSchema
        path="/"
        name="Custom Business Software Egypt — EHATA"
        description="EHATA builds custom business software for Egyptian companies."
        locale="en"
      />
      <HeroSection />
      <ProcessStepsSection />
      <ServicesPreviewSection />
      <FeaturedProjectsSection />
      <BlogHighlightsSection />
      <CoursesHighlightSection />
      <TechMarqueeSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
