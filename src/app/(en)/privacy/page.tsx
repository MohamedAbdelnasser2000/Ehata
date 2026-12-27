import { PrivacyPolicy } from "@/components/sections/privacy-policy";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "Privacy Notice & Data Handling | EHATA",
  description:
    "Learn how EHATA – Digital Solutions handles contact requests and browser preferences on this website.",
  path: "/privacy/",
  enPath: "/privacy/",
  arPath: "/ar/privacy/",
  locale: "en",
  ogTitle: "Privacy Notice & Data Handling | EHATA",
  ogDescription:
    "How EHATA handles contact requests and browser preferences on this website.",
});

export default function PrivacyPage() {
  return (
    <>
      <StaticPageSchema
        path="/privacy/"
        name="Privacy Notice & Data Handling | EHATA"
        description="How EHATA handles contact requests and browser preferences."
        locale="en"
      />
      <PrivacyPolicy locale="en" />
    </>
  );
}
