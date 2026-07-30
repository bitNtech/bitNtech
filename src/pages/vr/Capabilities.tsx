import { useState } from "react";
import { SiteLayout } from "@/components/vr/SiteLayout";
import { Seo } from "@/components/vr/Seo";
import { PageHead } from "@/components/vr/Primitives";
import { ScrollDrift, ScrollReveal } from "@/components/vr/ScrollMotion";
import { capabilityGlyphs } from "@/components/vr/Glyphs";
import { capabilities, industries, products } from "@/data/vrcreations";
import { IndustryScene } from "@/components/vr/IndustryMotion";
import { cn } from "@/lib/utils";

export default function Capabilities() {
  const [open, setOpen] = useState<string | null>("01");


  return (
    <SiteLayout>
      <Seo
        title="Capabilities — AI, Robotics & Automation | bitNtech"
        description="Twelve engineering practices across AI systems, robotics, automation, embedded hardware and software — and the sectors we deploy them into."
        path="/capabilities"
      />
      <PageHead
        index="02"
        kicker="What we build"
        title={
          <>
            Twelve practices, <em className="text-muted-foreground">one organization.</em>
          </>
        }
        lede="Select a practice to expand its scope — then see the sectors we deploy into."
      />

      <div className="mt-14 border-t border-border">
        {capabilities.map((c, i) => {
          const G = capabilityGlyphs[c.index];
          const isOpen = open === c.index;
          return (
            <ScrollReveal key={c.index} variant={i % 2 ? "rise" : "mask"} delay={(i % 3) * 70} className="border-b border-border">
              <button
                onClick={() => setOpen(isOpen ? null : c.index)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-5 py-5 text-left transition-colors hover:bg-secondary/50 md:gap-8 md:px-2"
              >
                <span className="label-mono w-6 shrink-0">{c.index}</span>
                <G size={34} className="shrink-0 opacity-70 transition-opacity group-hover:opacity-100" />
                <span className="display-serif flex-1 text-[clamp(1.25rem,3vw,2.1rem)] leading-none">
                  {c.title}
                </span>
                <span className="hidden max-w-[26ch] flex-1 font-mono text-[11px] text-muted-foreground lg:block">
                  {c.tagline}
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-signal transition-transform duration-300",
                    isOpen && "rotate-45"
                  )}
                >
                  +
                </span>
              </button>

              <div
                className={cn(
                  "grid transition-all duration-500 ease-out md:px-2",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 pb-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
                    <p className="font-mono text-[12px] leading-relaxed text-muted-foreground">
                      {c.body}
                    </p>
                    <ul className="grid grid-cols-1 gap-x-8 gap-y-1.5 sm:grid-cols-2 xl:grid-cols-3">
                      {c.items.map((it, k) => (
                        <li
                          key={it}
                          className="flex items-baseline gap-2 border-b border-border/60 pb-1.5 font-mono text-[11.5px]"
                          style={{
                            transitionDelay: `${k * 25}ms`,
                          }}
                        >
                          <span className="text-signal">→</span>
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* ---------- INDUSTRIES ---------- */}
      <section className="mt-24">
        <div className="flex items-baseline justify-between gap-6">
          <span className="label-mono">§ 02.b / Industries</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
            16 sectors
          </span>
        </div>
        <h2 className="display-serif mt-4 max-w-[20ch] text-[clamp(1.6rem,3.6vw,2.6rem)] leading-tight">
          Deployed where the work is{" "}
          <em className="text-muted-foreground">actually hard.</em>
        </h2>

        <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 md:grid-cols-4">
          {industries.map((ind, i) => (
            <ScrollReveal
              key={ind}
              variant={i % 3 === 0 ? "mask" : i % 3 === 1 ? "scale" : "rise"}
              delay={(i % 4) * 70}
              className="group relative overflow-hidden bg-card px-6 py-9 transition-colors hover:bg-secondary"
            >
              <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
              <div className="pointer-events-none mt-4 h-28 w-full text-signal opacity-40 transition-opacity duration-500 group-hover:opacity-100">
                <IndustryScene name={ind} />
              </div>
              <div className="mt-5 font-mono text-[12.5px] uppercase tracking-[0.08em]">{ind}</div>
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100" />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section className="mt-20">
        <p className="label-mono">// products we build</p>
        <ScrollDrift amount={30} className="mt-5 flex flex-wrap gap-1.5">
          {products.map((pr, i) => (
            <ScrollReveal
              key={pr}
              variant="scale"
              delay={(i % 6) * 45}
              className="border border-border bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors hover:border-signal hover:text-signal"
            >
              {pr}
            </ScrollReveal>
          ))}
        </ScrollDrift>
      </section>
    </SiteLayout>
  );
}
