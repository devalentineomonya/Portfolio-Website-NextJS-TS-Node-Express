export interface WorkProject {
  title: string;
  category: string;
  description: string;
  /** Desktop screenshot, shown inside the browser frame. */
  image?: string;
  /** Mobile screenshot, shown inside the phone frame. Falls back to `image`. */
  mobileImage?: string;
  url: string;
  technologies: string[];
  year?: string;
  /** Footer label, e.g. "Live", "Open Source", "Under NDA". Defaults to "Live". */
  status?: string;
  /** Spans the full row of the grid with a taller preview stage. */
  featured?: boolean;
  archived?: boolean;
}

export const workProjects: WorkProject[] = [
  {
    title: "Soko",
    category: "Product",
    description:
      "Business software for retail shops. Next.js on the frontend, NestJS on the API, running on a Linux VPS with Docker. Real-time stock, M-Pesa till receipts, and zero lag.",
    image: "/work/soko-desktop.webp",
    mobileImage: "/work/soko-mobile.webp",
    url: "https://pos.devaltech.co.ke",
    technologies: ["next.js", "nestjs", "linux", "vps", "docker", "m-pesa"],
    year: "2026",
    featured: true,
  },
  {
    title: "Nine Hertz",
    category: "Personal",
    description:
      "A clinic management platform built from scratch with React and NestJS, packaged in Docker. Handles bookings, patient records, and revenue tracking in one place.",
    image: "/work/nine-hertz-desktop.webp",
    mobileImage: "/work/nine-hertz-mobile.webp",
    url: "https://medic.devalentine.com",
    technologies: ["react", "nestjs", "docker", "linux", "postgresql"],
    featured: true,
  },
  {
    title: "Devaltech",
    category: "Brand",
    description:
      "My software studio. We take early ideas and turn them into fast Next.js websites and NestJS systems, optimized for Google SEO and AI search engines (GEO), hosted on Linux VPS.",
    image: "/work/devaltech-desktop.webp",
    mobileImage: "/work/devaltech-mobile.webp",
    url: "https://www.devaltech.co.ke",
    technologies: ["next.js", "nestjs", "linux", "vps", "seo", "geo"],
  },
  {
    title: "lazyDLP",
    category: "Personal",
    description:
      "A friendlier way to use yt-dlp. A terminal app that downloads videos and audio without making you memorize commands.",
    image: "/work/lazydlp-desktop.webp",
    mobileImage: "/work/lazydlp-mobile.webp",
    url: "https://github.com/devalentineomonya/lazydlp",
    technologies: ["react", "ink tui", "linux"],
    status: "Open Source",
  },
  {
    title: "Journaling",
    category: "Personal",
    description:
      "A budgeting app that reads your M-Pesa messages and fills in your spending for you. It all stays private on your phone, with simple AI tips on top.",
    image: "/work/journaling-desktop.webp",
    mobileImage: "/work/journaling-mobile.webp",
    url: "https://journauling.devalentine.com/",
    technologies: ["react native", "expo", "ai"],
    featured: true,
  },
  {
    title: "University Computer Society",
    category: "Volunteer",
    description:
      "Community platform built with Next.js, featuring structured data, sharp SEO, and member tooling.",
    image: "/work/computer-society-desktop.webp",
    mobileImage: "/work/computer-society-mobile.webp",
    url: "https://computersocietyofkirinyaga.org",
    technologies: ["next.js", "tailwind", "seo"],
  },
  {
    title: "Tekobliss",
    category: "Client",
    description:
      "A blazing-fast Next.js website engineered for maximum SEO and GEO visibility, turning searchers and AI inquiries into qualified clients.",
    image: "/work/tekobliss-desktop.webp",
    mobileImage: "/work/tekobliss-mobile.webp",
    url: "https://tekobliss.com/",
    technologies: ["next.js", "seo", "geo", "tailwind"],
  },
  {
    title: "PBQ Simulator",
    category: "Client",
    description:
      "A practice tool for IT exam students. Built with React and NestJS, deployed on a Linux VPS with Docker and automated CI/CD for rock-solid uptime.",
    image: "/work/pbq-simulator-desktop.webp",
    mobileImage: "/work/pbq-simulator-mobile.webp",
    url: "https://pbqsimulator.com/",
    technologies: ["react", "nestjs", "linux", "vps", "docker", "ci/cd", "seo"],
  },
  {
    title: "Arorwet Secondary",
    category: "Client",
    description:
      "A fast, accessible school portal built with Next.js, making key academic information easy to find for parents and students on Google.",
    image: "/work/arorwet-desktop.webp",
    mobileImage: "/work/arorwet-mobile.webp",
    url: "https://www.arorwetsecondary.sc.ke/",
    technologies: ["next.js", "seo", "cms"],
  },
  {
    title: "Shopping Cart",
    category: "Archived",
    description: "A shopping cart I built to practice how online stores work.",
    url: "https://shoppingcart.devalentine.com/",
    technologies: [],
    archived: true,
  },
  {
    title: "DevalExpenses",
    category: "Archived",
    description: "An older expense tracker for keeping an eye on spending.",
    url: "https://expenses.devalentine.com",
    technologies: [],
    archived: true,
  },
  {
    title: "PHP Job Portal",
    category: "Archived",
    description:
      "A university class project where people post jobs and apply for them, built with PHP.",
    url: "https://php-job-management-portal.onrender.com/",
    technologies: [],
    archived: true,
  },
  {
    title: "DevalRide",
    category: "Archived",
    description: "An early prototype of a ride-hailing app.",
    url: "https://ride.devalentine.com",
    technologies: [],
    archived: true,
  },
];

export const getProject = (title: string): WorkProject => {
  const project = workProjects.find((p) => p.title === title);
  if (!project) throw new Error(`Unknown project: ${title}`);
  return project;
};

export const getHost = (url: string) => new URL(url).hostname.replace(/^www\./, "");
