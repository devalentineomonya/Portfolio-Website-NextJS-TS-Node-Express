import type { Metadata } from "next";
import { WorkIndex } from "@/components/pages/work-index";
import { JsonLd } from "@/components/site/json-ld";
import { workProjects } from "@/data/work";
import { breadcrumbSchema, projectListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Software and websites built by Valentine Omonya with Next.js, NestJS and Linux VPS deployment — giving life to ideas with SEO and GEO visibility.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | Valentine Omonya",
    description:
      "Software and websites built by Valentine Omonya with Next.js, NestJS and Linux VPS deployment — giving life to ideas with SEO and GEO visibility.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <main>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
          projectListSchema(workProjects),
        ]}
      />
      <WorkIndex />
    </main>
  );
}
