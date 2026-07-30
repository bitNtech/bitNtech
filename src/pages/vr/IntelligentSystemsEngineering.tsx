import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/vr/SiteLayout";
import { Seo } from "@/components/vr/Seo";
import { PageHead, Rule } from "@/components/vr/Primitives";
import { Magnetic, ScrollReveal } from "@/components/vr/ScrollMotion";

const PATH = "/resources/what-is-intelligent-systems-engineering";
const URL = `https://defect-deft-desk.lovable.app${PATH}`;

const pillars = [
  {
    title: "Perception",
    body: "Sensors, computer vision and signal processing turn the physical world into structured data an intelligent system can reason over.",
  },
  {
    title: "Reasoning",
    body: "Models, planners and agents decide what should happen next — from a classifier on an edge device to an orchestrated multi-agent workflow.",
  },
  {
    title: "Actuation",
    body: "Motors, robotics, PLCs and automation pipelines turn a decision into a physical or digital action with predictable latency.",
  },
  {
    title: "Feedback",
    body: "Telemetry, monitoring and retraining loops keep the system accurate as conditions, hardware and data drift over time.",
  },
];

const layers = [
  ["Embedded hardware", "PCB design, firmware, power budgets and thermal limits define what intelligence can run in the field."],
  ["Edge compute", "On-device inference for latency, privacy and connectivity-constrained environments."],
  ["Cloud & data", "Ingestion, storage, training pipelines and APIs that make fleet-scale learning possible."],
  ["Control & safety", "Deterministic control loops, fail-safes and validation — the part academic prototypes usually skip."],
  ["Human interface", "Dashboards, operator tooling and alerts so people can supervise and override the system."],
];

const faq = [
  {
    q: "What is intelligent systems engineering?",
    a: "Intelligent systems engineering is the discipline of designing systems that sense, reason and act — combining AI/ML, robotics, embedded hardware and software engineering into one product rather than treating them as separate projects.",
  },
  {
    q: "How is it different from AI or machine learning?",
    a: "Machine learning produces a model. Intelligent systems engineering produces a deployed system: the model plus the sensors, hardware, control logic, safety envelope, interfaces and operational feedback loops around it.",
  },
  {
    q: "How is it different from the academic definition?",
    a: "Universities frame it as a research field spanning AI, informatics and complex systems. In industry it is a delivery discipline measured by uptime, latency, unit cost, safety certification and maintainability.",
  },
  {
    q: "Where is it used?",
    a: "Manufacturing inspection and automation, healthcare devices, agriculture robotics, logistics and warehousing, energy monitoring, smart infrastructure and autonomous mobility.",
  },
];

export default function IntelligentSystemsEngineering() {
  return (
    <SiteLayout>
      <Seo
        title="What Is Intelligent Systems Engineering? A Practical Guide"
        description="Intelligent systems engineering explained: how AI, robotics and embedded hardware combine into deployed systems that sense, reason and act — and how industry practice differs from academic theory."
        path={PATH}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: "What Is Intelligent Systems Engineering?",
              description:
                "A practical industry definition of intelligent systems engineering across AI, robotics and embedded hardware.",
              mainEntityOfPage: URL,
              author: { "@type": "Organization", name: "bitNtech" },
              publisher: { "@type": "Organization", name: "bitNtech" },
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://defect-deft-desk.lovable.app/" },
                { "@type": "ListItem", position: 2, name: "Resources", item: "https://defect-deft-desk.lovable.app/resources" },
                { "@type": "ListItem", position: 3, name: "What is Intelligent Systems Engineering?", item: URL },
              ],
            },
          ],
        }}
      />

      <PageHead
        index="05"
        kicker="Resource"
        title={
          <>
            What is <em className="text-muted-foreground">intelligent systems engineering?</em>
          </>
        }
        lede="Intelligent systems engineering is the practice of building systems that sense their environment, reason about it and act on it — uniting AI, robotics, automation and embedded hardware into one deployable product. This is the working definition we use at bitNtech, written for engineers and buyers rather than for a syllabus."
      />

      <article className="mt-14 grid gap-16">
        <section>
          <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">A working definition</h2>
          <Rule className="mt-5" />
          <div className="grid gap-6 md:grid-cols-2">
            <p className="max-w-[62ch] font-mono text-[12px] leading-relaxed text-muted-foreground">
              An intelligent system is any system whose behaviour adapts to data it collects at runtime. Intelligent
              systems engineering is the engineering discipline that makes such a system reliable enough to ship:
              specifying the sensing, choosing where the intelligence runs, designing the hardware it runs on, and
              proving it behaves safely in the field.
            </p>
            <p className="max-w-[62ch] font-mono text-[12px] leading-relaxed text-muted-foreground">
              The distinction that matters commercially is between a demonstration and a deployment. A model that
              reaches 97% accuracy on a laptop is a demonstration. The same model running on a sealed device on a
              factory floor, at a fixed power budget, with over-the-air updates and an operator override, is
              engineering.
            </p>
          </div>
        </section>

        <section>
          <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">The four pillars</h2>
          <Rule className="mt-5" />
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {pillars.map((p, i) => (
              <ScrollReveal key={p.title} variant="mask" delay={i * 80} className="bg-card p-8">
                <span className="label-mono text-signal">{`0${i + 1} — ${p.title}`}</span>
                <p className="mt-4 max-w-[46ch] font-mono text-[12px] leading-relaxed text-muted-foreground">{p.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section>
          <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">The stack it spans</h2>
          <Rule className="mt-5" />
          <ul className="grid gap-px border border-border bg-border">
            {layers.map(([label, note], i) => (
              <ScrollReveal key={label} variant="rise" delay={i * 60} className="bg-card p-6">
                <li>
                  <span className="font-mono text-[12px] uppercase tracking-[0.14em]">{label}</span>
                  <p className="mt-2 max-w-[70ch] font-mono text-[11px] leading-relaxed text-muted-foreground">{note}</p>
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">Industry practice vs academic theory</h2>
          <Rule className="mt-5" />
          <p className="max-w-[70ch] font-mono text-[12px] leading-relaxed text-muted-foreground">
            Search results for this term are dominated by degree programmes, which frame intelligent systems as a
            research field. That framing is useful, but it optimises for novelty. Delivery optimises for constraints:
            bill of materials, certification, latency budgets, supply chain, serviceability and the cost of a failure
            in the field. bitNtech works from the constraints inward — hardware, control and operations are designed
            alongside the model, not after it.
          </p>
        </section>

        <section>
          <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">Common questions</h2>
          <Rule className="mt-5" />
          <div className="grid gap-px border border-border bg-border">
            {faq.map((f, i) => (
              <ScrollReveal key={f.q} variant="mask" delay={i * 60} className="bg-card p-8">
                <h3 className="font-mono text-[12px] uppercase tracking-[0.14em]">{f.q}</h3>
                <p className="mt-3 max-w-[70ch] font-mono text-[12px] leading-relaxed text-muted-foreground">{f.a}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="border border-border p-8">
          <h2 className="display-serif text-[clamp(1.4rem,3.2vw,2.2rem)]">Building one?</h2>
          <p className="mt-3 max-w-[60ch] font-mono text-[12px] leading-relaxed text-muted-foreground">
            See how our capabilities map across software, AI, robotics, automation and hardware — or start a build and
            we will scope it with you.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Magnetic>
              <Link
                to="/capabilities"
                className="inline-block border border-border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:text-signal"
              >
                Capabilities
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/start-a-build"
                className="inline-block border border-signal px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-signal"
              >
                Start a build
              </Link>
            </Magnetic>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
