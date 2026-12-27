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
  title: "برمجيات أعمال وأنظمة تشغيل مخصصة في مصر — EHATA",
  description:
    "تبني إحاطة برمجيات تشغيلية مخصصة للشركات المصرية: منصات توصيل، أنظمة ERP، إدارة عيادات وصيدليات، وتدريب احترافي للمطورين.",
  path: "/ar/",
  enPath: "/",
  arPath: "/ar/",
  locale: "ar",
  ogTitle: "برمجيات أعمال وأنظمة تشغيل مخصصة في مصر — EHATA",
  ogDescription:
    "تبني إحاطة برمجيات تشغيلية مخصصة للشركات المصرية: منصات توصيل، أنظمة ERP، إدارة عيادات وصيدليات، وتدريب احترافي للمطورين.",
});

export default function ArabicHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <StaticPageSchema
        path="/ar/"
        name="برمجيات أعمال وأنظمة تشغيل مخصصة في مصر — EHATA"
        description="برمجيات تشغيلية مخصصة للشركات المصرية."
        locale="ar"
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
