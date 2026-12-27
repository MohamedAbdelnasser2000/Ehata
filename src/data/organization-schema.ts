import { SITE_URL } from "@/lib/site-url";
import { CONTACT, SOCIALS } from "@/data/site";

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": organizationId,
      name: "EHATA",
      alternateName: "إحاطة",
      description:
        "Software engineering company and development academy. We build digital products and teach the skills behind them.",
      url: SITE_URL,
      sameAs: SOCIALS.map(({ href }) => href),
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/og-image.png`,
      email: CONTACT.email,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT.email,
          telephone: CONTACT.phones[0],
          availableLanguage: ["Arabic", "English"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
      areaServed: ["Egypt", "Saudi Arabia"],
      knowsLanguage: ["ar", "en"],
      knowsAbout: [
        "Custom software development",
        "ERP systems",
        "Dental clinic management software",
        "E-commerce platforms",
        "Learning management systems",
        "Software engineering education",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL,
      name: "EHATA – Digital Solutions",
      alternateName: "إحاطة",
      inLanguage: ["en", "ar"],
      publisher: { "@id": organizationId },
    },
  ],
};
