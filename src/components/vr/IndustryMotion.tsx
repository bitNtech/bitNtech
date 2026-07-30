import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Per-industry motion scenes.

   Rules that keep them from "collapsing":
   - Anything that moves, moves as a whole <g> group (never a sub-part
     that would detach from its parent shape).
   - Line "drawing" is a short dash tracing on top of a solid base path,
     so the base geometry is always fully visible when paused.
   - Animations stay paused until the parent `.group` is hovered.
   ------------------------------------------------------------------ */

type SceneProps = { className?: string };

const S = ({ children, className }: SceneProps & { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 120 80"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    preserveAspectRatio="xMidYMid meet"
    className={cn("ind-scene h-full w-full overflow-visible", className)}
    aria-hidden="true"
  >
    {children}
  </svg>
);

/** solid base path + traced highlight copy */
const Trace = ({ d, delay = 0 }: { d: string; delay?: number }) => (
  <>
    <path d={d} opacity={0.45} />
    <path d={d} data-anim="ind-trace" style={{ animationDelay: `${delay}ms` }} />
  </>
);

const ECG = "M6 44h18l6-16 8 30 7-22 6 8h13l6-12 7 20 6-8h31";
const LINE = "M14 56l22-14 18 10 20-24 26 12";

const scenes: Record<string, (p: SceneProps) => JSX.Element> = {
  Healthcare: (p) => (
    <S {...p}>
      <Trace d={ECG} />
      <g data-anim="ind-pulse">
        <circle cx="60" cy="14" r="3" />
      </g>
    </S>
  ),

  Education: (p) => (
    <S {...p}>
      <g data-anim="ind-tilt">
        <path d="M14 34 60 16l46 18-46 18z" />
        <path d="M32 44v14c0 6 12 10 28 10s28-4 28-10V44" opacity={0.6} />
      </g>
      <g data-anim="ind-swing" style={{ transformOrigin: "100px 38px" }}>
        <path d="M100 38v16" />
        <circle cx="100" cy="57" r="2.6" fill="currentColor" stroke="none" />
      </g>
    </S>
  ),

  Manufacturing: (p) => (
    <S {...p}>
      <path d="M8 64h104" opacity={0.5} />
      <g data-anim="ind-belt">
        <rect x="18" y="50" width="14" height="12" rx="1" />
        <rect x="44" y="50" width="14" height="12" rx="1" />
      </g>
      <g data-anim="ind-spin" style={{ transformOrigin: "94px 28px" }}>
        <circle cx="94" cy="28" r="10" />
        <circle cx="94" cy="28" r="3.5" opacity={0.6} />
        <path d="M94 14v5M94 37v5M80 28h5M103 28h5M84 18l3.5 3.5M100.5 34.5 104 38M104 18l-3.5 3.5M87.5 34.5 84 38" />
      </g>
    </S>
  ),

  Agriculture: (p) => (
    <S {...p}>
      <path d="M8 66h104" opacity={0.5} />
      <g data-anim="ind-grow" style={{ transformOrigin: "30px 66px" }}>
        <path d="M30 66V40M30 46c-8 0-12-6-12-12 8 0 12 5 12 12ZM30 46c8 0 12-6 12-12-8 0-12 5-12 12Z" />
      </g>
      <g data-anim="ind-grow-2" style={{ transformOrigin: "64px 66px" }}>
        <path d="M64 66V38M64 44c-8 0-12-6-12-12 8 0 12 5 12 12Z" />
      </g>
      <g data-anim="ind-pulse" style={{ transformOrigin: "98px 22px" }}>
        <circle cx="98" cy="22" r="8" />
      </g>
    </S>
  ),

  Logistics: (p) => (
    <S {...p}>
      <path d="M4 66h112" opacity={0.5} />
      <path d="M4 26h44" strokeDasharray="6 8" data-anim="ind-stream" opacity={0.6} />
      <g data-anim="ind-drive">
        <path d="M18 60V42h30v18M48 48h14l10 10v2H48" />
        <circle cx="30" cy="62" r="4" />
        <circle cx="64" cy="62" r="4" />
      </g>
    </S>
  ),

  Retail: (p) => (
    <S {...p}>
      <g data-anim="ind-lift">
        <path d="M30 30h60l-6 36H36z" />
        <path d="M48 30a12 12 0 0 1 24 0" opacity={0.7} />
      </g>
      <g data-anim="ind-pulse" style={{ transformOrigin: "60px 50px" }}>
        <circle cx="60" cy="50" r="4" />
      </g>
    </S>
  ),

  Finance: (p) => (
    <S {...p}>
      <path d="M10 66h100" opacity={0.5} />
      <g data-anim="ind-bars">
        <path d="M26 66V52M50 66V46M74 66V38" opacity={0.55} />
      </g>
      <Trace d={LINE} />
      <g data-anim="ind-pulse" style={{ transformOrigin: "100px 40px" }}>
        <circle cx="100" cy="40" r="3.5" />
      </g>
    </S>
  ),

  Government: (p) => (
    <S {...p}>
      <path d="M18 64h84M22 32 60 16l38 16" />
      <path d="M32 36v26M50 36v26M70 36v26M88 36v26" opacity={0.6} />
      <g data-anim="ind-scan-v" style={{ transformOrigin: "60px 36px" }}>
        <path d="M20 40h80" opacity={0.9} />
      </g>
      <g data-anim="ind-pulse" style={{ transformOrigin: "60px 24px" }}>
        <circle cx="60" cy="24" r="2.6" />
      </g>
    </S>
  ),

  Construction: (p) => (
    <S {...p}>
      <path d="M12 68h96" opacity={0.5} />
      <path d="M22 68V18h52M22 30l22 11" />
      <g data-anim="ind-swing" style={{ transformOrigin: "22px 18px" }}>
        <path d="M74 18v10" />
        <rect x="66" y="28" width="16" height="12" rx="1" />
      </g>
    </S>
  ),

  "Smart Cities": (p) => (
    <S {...p}>
      <path d="M8 68h104" opacity={0.5} />
      <g data-anim="ind-rise">
        <rect x="20" y="36" width="16" height="32" />
      </g>
      <g data-anim="ind-rise-2">
        <rect x="44" y="24" width="16" height="44" />
      </g>
      <g data-anim="ind-rise-3">
        <rect x="68" y="44" width="16" height="24" />
      </g>
      <path d="M96 68V26" />
      <g data-anim="ind-pulse" style={{ transformOrigin: "96px 22px" }}>
        <circle cx="96" cy="22" r="4" />
      </g>
    </S>
  ),

  Automotive: (p) => (
    <S {...p}>
      <path d="M4 66h112" strokeDasharray="10 10" data-anim="ind-stream" opacity={0.55} />
      <g data-anim="ind-drive">
        <path d="M20 56h10l8-14h26l12 14h18v6H20z" />
        <circle cx="40" cy="62" r="4" />
        <circle cx="84" cy="62" r="4" />
      </g>
    </S>
  ),

  Defense: (p) => (
    <S {...p}>
      <path d="M60 10 94 22v20c0 16-15 25-34 31-19-6-34-15-34-31V22z" />
      <g data-anim="ind-scan-v" style={{ transformOrigin: "60px 42px" }}>
        <path d="M32 42h56" opacity={0.9} />
      </g>
      <g data-anim="ind-pulse" style={{ transformOrigin: "60px 42px" }}>
        <circle cx="60" cy="42" r="9" opacity={0.7} />
      </g>
    </S>
  ),

  Energy: (p) => (
    <S {...p}>
      <g data-anim="ind-flash">
        <path d="M64 10 40 44h18l-6 26 30-36H62z" />
      </g>
      <path d="M10 70h100" strokeDasharray="4 8" data-anim="ind-stream" opacity={0.6} />
    </S>
  ),

  Telecommunications: (p) => (
    <S {...p}>
      <path d="M60 68V34M46 68h28" />
      <g data-anim="ind-pulse" style={{ transformOrigin: "60px 28px" }}>
        <circle cx="60" cy="28" r="3.5" />
      </g>
      <g data-anim="ind-wave" style={{ transformOrigin: "60px 28px" }}>
        <path d="M46 26a18 18 0 0 1 28 0" />
      </g>
      <g data-anim="ind-wave-2" style={{ transformOrigin: "60px 28px" }}>
        <path d="M34 20a34 34 0 0 1 52 0" />
      </g>
    </S>
  ),

  Startups: (p) => (
    <S {...p}>
      {/* launch pad */}
      <path d="M34 70h52" opacity={0.5} />
      <g data-anim="ind-lift">
        {/* rocket body */}
        <path d="M60 14c8 8 12 18 12 29v13H48V43c0-11 4-21 12-29Z" />
        {/* window */}
        <circle cx="60" cy="34" r="4.5" />
        {/* fins */}
        <path d="M48 46 38 58v8l10-8Z" />
        <path d="M72 46l10 12v8l-10-8Z" />
        {/* nozzle */}
        <path d="M54 56h12l3 6H51Z" />
        {/* exhaust flame */}
        <g data-anim="ind-pulse" style={{ transformOrigin: "60px 66px" }}>
          <path d="M55 63c2 6 3 9 5 12 2-3 3-6 5-12" opacity={0.85} />
        </g>
      </g>
    </S>
  ),

  "Research Organizations": (p) => (
    <S {...p}>
      <g data-anim="ind-probe">
        <circle cx="50" cy="36" r="19" />
        <path d="M64 50l24 22" />
      </g>
      <g data-anim="ind-pulse" style={{ transformOrigin: "50px 36px" }}>
        <circle cx="50" cy="36" r="7" opacity={0.7} />
      </g>
    </S>
  ),
};

const Fallback = (p: SceneProps) => (
  <S {...p}>
    <g data-anim="ind-spin" style={{ transformOrigin: "60px 40px" }}>
      <circle cx="60" cy="40" r="18" strokeDasharray="14 10" />
    </g>
    <g data-anim="ind-pulse" style={{ transformOrigin: "60px 40px" }}>
      <circle cx="60" cy="40" r="6" />
    </g>
  </S>
);

export function IndustryScene({ name, className }: { name: string; className?: string }) {
  const Scene = scenes[name] ?? Fallback;
  return <Scene className={className} />;
}
