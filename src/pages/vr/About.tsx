import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/vr/SiteLayout";
import { Seo } from "@/components/vr/Seo";
import { PageHead, Reveal, Rule } from "@/components/vr/Primitives";
import { Magnetic, ScrollReveal } from "@/components/vr/ScrollMotion";

const team = [
  {
    name: "Leadership",
    role: "Founding Engineers",
    bio: "A tight-knit team of systems engineers, AI researchers and hardware architects who have built and shipped products from Chennai to global deployments.",
  },
  {
    name: "Software Team",
    role: "Cloud, Web, Mobile",
    bio: "Full-stack engineers shipping scalable SaaS, enterprise platforms and mobile products with security and performance as first-class concerns.",
  },
  {
    name: "AI & Robotics Lab",
    role: "Intelligent Systems",
    bio: "Researchers and roboticists training models, building agents, and integrating computer vision into field-ready hardware.",
  },
  {
    name: "Hardware Cell",
    role: "Embedded & Electronics",
    bio: "PCB designers, firmware developers and embedded specialists turning schematics into production-ready devices.",
  },
];

const milestones = [
  ["Products Shipped", "25+", "End-to-end platforms, devices and AI systems delivered."],
  ["Industries Served", "12", "Healthcare, education, manufacturing, agriculture, logistics, retail, finance and more."],
  ["Countries Reached", "4", "Deployments across India, the Middle East, Southeast Asia and Europe."],
  ["R&D Projects", "10", "Active internal programmes in robotics, edge AI and autonomous systems."],
];

const socials: [string, string, string][] = [
  ["LinkedIn", "bitNtech", "https://linkedin.com/company/bitntech"],
  ["X / Twitter", "@bitntech", "https://x.com/bitntech"],
  ["Instagram", "@bitntech", "https://instagram.com/bitntech"],
  ["YouTube", "bitNtech Labs", "https://youtube.com/@bitntech"],
  ["GitHub", "bitntech", "https://github.com/bitntech"],
];

const contacts = [
  ["General Enquiries", "hello@bitntech.tech", "mailto:hello@bitntech.tech"],
  ["Partnerships", "partners@bitntech.tech", "mailto:partners@bitntech.tech"],
  ["Careers", "careers@bitntech.tech", "mailto:careers@bitntech.tech"],
];

export default function About() {
  return (
    <SiteLayout>
      <Seo
        title="About bitNtech — Team, Work & Contact"
        description="Meet the bitNtech team. We are a Chennai-based engineering company building intelligent software, AI, robotics, automation and embedded hardware products."
        path="/about"
      />
      <PageHead
        index="02"
        kicker="About"
        title={
          <>
            The team behind <em className="text-muted-foreground">intelligent systems.</em>
          </>
        }
        lede="bitNtech is a technology-driven engineering company based in Chennai, India. We design, build and deploy software, AI, robotics, automation and embedded hardware — from first sketch to field deployment."
      />

      <section className="mt-14">
        <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">Team</h2>
        <Rule className="mt-5" />
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {team.map((m, i) => (
            <ScrollReveal key={m.name} variant="mask" delay={i * 80} className="bg-card p-8">
              <span className="label-mono text-signal">{m.name}</span>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{m.role}</p>
              <p className="mt-4 max-w-[44ch] font-mono text-[12px] leading-relaxed text-muted-foreground">{m.bio}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">What we have done</h2>
        <Rule className="mt-5" />
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {milestones.map(([label, value, note], i) => (
            <ScrollReveal key={label} variant="rise" delay={i * 80} className="border border-border p-6">
              <span className="display-serif text-[clamp(2rem,5vw,3.4rem)] leading-none text-signal">{value}</span>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em]">{label}</p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted-foreground">{note}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">Connect with us</h2>
        <Rule className="mt-5" />
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          <div className="bg-card p-8">
            <span className="label-mono text-signal">Email</span>
            <ul className="mt-4 grid gap-4">
              {contacts.map(([label, value, href]) => (
                <li key={label} className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
                  <a
                    href={href}
                    className="font-mono text-[12px] transition-colors hover:text-signal"
                  >
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card p-8">
            <span className="label-mono text-signal">Social</span>
            <ul className="mt-4 grid gap-4">
              {socials.map(([label, value, href]) => (
                <li key={label} className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[12px] transition-colors hover:text-signal"
                  >
                    {value} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Reveal delay={120} className="mt-12 flex flex-wrap gap-2">
        <Magnetic>
          <Link
            to="/start-a-build"
            className="border border-foreground bg-foreground px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75"
          >
            Start a Build →
          </Link>
        </Magnetic>
        <Link
          to="/contact"
          className="border border-border px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-signal hover:text-signal"
        >
          Talk to us
        </Link>
      </Reveal>
    </SiteLayout>
  );
}
