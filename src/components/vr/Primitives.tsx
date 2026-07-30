import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "./ScrollMotion";
import { cn } from "@/lib/utils";

/* ---------- small primitives for the dossier layout ---------- */

export function Rule({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-border", className)} />;
}

export function MetaBar({ items }: { items: [string, string][] }) {
  return (
    <div className="grid grid-cols-2 gap-y-2 border-y border-border py-2 md:grid-cols-4">
      {items.map(([k, v]) => (
        <div key={k} className="label-mono px-1 md:px-4">
          {k} <span className="text-foreground">— {v}</span>
        </div>
      ))}
    </div>
  );
}

export function SectionHeader({
  number,
  kicker,
  title,
}: {
  number: string;
  kicker: string;
  title: React.ReactNode;
}) {
  return (
    <div className="mb-10 md:mb-16">
      <div className="flex items-baseline gap-4">
        <span className="label-mono">§ {number} /</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-signal">
          {kicker}
        </span>
      </div>
      <Rule className="my-4" />
      <h2 className="display-serif max-w-4xl text-[clamp(2rem,5.2vw,4rem)] leading-[1.02]">
        {title}
      </h2>
    </div>
  );
}

/** Scroll-triggered reveal — masked wipe + rise (see ScrollMotion). */
export function Reveal({
  children,
  delay = 0,
  className,
  variant = "mask",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: "mask" | "rise" | "slide" | "scale" | "blur";
}) {
  return (
    <ScrollReveal variant={variant} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}

/** Live-looking readout used in the hero telemetry strip. */
export function Telemetry({ label, unit, min, max }: { label: string; unit: string; min: number; max: number }) {
  const [v, setV] = useState((min + max) / 2);
  useEffect(() => {
    const id = setInterval(
      () => setV(min + Math.random() * (max - min)),
      1400 + Math.random() * 900
    );
    return () => clearInterval(id);
  }, [min, max]);
  return (
    <div className="flex items-center justify-between gap-3 border border-border bg-card/70 px-3 py-2">
      <span className="label-mono">{label}</span>
      <span className="font-mono text-[12px] tabular-nums text-foreground">
        {v.toFixed(1)}
        <span className="text-muted-foreground"> {unit}</span>
      </span>
    </div>
  );
}

/** Page-level heading block used on every sub-page. */
export function PageHead({
  index,
  kicker,
  title,
  lede,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  lede?: string;
}) {
  return (
    <header className="pt-14 md:pt-20">
      <Reveal>
        <div className="flex items-baseline gap-4">
          <span className="label-mono">§ {index} /</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-signal">
            {kicker}
          </span>
        </div>
        <Rule className="my-4" />
        <h1 className="display-serif max-w-[16ch] text-[clamp(2.2rem,6.4vw,4.6rem)] leading-[0.98]">
          {title}
        </h1>
      </Reveal>
      {lede && (
        <Reveal delay={120}>
          <p className="mt-6 max-w-[52ch] font-mono text-[12.5px] leading-relaxed text-muted-foreground">
            {lede}
          </p>
        </Reveal>
      )}
    </header>
  );
}

/** Counts up to a target once it scrolls into view. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / 900, 1);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {v}
      {suffix}
    </span>
  );
}
