import type { CSSProperties, ReactNode } from "react";
import { Brace } from "@/components/ui/brace";
import { SystemMotion } from "@/components/home/system-motion";

const TITLE = "From a raw idea to living software.";

const COPY =
  "Sketches in a notebook, messy docs, or a concept waiting in your head. I turn ideas into fast Next.js websites and NestJS apps, put them live on a Linux VPS, and make sure search engines and AI assistants actually notice you.";

/** A point on the board: x/y on desktop, mx/my on small screens, as % of the board. */
type Spot = { x: number; y: number; mx: number; my: number };

const spot = ({ x, y, mx, my }: Spot) =>
  ({ "--x": `${x}%`, "--y": `${y}%`, "--mx": `${mx}%`, "--my": `${my}%` }) as CSSProperties;

const ICONS: Record<string, ReactNode> = {
  chat: (
    <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-5 4v-4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
  ),
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  chart: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="m7 15 3-4 3 2 4-5" />
    </>
  ),
  sheet: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 4v16" />
    </>
  ),
  bell: <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4ZM10 20a2 2 0 0 0 4 0" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M8 15h2M14 15h2" />
    </>
  ),
  cloud: <path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 10 4 4 0 0 0 7 18Z" />,
};

/**
 * The apps, in the order they get wired up (clockwise from the folder).
 * `from` is where each one lies in the mess, tilted by `r`; `to` is its slot around the hub.
 */
const APPS = [
  {
    icon: "folder",
    tone: "var(--tangerine)",
    badge: 4,
    r: 6,
    from: { x: 6, y: 40, mx: 10, my: 30 },
    to: { x: 28, y: 44, mx: 13, my: 40 },
  },
  {
    icon: "bell",
    tone: "var(--sand)",
    badge: 9,
    r: -10,
    from: { x: 32, y: 84, mx: 24, my: 90 },
    to: { x: 46, y: 20, mx: 30, my: 13 },
  },
  {
    icon: "chat",
    tone: "var(--chalk)",
    badge: 2,
    r: -8,
    from: { x: 10, y: 18, mx: 12, my: 8 },
    to: { x: 70, y: 22, mx: 70, my: 13 },
  },
  {
    icon: "sheet",
    tone: "var(--sand)",
    badge: 0,
    r: 4,
    from: { x: 53, y: 24, mx: 80, my: 7 },
    to: { x: 85, y: 42, mx: 87, my: 40 },
  },
  {
    icon: "mail",
    tone: "var(--tangerine)",
    badge: 12,
    r: 8,
    from: { x: 69, y: 88, mx: 62, my: 90 },
    to: { x: 83, y: 70, mx: 87, my: 70 },
  },
  {
    icon: "calendar",
    tone: "var(--chalk)",
    badge: 0,
    r: -6,
    from: { x: 95, y: 88, mx: 90, my: 84 },
    to: { x: 67, y: 86, mx: 67, my: 91 },
  },
  {
    icon: "chart",
    tone: "var(--sand)",
    badge: 0,
    r: -5,
    from: { x: 30, y: 38, mx: 42, my: 30 },
    to: { x: 42, y: 86, mx: 33, my: 91 },
  },
  {
    icon: "cloud",
    tone: "var(--chalk)",
    badge: 0,
    r: 10,
    from: { x: 97, y: 72, mx: 90, my: 46 },
    to: { x: 24, y: 70, mx: 13, my: 70 },
  },
] as const;

const NOTES = [
  {
    text: "Where do we host this?",
    tone: "var(--sand)",
    r: -3,
    at: { x: 17, y: 57, mx: 22, my: 58 },
  },
  {
    text: "Cloud bill is $400/mo?!",
    tone: "var(--chalk)",
    r: 3,
    at: { x: 40, y: 79, mx: 44, my: 74 },
  },
  {
    text: "Does ChatGPT even see us?",
    tone: "var(--sand)",
    r: 7,
    at: { x: 64, y: 42, mx: 66, my: 38 },
  },
  {
    text: "Why don't we rank on Google?",
    tone: "var(--chalk)",
    r: 9,
    at: { x: 80, y: 27, mx: 46, my: 13 },
  },
  {
    text: "Only works on my laptop...",
    tone: "var(--sand)",
    r: -4,
    at: { x: 91, y: 38, mx: 82, my: 64 },
  },
] as const;

