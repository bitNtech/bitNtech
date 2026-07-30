import { SiteLayout } from "@/components/vr/SiteLayout";
import { Seo } from "@/components/vr/Seo";
import { PageHead } from "@/components/vr/Primitives";
import { ProgressRule, ScrollReveal, SplitText } from "@/components/vr/ScrollMotion";
import { ProcessPipeline, TRACKS } from "@/components/vr/ProcessPipeline";
import { differentiators, process } from "@/data/vrcreations";

export default function Process() {

  const stages = process.map(([title, desc], i) => ({
    title,
    desc,
    track: TRACKS[i] ?? "Phase",
  }));

  return (
    <SiteLayout>
      <Seo
        title="Process — How We Deliver | bitNtech"
        description="Our ten-stage delivery process, from framing and research through build, assurance, rollout and telemetry."
        path="/process"
      />
      <PageHead
        index="04"
        kicker="Delivery"
        title={
          <>
            Conversation to <em className="text-muted-foreground">production.</em>
          </>
        }
        lede="Ten steps, run in parallel tracks for hardware and software."
      />

      <ProcessPipeline stages={stages} />


      <section className="mt-16">
        <h2 className="display-serif text-[clamp(1.5rem,3.4vw,2.4rem)]">
          <SplitText text="Why bitNtech" />
        </h2>
        <ProgressRule className="mt-5" />
        <ul className="grid sm:grid-cols-2">
          {differentiators.map((d, i) => (
            <ScrollReveal
              key={d}
              variant={i % 2 ? "rise" : "mask"}
              delay={(i % 4) * 60}
              className="flex items-baseline gap-4 border-b border-border py-3 font-mono text-[12.5px]"
            >
              <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
              {d}
            </ScrollReveal>
          ))}
        </ul>
      </section>
    </SiteLayout>
  );
}
