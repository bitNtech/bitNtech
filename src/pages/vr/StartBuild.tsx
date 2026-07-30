import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/vr/SiteLayout";
import { Seo } from "@/components/vr/Seo";
import { PageHead, Reveal, Rule } from "@/components/vr/Primitives";
import { supabase } from "@/integrations/supabase/client";
import { BUDGETS, DOMAINS, TIMELINES, URGENCY, type Question } from "@/data/buildForm";
import { cn } from "@/lib/utils";

type Answers = Record<string, string | string[]>;

const field =
  "w-full border border-border bg-card/60 px-3 py-2.5 font-mono text-[12px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-signal";

function Field({ q, value, onChange }: { q: Question; value: string | string[] | undefined; onChange: (v: string | string[]) => void }) {
  const arr = Array.isArray(value) ? value : [];
  return (
    <label className="block">
      <span className="label-mono">
        {q.label}
        {q.required && <span className="text-signal"> *</span>}
      </span>
      <div className="mt-2">
        {q.type === "textarea" && (
          <textarea rows={4} className={field} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />
        )}
        {q.type === "text" && (
          <input className={field} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />
        )}
        {q.type === "select" && (
          <div className="flex flex-wrap gap-2">
            {q.options?.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => onChange(o)}
                className={cn(
                  "border px-3 py-2 font-mono text-[11px] transition-colors",
                  value === o ? "border-signal text-signal" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                )}
              >
                {o}
              </button>
            ))}
          </div>
        )}
        {q.type === "multi" && (
          <div className="flex flex-wrap gap-2">
            {q.options?.map((o) => {
              const on = arr.includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => onChange(on ? arr.filter((x) => x !== o) : [...arr, o])}
                  className={cn(
                    "border px-3 py-2 font-mono text-[11px] transition-colors",
                    on ? "border-signal text-signal" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  )}
                >
                  {on ? "▪ " : "▫ "}
                  {o}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </label>
  );
}

export default function StartBuild() {
  const [step, setStep] = useState(0);
  const [domain, setDomain] = useState<string>("");
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState({ contact_name: "", contact_email: "", company: "", role: "", phone: "" });
  const [brief, setBrief] = useState({ project_title: "", summary: "" });
  const [scope, setScope] = useState({ budget: "", timeline: "", urgency: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const spec = useMemo(() => DOMAINS.find((d) => d.id === domain), [domain]);
  const steps = ["Domain", "Specifics", "Brief", "Scope", "Contact"];

  const canNext = () => {
    if (step === 0) return !!domain;
    if (step === 1)
      return (spec?.questions ?? []).every((q) => {
        if (!q.required) return true;
        const v = answers[q.id];
        return Array.isArray(v) ? v.length > 0 : !!v;
      });
    if (step === 2) return brief.project_title.trim().length > 1 && brief.summary.trim().length > 9;
    if (step === 3) return !!scope.budget && !!scope.timeline;
    return contact.contact_name.trim().length > 1 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact.contact_email);
  };

  const submit = async () => {
    setBusy(true);
    setError("");
    const { error: err } = await supabase.from("build_requests").insert({
      ...contact,
      ...brief,
      ...scope,
      domain: spec?.label ?? domain,
      answers: answers as never,
    });
    setBusy(false);
    if (err) {
      setError("Submission failed. Please retry or email hello@bitntech.tech.");
      return;
    }
    setDone(true);
  };

  return (
    <SiteLayout>
      <Seo
        title="Start a Build — bitNtech Project Brief"
        description="Submit a detailed engineering brief for AI, robotics, automation, software or embedded hardware projects."
        path="/start-a-build"
      />
      <PageHead
        index="07"
        kicker="Intake"
        title={
          <>
            Start a <em className="text-muted-foreground">build.</em>
          </>
        }
        lede="Five short steps. The more specific the brief, the faster we return an architecture and timeline."
      />

      {done ? (
        <Reveal className="mt-14 border border-border bg-card p-10">
          <span className="label-mono">Received</span>
          <h2 className="display-serif mt-4 text-[clamp(1.6rem,4vw,2.6rem)]">Brief logged.</h2>
          <p className="mt-4 max-w-[52ch] font-mono text-[12px] leading-relaxed text-muted-foreground">
            Your request is in our engineering queue. We reply from hello@bitntech.tech with an architecture outline and timeline.
          </p>
          <Link to="/" className="mt-6 inline-block border border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-signal hover:text-signal">
            Back to Index
          </Link>
        </Reveal>
      ) : (
        <div className="mt-12 border border-border bg-card">
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-border px-6 py-3">
            {steps.map((s, i) => (
              <span key={s} className={cn("label-mono", i === step ? "text-signal" : i < step ? "text-foreground" : "")}>
                {String(i + 1).padStart(2, "0")} {s}
              </span>
            ))}
          </div>

          <div className="space-y-6 p-6 md:p-10">
            {step === 0 && (
              <div role="radiogroup" aria-label="Select a domain">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="label-mono text-signal">Choose one domain</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {domain ? "Selected" : "Required to continue"}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {DOMAINS.map((d, i) => {
                    const active = domain === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setDomain(d.id);
                          setAnswers({});
                        }}
                        className={cn(
                          "group relative flex gap-4 border p-5 text-left transition-all",
                          i === DOMAINS.length - 1 && DOMAINS.length % 2 === 1 && "sm:col-span-2",
                          active
                            ? "border-signal bg-signal/5 text-foreground"
                            : "border-border hover:-translate-y-0.5 hover:border-signal/60 hover:bg-foreground/[0.03]"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors",
                            active ? "border-signal" : "border-muted-foreground/50 group-hover:border-signal/70"
                          )}
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full bg-signal transition-transform", active ? "scale-100" : "scale-0")} />
                        </span>
                        <span className="block">
                          <span className="block font-mono text-[13px]">{d.label}</span>
                          <span className="mt-2 block font-mono text-[11px] leading-relaxed text-muted-foreground">{d.blurb}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 &&
              spec?.questions.map((q) => (
                <Field key={q.id} q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />
              ))}

            {step === 2 && (
              <>
                <label className="block">
                  <span className="label-mono">Project title <span className="text-signal">*</span></span>
                  <input className={cn(field, "mt-2")} value={brief.project_title} onChange={(e) => setBrief({ ...brief, project_title: e.target.value })} />
                </label>
                <label className="block">
                  <span className="label-mono">What are you building, and what problem does it solve? <span className="text-signal">*</span></span>
                  <textarea rows={6} className={cn(field, "mt-2")} value={brief.summary} onChange={(e) => setBrief({ ...brief, summary: e.target.value })} />
                </label>
              </>
            )}

            {step === 3 && (
              <>
                <Field q={{ id: "budget", label: "Budget range", type: "select", options: BUDGETS, required: true }} value={scope.budget} onChange={(v) => setScope({ ...scope, budget: v as string })} />
                <Field q={{ id: "timeline", label: "Target timeline", type: "select", options: TIMELINES, required: true }} value={scope.timeline} onChange={(v) => setScope({ ...scope, timeline: v as string })} />
                <Field q={{ id: "urgency", label: "Decision stage", type: "select", options: URGENCY }} value={scope.urgency} onChange={(v) => setScope({ ...scope, urgency: v as string })} />
              </>
            )}

            {step === 4 && (
              <div className="grid gap-6 sm:grid-cols-2">
                {([
                  ["contact_name", "Full name *"],
                  ["contact_email", "Work email *"],
                  ["company", "Organization"],
                  ["role", "Role"],
                  ["phone", "Phone"],
                ] as const).map(([k, label]) => (
                  <label key={k} className="block">
                    <span className="label-mono">{label}</span>
                    <input
                      className={cn(field, "mt-2")}
                      value={contact[k]}
                      onChange={(e) => setContact({ ...contact, [k]: e.target.value })}
                    />
                  </label>
                ))}
              </div>
            )}

            {error && <p className="font-mono text-[11px] text-destructive">{error}</p>}

            <Rule />
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => s - 1)}
                className="border border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
              >
                ← Back
              </button>
              {step < 4 ? (
                <button
                  type="button"
                  disabled={!canNext()}
                  onClick={() => setStep((s) => s + 1)}
                  className="border border-foreground bg-foreground px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75 disabled:opacity-30"
                >
                  Continue →
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canNext() || busy}
                  onClick={submit}
                  className="border border-foreground bg-foreground px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75 disabled:opacity-30"
                >
                  {busy ? "Transmitting…" : "Submit Brief →"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
