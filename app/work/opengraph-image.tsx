import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Software, Next.js websites and NestJS systems built by Valentine Omonya";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Work",
    title: "Software, websites & systems.",
    subtitle:
      "Full-stack applications and Next.js sites deployed on Linux VPS, built for speed and search visibility.",
    badgeColor: "#e7dfd0",
    footerRight: "Selected work",
  });
}