const CABLES = [
  { tone: "var(--chalk)", r: 8, at: { x: 34, y: 17, mx: 30, my: 44 } },
  { tone: "var(--sand)", r: 22, at: { x: 93, y: 52, mx: 74, my: 22 } },
  { tone: "var(--tangerine)", r: -12, at: { x: 11, y: 84, mx: 16, my: 80 } },
] as const;

const HUB: Spot = { x: 56, y: 56, mx: 50, my: 50 };
const BRACE: Spot = { x: 48.5, y: 72, mx: 50, my: 84 };

/** Second section: a mess of apps, sticky notes and loose cables gets put in order around the business. */
export const System = () => (
  <section className="site-system" id="about" aria-labelledby="system-title">
    <div className="site-system__pin">
      <header className="site-system__head">
        <span className="site-system__label" data-sys="label">
          The full picture
        </span>
        <h2 className="site-system__title" id="system-title" aria-label={TITLE}>
          {TITLE.split(" ").map((word, i) => (
            <span key={i}>
              <span className="site-system__mask" aria-hidden="true">
                <span className="site-system__word" data-sys="word">
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </h2>
        <p className="site-system__copy" data-sys="copy">
          {COPY}
        </p>
      </header>

      <span className="site-system__hint" data-sys="hint" aria-hidden="true">
        go on, pull them around
      </span>

      <div
        className="site-system__board"
        role="img"
        aria-label="Raw ideas, VPS deployment and SEO questions turned into one fast, live software system on Linux."
        data-sys="board"
      >
        <svg className="site-system__wires" aria-hidden="true" data-sys="wires">
          <g className="site-system__wires-base">
            {APPS.map((app) => (
              <path key={app.icon} pathLength={1} data-sys="wire" />
            ))}
          </g>
          <g className="site-system__wires-live">
            {APPS.map((app) => (
              <path key={app.icon} pathLength={1} data-sys="live" />
            ))}
          </g>
        </svg>

        {/* Empty anchors marking where each app ends up; the wires and the motion aim at these. */}
        {APPS.map((app) => (
          <span
            className="site-system__spot"
            style={spot(app.to)}
            key={`slot-${app.icon}`}
            data-sys="slot"
          />
        ))}

        {CABLES.map((c, i) => (
          <span className="site-system__spot" style={spot(c.at)} key={`cable-${i}`}>
            <svg
              className="site-system__cable"
              viewBox="0 0 160 60"
              data-sys="cable"
              data-r={c.r}
              style={{ transform: `rotate(${c.r}deg)` }}
            >
              <path className="site-system__cable-out" d="M24 30C48 4 72 56 96 30S124 8 136 30" />
              <path
                className="site-system__cable-in"
                d="M24 30C48 4 72 56 96 30S124 8 136 30"
                stroke={c.tone}
              />
              <path className="site-system__prong" d="M0 26h4M0 34h4M156 26h4M156 34h4" />
              <rect x="4" y="22" width="20" height="16" rx="3" fill={c.tone} />
              <rect x="136" y="22" width="20" height="16" rx="3" fill={c.tone} />
            </svg>
          </span>
        ))}

        {NOTES.map((n) => (
          <span className="site-system__spot" style={spot(n.at)} key={n.text}>
            <span
              className="site-system__note"
              style={{ background: n.tone, transform: `rotate(${n.r}deg)` }}
              data-sys="note"
              data-r={n.r}
            >
              {n.text}
            </span>
          </span>
        ))}

        {APPS.map((app) => (
          <span className="site-system__spot" style={spot(app.from)} key={app.icon}>
            <span
              className="site-system__app"
              style={{ background: app.tone, transform: `rotate(${app.r}deg)` }}
              data-sys="app"
              data-r={app.r}
            >
              <svg viewBox="0 0 24 24" className="site-system__icon">
                {ICONS[app.icon]}
              </svg>
              {app.badge > 0 && (
                <span className="site-system__badge" data-sys="badge">
                  <span>{app.badge}</span>
                </span>
              )}
            </span>
          </span>
        ))}

        <span className="site-system__spot" style={spot(HUB)} data-sys="hub-slot">
          <span className="site-system__hub" data-sys="hub">
            <strong>Your idea</strong>
            <small>Live on your VPS</small>
          </span>
        </span>

        <span className="site-system__spot" style={spot(BRACE)}>
          <span className="site-system__brace" data-sys="brace">
            <Brace tracking />
          </span>
        </span>
      </div>
    </div>

    <SystemMotion />
  </section>
);
