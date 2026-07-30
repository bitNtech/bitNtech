import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Minimal scroll-driven process rail.

   A single hairline conduit sits on an exact 12px axis. Every node is
   centred on that axis, so numbers, titles and copy stay aligned on
   one optical grid at all breakpoints.
   ------------------------------------------------------------------ */

type Stage = { title: string; desc: string; track: string };

const TRACKS = [
  "Framing",
  "Research",
  "Architecture",
  "Interface",
  "Build",
  "Models",
  "Assurance",
  "Rollout",
  "Handover",
  "Telemetry",
];

const AXIS = 12; // px — single source of truth for the rail position

export function ProcessPipeline({ stages }: { stages: Stage[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(stages.length - 1);
      if (fillRef.current) fillRef.current.style.transform = "scaleY(1)";
      return;
    }

    let raf = 0;
    let cur = 0;
    const loop = () => {
      const r = wrap.getBoundingClientRect();
      const head = window.innerHeight * 0.58;
      const target = Math.max(0, Math.min(1, (head - r.top) / Math.max(1, r.height)));
      cur += (target - cur) * 0.12;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${cur.toFixed(4)})`;
      setActive(Math.min(stages.length - 1, Math.floor(cur * stages.length)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [stages.length]);

  return (
    <div ref={wrapRef} className="relative mt-12" style={{ paddingLeft: AXIS * 3 }}>
      {/* conduit */}
      <div
        className="absolute top-1 bottom-1 w-px bg-border"
        style={{ left: AXIS }}
        aria-hidden="true"
      />
      <div
        ref={fillRef}
        className="absolute top-1 bottom-1 w-px origin-top bg-signal"
        style={{ left: AXIS, transform: "scaleY(0)", willChange: "transform" }}
        aria-hidden="true"
      />

      <ol>
        {stages.map((s, i) => {
          const on = i <= active;
          return (
            <li key={s.title} className="relative py-5">
              {/* node — centred exactly on the rail */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[26px] h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500",
                  on
                    ? "scale-100 border-signal bg-signal"
                    : "scale-75 border-border bg-background",
                )}
                style={{ left: -AXIS * 2 }}
              />

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className={cn("label-mono transition-colors duration-500", on && "text-signal")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-mono text-[13px] uppercase tracking-[0.06em] transition-colors duration-500",
                    on ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {s.title}
                </span>
                <span className="label-mono !tracking-[0.14em] text-muted-foreground">{s.track}</span>
              </div>
              <p className="mt-1.5 max-w-[52ch] font-mono text-[11.5px] leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export { TRACKS };
