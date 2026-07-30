import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/vr/SiteLayout";

import { Seo } from "@/components/vr/Seo";
import { PageHead, Reveal } from "@/components/vr/Primitives";
import { Magnetic, Parallax, ScrollReveal } from "@/components/vr/ScrollMotion";
import { SchematicField } from "@/components/vr/Glyphs";

const channels: [string, string, string][] = [
  ["Projects", "hello@bitntech.tech", "mailto:hello@bitntech.tech"],
  ["Partnerships", "partners@bitntech.tech", "mailto:partners@bitntech.tech"],
  ["Careers", "careers@bitntech.tech", "mailto:careers@bitntech.tech"],
];

export default function Contact() {

  return (
    <SiteLayout>
      <Seo
        title="Contact bitNtech — Start an Engineering Project"
        description="Talk to bitNtech about intelligent software, AI systems, robotics, automation or embedded hardware projects."
        path="/contact"
      />
      <PageHead
        index="06"
        kicker="Engage"
        title={
          <>
            Bring us the <em className="text-muted-foreground">hard problem.</em>
          </>
        }
        lede="Tell us what you're building. We reply with an architecture, a plan and a timeline."
      />

      <Parallax speed={28} className="relative mt-14 overflow-hidden border border-border bg-card">
        <SchematicField className="opacity-60" />
        <div className="relative grid gap-px bg-border md:grid-cols-3">
          {channels.map(([label, value, href], i) => (
            <ScrollReveal key={label} variant="mask" delay={i * 110} className="group bg-card p-8">
              <span className="label-mono">{label}</span>
              <a
                href={href}
                className="mt-5 block font-mono text-[13px] tracking-[0.02em] transition-colors group-hover:text-signal"
              >
                {value}
              </a>
              <span className="mt-4 block h-px w-8 origin-left bg-signal transition-transform duration-500 group-hover:scale-x-[5]" />
            </ScrollReveal>
          ))}
        </div>
      </Parallax>

      <Reveal delay={140} className="mt-6 flex flex-wrap gap-2">
        <Magnetic>
          <Link
            to="/start-a-build"
            className="border border-foreground bg-foreground px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75"
          >
            Start a Build →
          </Link>
        </Magnetic>

        <a
          href="/capabilities"
          className="border border-border px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-signal hover:text-signal"
        >
          Review Capabilities
        </a>
      </Reveal>
    </SiteLayout>
  );
}
