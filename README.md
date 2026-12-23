# Valentine Omonya — portfolio

Personal portfolio for Valentine Omonya, a software engineer in Nairobi. Built with Next.js (App Router), React, GSAP, Lenis and Matter.js.

## Getting started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `bun run dev`          | Start the dev server                          |
| `bun run build`        | Production build                              |
| `bun run lint`         | ESLint                                        |
| `bun run typecheck`    | TypeScript, no emit                           |
| `bun run format`       | Prettier, write (needs prettier on your PATH) |
| `bun run format:check` | Prettier, check only                          |
| `bun run cf:dev`       | Build static export and preview on Workers    |
| `bun run cf:deploy`    | Build and deploy production to Cloudflare     |
| `bun run cf:preview`   | Build and deploy a branch preview to Workers  |

## Deployment (Cloudflare Workers)

The app exports statically (`out/`) and deploys to Cloudflare Workers via `.github/workflows/deploy.yml`:

- `main` deploys to `https://www.devalentine.com` (and `https://devalentine.com` 301-redirects to `www`).
- Any other branch deploys as a Worker Preview on `<branch>.devalentine.com` (trailing `.0` is stripped, so `v1.0` -> `v1.devalentine.com`).

Required GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN` — API token with **Workers Scripts: Edit** and **Zone / DNS** permissions for `devalentine.com`
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare Account ID

## Structure

```
app/                 routes: / , /work, /experience, /stories, 404, sitemap, global styles
components/
  home/              sections of the home page (hero, manifesto, services, work, process, ...)
  pages/             client components for /work, /experience, /stories and the 404 scene
  layout/            nav, footer, page curtain, smooth scroll, back to top
  ui/                shared bits: Brace the mascot, icons
data/                hero copy, work projects, experience, stories
public/              avatar and project screenshots
```

All styles live in `app/globals.css`, scoped under `.site` with a `site-` class prefix.

## Content

Edit the files in `data/` to change copy, projects, roles and stories. Project screenshots go in `public/work/`.

## Previous versions

Older designs are kept as branches: `v1.0` to `v7.0`.
