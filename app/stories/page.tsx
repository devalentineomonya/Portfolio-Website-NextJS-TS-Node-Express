import type { Metadata } from "next";
import { StoriesIndex } from "@/components/pages/stories-index";
import { JsonLd } from "@/components/site/json-ld";
import { stories } from "@/data/stories";
import { breadcrumbSchema, storiesListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Notes on Next.js, NestJS, Linux VPS deployment, SEO, GEO, and shipping software people use.",
  alternates: { canonical: "/stories" },
  openGraph: {
    title: "Stories | Valentine Omonya",
    description:
      "Notes on Next.js, NestJS, Linux VPS deployment, SEO, GEO, and shipping software people use.",
    url: "/stories",
  },
};

export default function StoriesPage() {
  return (
    <main>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Stories", path: "/stories" },
          ]),
          storiesListSchema(stories),
        ]}
      />
      <StoriesIndex />
    </main>
  );
}
