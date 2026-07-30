import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "@/components/vr/Seo";
import { supabase } from "@/integrations/supabase/client";
import { useRequireAdmin } from "./useAdminSession";
import { STATUSES } from "@/data/buildForm";
import { cn } from "@/lib/utils";

type Row = {
  id: string;
  created_at: string;
  contact_name: string;
  contact_email: string;
  company: string;
  role: string;
  phone: string;
  domain: string;
  project_title: string;
  summary: string;
  answers: Record<string, unknown>;
  budget: string;
  timeline: string;
  urgency: string;
  status: string;
  admin_notes: string;
};

export default function AdminRequests() {
  const { session, isAdmin, loading } = useRequireAdmin();
  const [rows, setRows] = useState<Row[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [fetching, setFetching] = useState(false);

  const load = useCallback(async () => {
    setFetching(true);
    const { data } = await supabase.from("build_requests").select("*").order("created_at", { ascending: false });
    setRows((data as unknown as Row[]) ?? []);
    setFetching(false);
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  const shown = useMemo(() => (filter === "all" ? rows : rows.filter((r) => r.status === filter)), [rows, filter]);

  const patch = async (id: string, values: { status?: string; admin_notes?: string }) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...values } : r)));
    await supabase.from("build_requests").update(values).eq("id", id);

  };

  if (loading) return <Shell><p className="label-mono">Authenticating…</p></Shell>;

  if (!isAdmin)
    return (
      <Shell>
        <span className="label-mono">Access denied</span>
        <h1 className="display-serif mt-3 text-[2rem]">Admin role required</h1>
        <p className="mt-3 max-w-[46ch] font-mono text-[11px] leading-relaxed text-muted-foreground">
          Signed in as {session?.user.email}. This account does not have the admin role.
        </p>
        <button
          onClick={() => supabase.auth.signOut()}
          className="mt-6 border border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-signal hover:text-signal"
        >
          Sign out
        </button>
      </Shell>
    );

  return (
    <div className="theme-dossier min-h-screen">
      <Seo title="Build Requests — bitNtech Admin" description="Internal console for bitNtech build requests." path="/admin" noindex />
      <header className="border-b border-border px-5 py-4 md:px-10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4">
          <div>
            <span className="label-mono">bitNtech — Admin</span>
            <h1 className="display-serif text-[1.6rem] leading-none">Build requests</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="label-mono">{session?.user.email}</span>
            <Link to="/" className="font-mono text-[11px] text-muted-foreground hover:text-signal">Site</Link>
            <button onClick={() => supabase.auth.signOut()} className="border border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] hover:border-signal hover:text-signal">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 py-8 md:px-10">
        <div className="flex flex-wrap items-center gap-2">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors",
                filter === s ? "border-signal text-signal" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {s.replace("_", " ")} {s === "all" ? rows.length : rows.filter((r) => r.status === s).length}
            </button>
          ))}
          <button onClick={load} className="ml-auto border border-border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] hover:border-signal hover:text-signal">
            {fetching ? "…" : "Refresh"}
          </button>
        </div>

        <div className="mt-6 space-y-px bg-border">
          {shown.length === 0 && <p className="bg-card p-8 font-mono text-[12px] text-muted-foreground">No requests yet.</p>}
          {shown.map((r) => {
            const open = openId === r.id;
            return (
              <article key={r.id} className="bg-card">
                <button onClick={() => setOpenId(open ? null : r.id)} className="flex w-full flex-wrap items-center gap-x-6 gap-y-1 p-4 text-left">
                  <span className="label-mono w-[86px]">{new Date(r.created_at).toLocaleDateString()}</span>
                  <span className="font-mono text-[12px] text-signal">{r.domain}</span>
                  <span className="font-mono text-[12px]">{r.project_title || "Untitled"}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{r.contact_name} · {r.company || "—"}</span>
                  <span className="ml-auto label-mono">{r.status.replace("_", " ")} {open ? "−" : "+"}</span>
                </button>

                {open && (
                  <div className="grid gap-8 border-t border-border p-6 md:grid-cols-2">
                    <div className="space-y-4">
                      <Block label="Contact">
                        {r.contact_name} — <a className="text-signal" href={`mailto:${r.contact_email}`}>{r.contact_email}</a>
                        <br />{r.role || "—"} @ {r.company || "—"}{r.phone ? ` · ${r.phone}` : ""}
                      </Block>
                      <Block label="Summary">{r.summary || "—"}</Block>
                      <Block label="Scope">Budget {r.budget || "—"} · Timeline {r.timeline || "—"} · Stage {r.urgency || "—"}</Block>
                    </div>

                    <div className="space-y-4">
                      <Block label={`${r.domain} specifics`}>
                        <ul className="space-y-1">
                          {Object.entries(r.answers ?? {}).map(([k, v]) => (
                            <li key={k}>
                              <span className="text-muted-foreground">{k.replace(/_/g, " ")}:</span>{" "}
                              {Array.isArray(v) ? v.join(", ") : String(v)}
                            </li>
                          ))}
                          {Object.keys(r.answers ?? {}).length === 0 && <li>—</li>}
                        </ul>
                      </Block>

                      <label className="block">
                        <span className="label-mono">Status</span>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {STATUSES.map((s) => (
                            <button
                              key={s}
                              onClick={() => patch(r.id, { status: s })}
                              className={cn(
                                "border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em]",
                                r.status === s ? "border-signal text-signal" : "border-border text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {s.replace("_", " ")}
                            </button>
                          ))}
                        </div>
                      </label>

                      <label className="block">
                        <span className="label-mono">Internal notes</span>
                        <textarea
                          rows={4}
                          defaultValue={r.admin_notes}
                          onBlur={(e) => patch(r.id, { admin_notes: e.target.value })}
                          className="mt-2 w-full border border-border bg-background/60 px-3 py-2 font-mono text-[12px] outline-none focus:border-signal"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="label-mono">{label}</span>
      <div className="mt-2 font-mono text-[12px] leading-relaxed">{children}</div>
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-dossier flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-[420px] border border-border bg-card p-8">{children}</div>
    </div>
  );
}
