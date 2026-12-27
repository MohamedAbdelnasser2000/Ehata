import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/data/types";
import { getServicePath } from "@/lib/service-routes";
import { SITE_URL } from "@/lib/site-url";
import {
  createSeoDescription,
  createSeoTitle,
  createTwitterMetadata,
} from "@/lib/seo";

export function createServiceMetadata(
  service: Service,
  locale: Locale,
): Metadata {
  const path = getServicePath(service.id, locale);
  const pageTitle = createSeoTitle(
    locale === "ar"
      ? `${service.title.ar} | خدمات EHATA`
      : `${service.title.en} | EHATA Services`,
  );
  const description = service.description[locale];
  const seoDescription = createSeoDescription(description, locale);

  return {
    title: { absolute: pageTitle },
    description: seoDescription,
    ...(SITE_URL
      ? {
          alternates: {
            canonical: path,
            languages: {
              en: getServicePath(service.id, "en"),
              ar: getServicePath(service.id, "ar"),
              "x-default": getServicePath(service.id, "en"),
            },
          },
        }
      : {}),
    openGraph: {
      type: "website",
      title: pageTitle,
      description: seoDescription,
      ...(SITE_URL ? { url: path } : {}),
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "EHATA – Digital Solutions",
        },
      ],
    },
    twitter: createTwitterMetadata(pageTitle, seoDescription),
    robots: { index: true, follow: true },
  };
}
