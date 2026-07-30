/**
 * Site-wide ambient background — a restrained engineering substrate.
 *
 * Reads as a printed circuit board / hardware schematic: a fine blueprint
 * grid, orthogonal copper traces with vias and pads, two silicon package
 * outlines, and slow signal pulses that travel the traces. Motion is
 * deliberately quiet and professional: CSS-driven pulses plus a very small
 * scroll-linked parallax on two depth layers. No spinning, no mascots.
 */

import { useEffect, useRef } from "react";

/** Orthogonal copper traces (Manhattan routing, 45° chamfers). */
const TRACES: string[] = [
  "M -40 150 H 190 L 250 210 H 470 L 510 170 H 760",
  "M -40 470 H 240 L 300 410 H 560 L 610 460 H 900 L 950 410 H 1480",
  "M 1480 220 H 1180 L 1120 280 H 880 L 830 230 H 660",
  "M 120 940 V 760 L 180 700 H 430 L 480 650 V 520",
  "M 1330 940 V 700 L 1270 640 H 1020 L 970 590 V 470",
  "M 640 -40 V 90 L 700 150 V 300",
];

/** Vias / solder pads sitting on the routing. */
const PADS: Array<[number, number]> = [
  [250, 210],
  [510, 170],
  [300, 410],
  [610, 460],
  [950, 410],
  [1120, 280],
  [830, 230],
  [480, 520],
  [970, 470],
  [700, 150],
];

/** Silicon packages: body + lead frames. */
const CHIPS = [
  { x: 760, y: 110, w: 180, h: 130, pins: 7 },
  { x: 210, y: 600, w: 150, h: 110, pins: 6 },
];

function Chip({ x, y, w, h, pins }: { x: number; y: number; w: number; h: number; pins: number }) {
  const step = w / (pins + 1);
  const vstep = h / (pins + 1);
  return (
    <g stroke="hsl(var(--signal))" strokeOpacity="0.16" fill="none" strokeWidth="1">
      <rect x={x} y={y} width={w} height={h} rx="3" />
      <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} rx="2" strokeOpacity="0.1" />
      <circle cx={x + 22} cy={y + 22} r="4" strokeOpacity="0.2" />
      {Array.from({ length: pins }).map((_, i) => (
        <g key={`h${i}`}>
          <line x1={x + step * (i + 1)} y1={y} x2={x + step * (i + 1)} y2={y - 12} />
          <line x1={x + step * (i + 1)} y1={y + h} x2={x + step * (i + 1)} y2={y + h + 12} />
        </g>
      ))}
      {Array.from({ length: pins - 1 }).map((_, i) => (
        <g key={`v${i}`}>
          <line x1={x} y1={y + vstep * (i + 1)} x2={x - 12} y2={y + vstep * (i + 1)} />
          <line x1={x + w} y1={y + vstep * (i + 1)} x2={x + w + 12} y2={y + vstep * (i + 1)} />
        </g>
      ))}
    </g>
  );
}

export function AmbientField() {
  const rootRef = useRef<HTMLDivElement>(null);

  /* Depth parallax: two layers drift a few pixels with scroll. Idle-gated. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));

    let raf = 0;
    let smooth = window.scrollY;
    let target = smooth;

    const render = () => {
      for (const l of layers) {
        const d = Number(l.dataset.depth || 0);
        l.style.transform = `translate3d(0, ${(-smooth * d).toFixed(2)}px, 0)`;
      }
    };

    const tick = () => {
      smooth += (target - smooth) * 0.1;
      render();
      if (Math.abs(target - smooth) < 0.3) {
        smooth = target;
        render();
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = document.documentElement.scrollTop;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* blueprint substrate */}
      <div className="absolute inset-0 dossier-dots opacity-[0.18]" />
      <div className="absolute inset-0 dossier-grid opacity-[0.06]" />

      {/* board layer */}
      <div data-depth="0.012" className="absolute inset-0" style={{ willChange: "transform" }}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {/* copper routing */}
          <g fill="none" stroke="hsl(var(--signal))" strokeOpacity="0.13" strokeWidth="1.1" strokeLinejoin="round">
            {TRACES.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>

          {/* signal pulses along the traces */}
          <g fill="none" stroke="hsl(var(--signal))" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round">
            {TRACES.map((d, i) => (
              <path
                key={`p${i}`}
                d={d}
                className="pcb-pulse" pathLength={100}
                style={{ animationDelay: `${i * 1.9}s`, animationDuration: `${11 + i * 1.4}s` }}
              />
            ))}
          </g>

          {/* vias */}
          <g stroke="hsl(var(--signal))" strokeOpacity="0.2" fill="hsl(var(--background))">
            {PADS.map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="5" strokeWidth="1.1" />
                <circle cx={cx} cy={cy} r="1.8" fill="hsl(var(--signal))" fillOpacity="0.35" stroke="none" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* component layer — slightly more parallax for depth */}
      <div data-depth="0.028" className="absolute inset-0" style={{ willChange: "transform" }}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {CHIPS.map((c, i) => (
            <Chip key={i} {...c} />
          ))}

          {/* corner fiducials / registration marks */}
          <g stroke="hsl(var(--signal))" strokeOpacity="0.16" strokeWidth="1" fill="none">
            <path d="M60 60 h34 M60 60 v34" />
            <path d="M1380 60 h-34 M1380 60 v34" />
            <path d="M60 840 h34 M60 840 v-34" />
            <path d="M1380 840 h-34 M1380 840 v-34" />
          </g>
        </svg>
      </div>

      {/* depth falloff so content stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background/60" />
    </div>
  );
}
