import { SITE_URL } from "@/lib/site-url";
import type { Locale } from "@/lib/i18n";
import type { Course } from "@/data/types";

interface PageSchemaProps {
  path: string;
  name: string;
  description: string;
  locale: Locale;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
}

export function createPageSchema({
  path,
  name,
  description,
  locale,
  type = "WebPage",
}: PageSchemaProps) {
  const url = `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };
}

export function createFaqSchema({
  id,
  questions,
}: {
  id: string;
  questions: Array<{ question: string; answer: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": id,
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function createCourseSchema({
  course,
  locale,
  path,
}: {
  course: Course;
  locale: Locale;
  path: string;
}) {
  const url = `${SITE_URL}${path}`;
  const name = course.title[locale];
  const description = course.shortDescription[locale];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        url,
        name,
        description,
        inLanguage: locale,
        provider: { "@id": `${SITE_URL}/#organization` },
        teaches: course.outcomes.map((outcome) => outcome[locale]),
        coursePrerequisites: course.requirements.map(
          (requirement) => requirement[locale],
        ),
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "onsite",
          courseSchedule: {
            "@type": "Schedule",
            scheduleTimezone: "Africa/Cairo",
          },
        },
      },
      createFaqSchema({
        id: `${url}#faq`,
        questions: course.faq.map((item) => ({
          question: item.q[locale],
          answer: item.a[locale],
        })),
      }),
    ],
  };
}
