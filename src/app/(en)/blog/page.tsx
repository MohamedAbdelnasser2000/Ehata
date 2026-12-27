import { BlogIndex } from "@/components/blog/blog-index";
import { StaticPageSchema } from "@/components/ui/static-page-schema";
import { createStaticPageMetadata } from "@/lib/seo";

export const metadata = createStaticPageMetadata({
  title: "EHATA Blog | Digital Business Guides",
  description:
    "Practical guides from EHATA on ERP selection, warehouse and delivery operations, and planning Flutter mobile applications.",
  path: "/blog/",
  enPath: "/blog/",
  arPath: "/ar/blog/",
  locale: "en",
  ogTitle: "EHATA Blog | Digital Business Guides",
  ogDescription:
    "Practical guides for teams planning business systems, logistics workflows, and mobile products.",
});

export default function BlogPage() {
  return (
    <>
      <StaticPageSchema
        path="/blog/"
        name="EHATA Blog | Digital Business Guides"
        description="Practical guides for business systems, logistics workflows and mobile products."
        locale="en"
        type="CollectionPage"
      />
      <BlogIndex locale="en" />
    </>
  );
}
