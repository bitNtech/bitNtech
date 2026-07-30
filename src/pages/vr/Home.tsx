import { Link } from "react-router-dom";
import { TelemetryStrip } from "@/components/vr/HeroVideo";
import { SiteLayout } from "@/components/vr/SiteLayout";
import { Seo } from "@/components/vr/Seo";
import { Counter, Reveal } from "@/components/vr/Primitives";
import {
  Magnetic,
  Parallax,
  ProgressRule,
  ScrollReveal,
  SplitText,
} from "@/components/vr/ScrollMotion";
import { SchematicField, capabilityGlyphs } from "@/components/vr/Glyphs";
import { capabilities } from "@/data/vrcreations";

const pillars = capabilities.slice(0, 6);

export default function Home() {
  return (
    <SiteLayout>
      <Seo
        title="bitNtech — Intelligent Software, AI & Robotics"
        description="bitNtech engineers intelligent software, AI systems, robotics, automation and embedded hardware — from concept to deployed product."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "bitNtech",
          url: "/",
        }}
      />
      {/* ---------- HERO ---------- */}
      <section className="relative pt-14 md:pt-24">

        <ScrollReveal variant="slide">
          <span className="label-mono">Intelligent systems · est. engineering</span>
        </ScrollReveal>
        <Parallax speed={26}>
          <h1 className="display-serif mt-5 max-w-[15ch] text-[clamp(2.8rem,8.4vw,6.4rem)] leading-[0.92]">
            <SplitText text="We engineer" />
            <em className="text-muted-foreground">
              <SplitText text="intelligent" delay={120} />
            </em>
            <SplitText text="systems." delay={260} />
          </h1>
        </Parallax>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-[46ch] font-mono text-[12.5px] leading-relaxed text-muted-foreground">
              Software, AI, robotics, automation and embedded hardware — designed, built and
              deployed under one roof.
            </p>
            <div className="flex gap-2">
              <Magnetic>
                <Link
                  to="/start-a-build"

                  className="border border-foreground bg-foreground px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75"
                >
                  Start a Build
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  to="/capabilities"
                  className="border border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-signal hover:text-signal"
                >
                  Capabilities
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-12">
          <TelemetryStrip />
        </Reveal>
      </section>


      {/* ---------- FIGURES ---------- */}
      <section className="mt-20 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {[
          [16, "Industries served"],
          [12, "Engineering practices"],
          [10, "Step delivery process"],
          [1, "Roof for HW + SW"],
        ].map(([n, l], i) => (
          <ScrollReveal
            key={l as string}
            variant="scale"
            delay={i * 90}
            className="sm-velocity bg-card px-6 py-9"
          >
            <div className="display-serif text-5xl">
              <Counter to={n as number} />
            </div>
            <div className="label-mono mt-2">{l as string}</div>
          </ScrollReveal>
        ))}
      </section>

      {/* ---------- VISION / MISSION ---------- */}
      <section className="relative mt-24 overflow-hidden border border-border bg-card p-8 md:p-14">
        <SchematicField />
        <div className="relative grid gap-10 md:grid-cols-2">
          {[
            {
              tag: "Vision",
              head: "A global leader in intelligent technology.",
              body: "Innovation that empowers businesses and improves everyday life.",
            },
            {
              tag: "Mission",
              head: "Cutting-edge products, reliably delivered.",
              body: "AI, robotics, embedded systems and cloud, combined into solutions that scale.",
            },
          ].map((c, i) => (
            <ScrollReveal key={c.tag} variant={i === 0 ? "slide" : "blur"} delay={i * 140}>
              <span className="label-mono">{c.tag}</span>
              <ProgressRule className="my-4" />
              <h2 className="display-serif text-[clamp(1.5rem,3vw,2.3rem)] leading-tight">
                <SplitText text={c.head} step={40} />
              </h2>
              <p className="mt-4 font-mono text-[12px] leading-relaxed text-muted-foreground">
                {c.body}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ---------- PILLARS ---------- */}
      <section className="mt-24">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="display-serif text-[clamp(1.6rem,3.6vw,2.6rem)]">
            <SplitText text="What we build" />
          </h2>
          <Link to="/capabilities" className="label-mono transition-colors hover:text-signal">
            All 12 practices →
          </Link>
        </div>
        <ProgressRule className="mt-5" />
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((c, i) => {
            const G = capabilityGlyphs[c.index];
            return (
              <ScrollReveal
                key={c.index}
                variant={i % 2 === 0 ? "mask" : "rise"}
                delay={(i % 3) * 90}
                className="group relative overflow-hidden bg-card p-7 transition-colors hover:bg-secondary/60"
              >
                <div className="flex items-start justify-between">
                  <G size={48} />
                  <span className="label-mono">{c.index}</span>
                </div>
                <h3 className="display-serif mt-8 text-[1.35rem] leading-tight">{c.title}</h3>
                <p className="mt-2 font-mono text-[11.5px] text-muted-foreground">{c.tagline}</p>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100" />
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mt-24">
        <Parallax speed={30} scale={0.02}>
          <Reveal className="flex flex-wrap items-center justify-between gap-6 border border-border bg-card px-8 py-12">
            <h2 className="display-serif max-w-[18ch] text-[clamp(1.6rem,4vw,2.8rem)] leading-tight">
              <SplitText text="Bring us the hard problem." />
            </h2>
            <Magnetic>
              <Link
                to="/start-a-build"
                className="border border-foreground bg-foreground px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75"
              >
                Start a Project →
              </Link>
            </Magnetic>
          </Reveal>
        </Parallax>
      </section>
    </SiteLayout>
  );
}
