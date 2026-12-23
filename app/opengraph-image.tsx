import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";

export const alt =
  "Valentine Omonya, full-stack developer: Next.js, NestJS, Linux VPS deployment, SEO & GEO";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Full-Stack Developer",
    title: "Valentine Omonya. Next.js & NestJS.",
    subtitle:
      "Giving life to your ideas with software and websites deployed on Linux VPS, built for SEO and GEO visibility.",
    badgeColor: "#cfe0d4",
    footerRight: "Nairobi · Open for projects",
  });
}
