import { cn } from "@/lib/utils";
import { useInView } from "@/components/vr/useInView";

/**
 * Custom animated SVG glyph system — replaces plain icon fonts.
 * Every glyph is stroke-based, inherits currentColor and animates on hover
 * of a parent marked `group`. Animations are paused while the glyph is
 * outside the viewport so offscreen cards cost nothing.
 */

type GlyphProps = { className?: string; size?: number };

const base = (className?: string) =>
  cn("text-signal", className);

function Frame({ children, className, size = 56 }: GlyphProps & { children: React.ReactNode }) {
  const { ref, inView } = useInView<SVGSVGElement>();

  return (
    <svg
      ref={ref}
      data-inview={inView ? "true" : "false"}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      className={cn("vr-glyph", base(className))}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}


/** 01 — Artificial Intelligence: a neural lattice that pulses. */
export const GlyphNeural = (p: GlyphProps) => (
  <Frame {...p}>
    <g className="glyph-draw" opacity={0.9}>
      <path d="M10 18h14M10 32h14M10 46h14M40 25h14M40 39h14" />
      <path d="M24 18 40 25M24 32 40 25M24 32 40 39M24 46 40 39" />
    </g>
    <g className="text-signal">
      <circle cx="24" cy="18" r="2.5" className="glyph-blink" />
      <circle cx="24" cy="32" r="2.5" className="glyph-blink" style={{ animationDelay: ".4s" }} />
      <circle cx="24" cy="46" r="2.5" className="glyph-blink" style={{ animationDelay: ".8s" }} />
      <circle cx="40" cy="25" r="2.5" className="glyph-blink" style={{ animationDelay: "1.1s" }} />
      <circle cx="40" cy="39" r="2.5" className="glyph-blink" style={{ animationDelay: "1.4s" }} />
    </g>
  </Frame>
);

/** 02 — AI Agents: orbiting satellites around a core. */
export const GlyphAgent = (p: GlyphProps) => (
  <Frame {...p}>
    <circle cx="32" cy="32" r="7" />
    <g className="glyph-spin" style={{ transformOrigin: "32px 32px" }}>
      <ellipse cx="32" cy="32" rx="22" ry="10" opacity={0.55} />
      <circle cx="54" cy="32" r="2.5" fill="currentColor" />
    </g>
    <g className="glyph-spin-rev" style={{ transformOrigin: "32px 32px" }}>
      <ellipse cx="32" cy="32" rx="10" ry="22" opacity={0.55} />
      <circle cx="32" cy="10" r="2.5" fill="currentColor" />
    </g>
  </Frame>
);

/** 03 — Software: nested stack frames. */
export const GlyphStack = (p: GlyphProps) => (
  <Frame {...p}>
    <g className="glyph-lift">
      <path d="M32 8 56 20 32 32 8 20Z" />
      <path d="M8 32 32 44 56 32" opacity={0.7} />
      <path d="M8 44 32 56 56 44" opacity={0.4} />
    </g>
  </Frame>
);

/** 04 — Web & Mobile: viewport + device. */
export const GlyphSurface = (p: GlyphProps) => (
  <Frame {...p}>
    <rect x="6" y="12" width="38" height="28" />
    <path d="M6 20h38" opacity={0.6} />
    <rect x="40" y="30" width="18" height="26" />
    <path d="M40 38h18" opacity={0.6} />
    <rect x="10" y="24" width="10" height="2" className="glyph-slide" fill="currentColor" stroke="none" />
  </Frame>
);

/** 05 — Automation: interlocking gears. */
export const GlyphGear = (p: GlyphProps) => (
  <Frame {...p}>
    <g className="glyph-spin" style={{ transformOrigin: "24px 26px" }}>
      <circle cx="24" cy="26" r="12" />
      <circle cx="24" cy="26" r="4" />
      <path d="M24 10v6M24 36v6M8 26h6M34 26h6M13 15l4 4M31 33l4 4M35 15l-4 4M17 33l-4 4" />
    </g>
    <g className="glyph-spin-rev" style={{ transformOrigin: "44px 44px" }}>
      <circle cx="44" cy="44" r="8" />
      <circle cx="44" cy="44" r="2.5" />
      <path d="M44 34v4M44 50v4M34 44h4M50 44h4" />
    </g>
  </Frame>
);

/** 06 — Robotics: articulated arm. */
export const GlyphArm = (p: GlyphProps) => (
  <Frame {...p}>
    <path d="M8 56h20" />
    <rect x="12" y="46" width="12" height="10" />
    <g className="glyph-swing" style={{ transformOrigin: "18px 46px" }}>
      <path d="M18 46 30 24" />
      <circle cx="30" cy="24" r="3" />
      <path d="M30 24 48 18" />
      <path d="M48 12v12M44 14l4 4 4-4" />
    </g>
  </Frame>
);

/** 07 — Embedded & IoT: chip with radiating pins. */
export const GlyphChip = (p: GlyphProps) => (
  <Frame {...p}>
    <rect x="20" y="20" width="24" height="24" />
    <rect x="28" y="28" width="8" height="8" className="glyph-blink" fill="currentColor" stroke="none" />
    <g className="glyph-draw" opacity={0.8}>
      <path d="M26 20V8M32 20V8M38 20V8M26 44v12M32 44v12M38 44v12M20 26H8M20 32H8M20 38H8M44 26h12M44 32h12M44 38h12" />
    </g>
  </Frame>
);

/** 08 — Electronics: PCB traces. */
export const GlyphBoard = (p: GlyphProps) => (
  <Frame {...p}>
    <rect x="8" y="8" width="48" height="48" />
    <path className="glyph-trace" d="M8 20h14l8 8h10l8-8h8M8 44h18l8-8h14l8 8" />
    <circle cx="22" cy="20" r="2" fill="currentColor" />
    <circle cx="42" cy="44" r="2" fill="currentColor" />
  </Frame>
);

/** 09 — Cloud & DevOps: cycle over a plane. */
export const GlyphCycle = (p: GlyphProps) => (
  <Frame {...p}>
    <path d="M16 40a10 10 0 0 1 2-19 14 14 0 0 1 26-3 9 9 0 0 1 4 22Z" opacity={0.7} />
    <g className="glyph-spin" style={{ transformOrigin: "32px 46px" }}>
      <path d="M22 46a10 10 0 1 0 10-10" />
      <path d="M32 30v6l-5-3Z" fill="currentColor" />
    </g>
  </Frame>
);

/** 10 — Data: rising bars with a scan. */
export const GlyphData = (p: GlyphProps) => (
  <Frame {...p}>
    <path d="M8 54h48" />
    <rect x="12" y="34" width="8" height="20" className="glyph-bar" />
    <rect x="26" y="22" width="8" height="32" className="glyph-bar" style={{ animationDelay: ".2s" }} />
    <rect x="40" y="12" width="8" height="42" className="glyph-bar" style={{ animationDelay: ".4s" }} />
  </Frame>
);

/** 11 — Cybersecurity: shield with a sweep. */
export const GlyphShield = (p: GlyphProps) => (
  <Frame {...p}>
    <path d="M32 6 54 14v18c0 14-10 22-22 26C20 54 10 46 10 32V14Z" />
    <path className="glyph-trace" d="M22 32l7 7 13-14" />
  </Frame>
);

/** 12 — Research: compass / iteration. */
export const GlyphResearch = (p: GlyphProps) => (
  <Frame {...p}>
    <circle cx="32" cy="32" r="22" opacity={0.6} />
    <circle cx="32" cy="32" r="14" className="glyph-breathe" />
    <g className="glyph-spin" style={{ transformOrigin: "32px 32px" }}>
      <path d="M32 32 44 20" />
      <circle cx="44" cy="20" r="2.5" fill="currentColor" />
    </g>
    <circle cx="32" cy="32" r="2" fill="currentColor" />
  </Frame>
);

export const capabilityGlyphs: Record<string, (p: GlyphProps) => JSX.Element> = {
  "01": GlyphNeural,
  "02": GlyphAgent,
  "03": GlyphStack,
  "04": GlyphSurface,
  "05": GlyphGear,
  "06": GlyphArm,
  "07": GlyphChip,
  "08": GlyphBoard,
  "09": GlyphCycle,
  "10": GlyphData,
  "11": GlyphShield,
  "12": GlyphResearch,
};

/**
 * Mark — a minimal monogram: two square brackets (the "bit" boundary)
 * bridged by a single diagonal N stroke. Drawn on one 2px grid.
 */
export function Mark({ size = 30, className }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={cn("text-foreground", className)}
      aria-hidden="true"
    >
      {/* left bracket */}
      <path
        d="M14 8H8v24h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      {/* right bracket */}
      <path
        d="M26 8h6v24h-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      {/* N bridge */}
      <path
        d="M18 28V12l4 16V12"
        className="text-signal"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
    </svg>
  );
}



/** Decorative full-bleed background schematic. */
export function SchematicField({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 h-full w-full text-signal/25", className)}
      viewBox="0 0 1200 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        <path className="glyph-trace" d="M0 120h300l60 60h340l60-60h440" />
        <path className="glyph-trace" style={{ animationDelay: "1.2s" }} d="M0 480h240l80-80h380l80 80h420" />
        <path className="glyph-trace" style={{ animationDelay: "2.1s" }} d="M600 0v140M600 460v140" />
      </g>
      <g fill="currentColor">
        <circle cx="300" cy="120" r="3" className="glyph-blink" />
        <circle cx="900" cy="480" r="3" className="glyph-blink" style={{ animationDelay: ".7s" }} />
        <circle cx="600" cy="300" r="4" className="glyph-blink" style={{ animationDelay: "1.4s" }} />
      </g>
      <circle cx="600" cy="300" r="90" stroke="currentColor" fill="none" className="glyph-breathe" />
      <circle cx="600" cy="300" r="150" stroke="currentColor" fill="none" opacity={0.4} className="glyph-breathe" style={{ animationDelay: "1s" }} />
    </svg>
  );
}
