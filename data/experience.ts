export interface Role {
  title: string;
  type: string;
  dateRange: string;
  isCurrent?: boolean;
  description: string;
  technologies?: string[];
}

export interface Experience {
  company: string;
  location: string;
  roles: Role[];
}

export const experiences: Experience[] = [
  {
    company: "Freelance & Client Systems",
    location: "Nairobi, Kenya / Remote",
    roles: [
      {
        title: "Full-Stack Developer (Next.js & NestJS)",
        type: "Direct Client Work",
        dateRange: "2024 - Present",
        isCurrent: true,
        description:
          "I turn ideas into working web apps and websites with Next.js and NestJS, deployed on Linux VPS servers. Built for real speed, high search & AI engine visibility (SEO & GEO), and reliable uptime.",
        technologies: [
          "next.js",
          "nestjs",
          "linux",
          "vps",
          "docker",
          "seo",
          "geo",
          "typescript",
          "postgresql",
        ],
      },
    ],
  },
  {
    company: "Transcom Media",
    location: "Nairobi, Kenya",
    roles: [
      {
        title: "Full-Stack Engineer & Consultant",
        type: "Client Systems",
        dateRange: "May 2024 - Present",
        isCurrent: true,
        description:
          "Built fast client websites and backend tools, managing Linux hosting and ensuring clean SEO structure so pages load fast and rank well.",
        technologies: ["next.js", "javascript", "linux", "mysql", "seo", "php"],
      },
    ],
  },
  {
    company: "University Computer Society",
    location: "Kenya",
    roles: [
      {
        title: "Lead Platform Architect & Vice Chair",
        type: "Product & Growth",
        dateRange: "Sep 2023 - Present",
        isCurrent: true,
        description:
          "Led the platform build with Next.js and NestJS. Built member portals, handled VPS hosting, and grew active members by 40%.",
        technologies: ["next.js", "nestjs", "linux", "vps", "typescript"],
      },
    ],
  },
  {
    company: "Nine Hertz (Clinic Management)",
    location: "Nairobi, Kenya",
    roles: [
      {
        title: "Full-Stack Product Engineer",
        type: "Healthcare SaaS",
        dateRange: "2024",
        description:
          "Turned an early healthcare concept into a production clinic app with React, NestJS and Docker: appointments, patient records and billing in one dashboard.",
        technologies: ["react", "nestjs", "docker", "linux", "postgresql"],
      },
    ],
  },
];
