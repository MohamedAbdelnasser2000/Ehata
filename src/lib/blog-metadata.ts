import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import type { BlogPost } from "@/data/blog";
import { getBlogPostPath } from "@/lib/blog-routes";
import { SITE_URL } from "@/lib/site-url";
import { createSeoDescription, createSeoTitle } from "@/lib/seo";

export function createBlogMetadata(
  post: BlogPost,
  locale: Locale,
): Metadata {
  const path = getBlogPostPath(post.slug, locale);
  const englishPath = getBlogPostPath(post.slug, "en");
  const arabicPath = getBlogPostPath(post.slug, "ar");
  const title = post.title[locale];
  const description = post.excerpt[locale];
  const seoTitle = createSeoTitle(`${title} | EHATA Blog`);
  const seoDescription = createSeoDescription(description, locale);
  const updatedAt = post.updatedAt ?? post.publishedAt;

  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    keywords: [title, post.category[locale], "EHATA"],
    alternates: {
      canonical: path,
      languages: {
        en: englishPath,
        ar: arabicPath,
        "x-default": englishPath,
      },
    },
    openGraph: {
      type: "article",
      title: seoTitle,
      description: seoDescription,
      url: path,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      publishedTime: post.publishedAt,
      modifiedTime: updatedAt,
      authors: ["EHATA Editorial Team"],
      tags: [post.category[locale]],
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "EHATA – Digital Solutions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}
