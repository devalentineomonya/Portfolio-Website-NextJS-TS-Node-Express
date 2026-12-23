import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";

export const alt =
  "Track record of Valentine Omonya: Next.js & NestJS projects, Linux server setups, and client software";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogImage({
    eyebrow: "Track Record",
    title: "Real clients. Live systems.",
    subtitle:
      "Next.js web apps, NestJS backends, Linux VPS deployments, and client systems shipped and running.",
    badgeColor: "#cfe0d4",
    footerRight: "Track record · Open for projects",
  });
}
