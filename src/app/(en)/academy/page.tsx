import { AcademyIndexSection } from "@/components/academy/academy-index";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "Programming Courses Cairo — EHATA Academy",
  description:
    "Five professional tracks at EHATA Academy: full-stack .NET, full-stack PHP, mobile apps, artificial intelligence and software engineering — taught by engineers who ship.",
  path: "/academy/",
  enPath: "/academy/",
  arPath: "/ar/academy/",
  locale: "en",
  ogTitle: "Programming Courses Cairo — EHATA Academy",
  ogDescription:
    "Pick a practice-led track and build a portfolio employers can open: .NET, PHP, mobile, AI and software engineering.",
});

export default function AcademyPage() {
  return (
    <>
      <StaticPageSchema
        path="/academy/"
        name="Programming Courses Cairo — EHATA Academy"
        description="Practice-led software engineering tracks taught by engineers who ship."
        locale="en"
        type="CollectionPage"
      />
      <AcademyIndexSection />
    </>
  );
}
