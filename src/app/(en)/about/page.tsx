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
  title: "About EHATA — Cairo Software Agency & Coding Academy",
  description:
    "EHATA is a software engineering company and development academy. Our story, mission, values, team and the five-stage process behind every launch.",
  path: "/about/",
  enPath: "/about/",
  arPath: "/ar/about/",
  locale: "en",
  ogTitle: "About EHATA — Cairo Software Agency & Coding Academy",
  ogDescription:
    "A company that works like an academy: engineers who ship, teachers who keep shipping.",
});

export default function AboutPage() {
  return (
    <>
      <StaticPageSchema
        path="/about/"
        name="About EHATA — Cairo Software Agency & Coding Academy"
        description="EHATA is a software engineering company and development academy."
        locale="en"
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
