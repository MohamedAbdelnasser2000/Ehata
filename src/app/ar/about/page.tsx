import {
  AboutHero,
  ProcessSection,
  StoryMissionVision,
  TeamSection,
  TimelineSection,
  ValuesSection,
} from "@/components/sections/about-sections";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "عن إحاطة — شركة برمجيات وأكاديمية تدريب بالقاهرة",
  description:
    "تعرف على إحاطة، ورسالتنا وقيمنا وفريقنا ومنهجية العمل التي نتبعها في تطوير البرمجيات والتدريب التقني.",
  path: "/ar/about/",
  enPath: "/about/",
  arPath: "/ar/about/",
  locale: "ar",
  ogTitle: "عن إحاطة — شركة برمجيات وأكاديمية تدريب بالقاهرة",
  ogDescription: "قصتنا وفريقنا ومنهجية العمل في إحاطة للحلول الرقمية.",
});

export default function ArabicAboutPage() {
  return (
    <>
      <StaticPageSchema
        path="/ar/about/"
        name="عن إحاطة — شركة برمجيات وأكاديمية تدريب بالقاهرة"
        description="تعرف على إحاطة ورسالتها وقيمها ومنهجية عملها."
        locale="ar"
        type="AboutPage"
      />
      <AboutHero />
      <StoryMissionVision />
      <ValuesSection />
      <TimelineSection />
      <TeamSection />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
