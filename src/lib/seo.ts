import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

function encodedLength(text: string): number {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&#x27;")
    .replace(/"/g, "&quot;").length;
}

function truncateByEncodedLength(text: string, maxLength: number): string {
  let result = text;
  while (result && encodedLength(result) > maxLength) {
    result = result.slice(0, -1);
  }
  return result;
}

export function createSeoTitle(title: string, maxLength = 60): string {
  if (encodedLength(title) <= maxLength) return title;

  const suffix = "…";
  const truncated = truncateByEncodedLength(
    title,
    maxLength - encodedLength(suffix),
  ).trimEnd();
  return `${truncated}${suffix}`;
}

export function createSeoDescription(
  description: string,
  locale: Locale,
  maxLength = 160,
): string {
  if (encodedLength(description) > maxLength) {
    return `${truncateByEncodedLength(description, maxLength - 1).trimEnd()}…`;
  }

  if (description.length >= 120) return description;

  const suffix =
    locale === "ar"
      ? " تعرّف على منهج إحاطة العملي في تحويل المتطلبات إلى حلول قابلة للتطبيق."
      : " Learn about EHATA's practical approach to turning requirements into reliable solutions.";

  const combined = `${description}${suffix}`;
  return encodedLength(combined) <= maxLength
    ? combined
    : `${truncateByEncodedLength(combined, maxLength - 1).trimEnd()}…`;
}

export function createTwitterMetadata(
  title: string,
  description: string,
  image = "/og-image.png",
): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  };
}

export function createStaticPageMetadata({
  title,
  description,
  path,
  enPath,
  arPath,
  locale,
  ogTitle = title,
  ogDescription = description,
}: {
  title: string;
  description: string;
  path: string;
  enPath: string;
  arPath: string;
  locale: Locale;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const seoTitle = createSeoTitle(title);
  const seoDescription = createSeoDescription(description, locale);
  const seoOgTitle = createSeoTitle(ogTitle);
  const seoOgDescription = createSeoDescription(ogDescription, locale);

  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    alternates: {
      canonical: path,
      languages: {
        en: enPath,
        ar: arPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      title: seoOgTitle,
      description: seoOgDescription,
      url: path,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "EHATA – Digital Solutions",
        },
      ],
    },
    twitter: createTwitterMetadata(seoOgTitle, seoOgDescription),
  };
}
