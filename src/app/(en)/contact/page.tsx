import { ContactHead, ContactMain } from "@/components/sections/contact-sections";
import { FaqSection } from "@/components/sections/services-sections";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "Contact EHATA — Free Project Scoping Session",
  description:
    "Contact EHATA – Digital Solutions for software projects, SaaS builds, ERP systems or programming courses. We reply within one business day.",
  path: "/contact/",
  enPath: "/contact/",
  arPath: "/ar/contact/",
  locale: "en",
  ogTitle: "Contact EHATA — Free Project Scoping Session",
  ogDescription: "Start a conversation about your product or training goals.",
});

export default function ContactPage() {
  return (
    <>
      <StaticPageSchema
        path="/contact/"
        name="Contact EHATA — Free Project Scoping Session"
        description="Contact EHATA for software projects, SaaS builds, ERP systems or training."
        locale="en"
        type="ContactPage"
      />
      <ContactHead />
      <ContactMain />
      <FaqSection />
    </>
  );
}
