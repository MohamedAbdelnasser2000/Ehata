import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetail } from "@/components/academy/course-detail";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { createSeoDescription, createSeoTitle, createTwitterMetadata } from "@/lib/seo";

/**
 * Static export: only the slugs returned here are built, and unknown slugs
 * are rejected at build time (`dynamicParams = false`).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

type CourseRouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CourseRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) return { title: "Course not found" };
  const title = createSeoTitle(`${course.title.en} | EHATA Academy`);
  const description = createSeoDescription(course.shortDescription.en, "en");

  return {
    title: course.title.en,
    description,
    openGraph: {
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "EHATA – Digital Solutions" }],
      title,
      description,
      url: `/academy/${course.slug}/`,
      type: "website",
      locale: "en_US",
    },
    twitter: createTwitterMetadata(title, description),
    alternates: {
      canonical: `/academy/${course.slug}/`,
      languages: {
        en: `/academy/${course.slug}/`,
        ar: `/ar/academy/${course.slug}/`,
        "x-default": `/academy/${course.slug}/`,
      },
    },
  };
}

export default async function CoursePage({ params }: CourseRouteProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) notFound();

  return <CourseDetail course={course} />;
}
