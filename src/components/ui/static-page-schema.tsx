import type { Locale } from "@/lib/i18n";
import { createPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";

export function StaticPageSchema({
  path,
  name,
  description,
  locale,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  locale: Locale;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
}) {
  return (
    <JsonLd
      data={createPageSchema({ path, name, description, locale, type })}
    />
  );
}
