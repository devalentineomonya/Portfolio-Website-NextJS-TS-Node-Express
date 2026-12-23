export interface Story {
  title: string;
  category: string;
  date: string;
  readTime: string;
  description: string;
  url: string;
  tags: string[];
}

export const stories: Story[] = [
  {
    title: "Building a Modern Blog with Next.js and MDX",
    category: "Tech",
    date: "Feb 15, 2026",
    readTime: "3 min read",
    description:
      "A step-by-step guide to building a fast, easy-to-write blog with Next.js, markdown, and built-in SEO.",
    url: "https://v5.devalentine.com/blogs/building-a-modern-blog-with-nextjs",
    tags: ["Next.js", "SEO", "MDX"],
  },
  {
    title: "Deploying Next.js and NestJS on a $5 Linux VPS",
    category: "DevOps",
    date: "Feb 10, 2026",
    readTime: "4 min read",
    description:
      "How to ditch expensive cloud PaaS and run production Next.js and NestJS on a simple Linux VPS with Docker, SSL, and zero headaches.",
    url: "https://v5.devalentine.com/blogs/typescript-best-practices",
    tags: ["Linux", "VPS", "Docker"],
  },
  {
    title: "From SEO to GEO: Getting Cited by AI Search Engines",
    category: "Visibility",
    date: "Jan 28, 2026",
    readTime: "5 min read",
    description:
      "How ChatGPT, Perplexity, and Gemini find content, and how to structure your Next.js site so AI answers cite you directly.",
    url: "#",
    tags: ["GEO", "SEO", "Next.js"],
  },
];
