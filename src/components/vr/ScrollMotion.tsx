import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { observeVisibility } from "@/components/vr/useInView";

/* ============================================================
   Scroll motion system
   Smoothed scroll driver + one shared rAF ticker. Everything is
   idle-gated: the loop parks itself when the page is settled and
   per-element scenes only run while they are on screen.
   ============================================================ */

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Mounted once (SiteLayout). Publishes smoothed scroll state as CSS
 * custom properties on <html> so every layer animates from one clock:
 *   --sy    smoothed scroll offset (px)
 *   --svel  scroll velocity, clamped -1..1
 *   --sp    page progress 0..1
 *
 * The rAF loop stops as soon as the smoothed value has caught up with the
 * real scroll position, and restarts on the next scroll event.
 */
export function ScrollDriver() {
  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    let target = window.scrollY;
    let current = target;
    let vel = 0;
    let raf = 0;
    let prev = 0;

    const publish = () => {
      const max = root.scrollHeight - root.clientHeight;
      root.style.setProperty("--sy", `${current.toFixed(2)}`);
      root.style.setProperty("--svel", vel.toFixed(4));
      root.style.setProperty("--sp", (max > 0 ? target / max : 0).toFixed(4));
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - prev || 16);
      prev = now;
      const k = 1 - Math.pow(1 - 0.075, dt / 16.67);
      current += (target - current) * k;
      vel += (Math.max(-1, Math.min(1, (target - current) / 140)) - vel) * (k * 0.9);
      publish();

      // park the loop once everything has settled
      if (Math.abs(target - current) < 0.15 && Math.abs(vel) < 0.002) {
        current = target;
        vel = 0;
        publish();
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf) return;
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = window.scrollY;
      start();
    };

    publish();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

/* ---- shared rAF ticker: one clock for every scroll-linked element ---- */
type Sub = (dt: number) => void;
const subs = new Set<Sub>();
let tickerRaf = 0;
let last = 0;
function loop(t: number) {
  const dt = Math.min(64, t - last || 16);
  last = t;
  subs.forEach((fn) => fn(dt));
  tickerRaf = subs.size ? requestAnimationFrame(loop) : 0;
}
function subscribe(fn: Sub) {
  subs.add(fn);
  if (!tickerRaf) {
    last = performance.now();
    tickerRaf = requestAnimationFrame(loop);
  }
  return () => {
    subs.delete(fn);
    if (subs.size === 0 && tickerRaf) {
      cancelAnimationFrame(tickerRaf);
      tickerRaf = 0;
    }
  };
}

/** Frame-rate independent smoothing factor. */
const smoothing = (dt: number, ease = 0.1) => 1 - Math.pow(1 - ease, dt / 16.67);

/**
 * Smoothed 0→1 progress of an element travelling through the viewport,
 * applied straight to the DOM each frame (no React re-render). The ticker
 * subscription only exists while the element is on screen, so offscreen
 * sections do zero layout reads per frame.
 */
function useSmoothScene<T extends HTMLElement>(
  apply: (p: number, el: T) => void,
  ease = 0.09
) {
  const ref = useRef<T>(null);
  const applyRef = useRef(apply);
  applyRef.current = apply;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      applyRef.current(0.5, el);
      return;
    }
    const raw = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
    };
    let current = raw();
    applyRef.current(current, el);

    let unsubscribe: (() => void) | null = null;
    const stop = observeVisibility(el, (visible) => {
      if (visible && !unsubscribe) {
        unsubscribe = subscribe((dt) => {
          const target = raw();
          if (Math.abs(target - current) < 0.0004) return;
          current += (target - current) * smoothing(dt, ease);
          applyRef.current(current, el);
        });
      } else if (!visible && unsubscribe) {
        unsubscribe();
        unsubscribe = null;
      }
    });

    return () => {
      stop();
      unsubscribe?.();
    };
  }, [ease]);

  return ref;
}


/** Scroll-linked vertical parallax (and optional scale/rotate drift). */
export function Parallax({
  children,
  speed = 40,
  scale = 0,
  rotate = 0,
  className,
}: {
  children: React.ReactNode;
  /** px of travel across the full viewport pass */
  speed?: number;
  scale?: number;
  rotate?: number;
  className?: string;
}) {
  const ref = useSmoothScene<HTMLDivElement>((p, el) => {
    const c = p - 0.5;
    el.style.transform = `translate3d(0, ${(-c * speed).toFixed(2)}px, 0) scale(${(
      1 + c * scale
    ).toFixed(4)}) rotate(${(c * rotate).toFixed(3)}deg)`;
  });

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

type RevealVariant = "mask" | "rise" | "slide" | "scale" | "blur";

/**
 * Scroll-triggered entrance. `mask` wipes the content in behind a
 * clip-path curtain, the others translate/scale/blur into place.
 */
export function ScrollReveal({
  children,
  variant = "mask",
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "-6% 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag as React.ElementType;

  return (
    <Comp
      ref={ref as React.Ref<never>}
      className={cn("sm-reveal", `sm-${variant}`, shown && "is-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}

/** Word-by-word masked headline reveal. */
export function SplitText({
  text,
  className,
  delay = 0,
  step = 55,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "-5% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={cn("sm-split", shown && "is-in", className)}>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="sm-word">
          <span className="sm-word-in" style={{ transitionDelay: `${delay + i * step}ms` }}>
            {w}
          </span>
          {"\u00A0"}
        </span>
      ))}
    </span>
  );
}

/** Pointer-magnetic wrapper for buttons and links. */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={cn("sm-magnetic inline-flex", className)}
    >
      {children}
    </span>
  );
}

/** Scroll-progress driven horizontal drift, e.g. for rows of tags. */
export function ScrollDrift({
  children,
  amount = 60,
  className,
}: {
  children: React.ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useSmoothScene<HTMLDivElement>((p, el) => {
    el.style.transform = `translate3d(${((p - 0.5) * amount).toFixed(2)}px,0,0)`;
  });
  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

/** Thin scroll-linked line that draws itself as the section passes. */
export function ProgressRule({ className }: { className?: string }) {
  const barRef = useRef<HTMLDivElement>(null);
  const ref = useSmoothScene<HTMLDivElement>((p) => {
    const s = Math.max(0, Math.min(1, (p - 0.2) / 0.5));
    if (barRef.current) barRef.current.style.transform = `scaleX(${s.toFixed(4)})`;
  }, 0.12);
  return (
    <div ref={ref} className={cn("h-px w-full bg-border", className)}>
      <div
        ref={barRef}
        className="h-px w-full origin-left bg-signal"
        style={{ transform: "scaleX(0)", willChange: "transform" }}
      />
    </div>
  );
}
