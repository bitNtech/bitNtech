import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Seo } from "@/components/vr/Seo";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const field =
  "w-full border border-border bg-card/60 px-3 py-2.5 font-mono text-[12px] outline-none transition-colors focus:border-signal";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/admin", { replace: true });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const res =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/admin` },
          });
    setBusy(false);
    if (res.error) {
      setMsg(res.error.message);
      return;
    }
    if (res.data.session) navigate("/admin", { replace: true });
    else setMsg("Account created. Confirm your email, then sign in.");
  };

  return (
    <div className="theme-dossier flex min-h-screen items-center justify-center px-5">
      <Seo title="Admin Access — bitNtech" description="Internal admin access for bitNtech build requests." path="/admin/login" noindex />
      <div className="w-full max-w-[420px] border border-border bg-card p-8">
        <span className="label-mono">Restricted</span>
        <h1 className="display-serif mt-3 text-[2rem] leading-none">Admin access</h1>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
          Build request console. Admin role required.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block">
            <span className="label-mono">Email</span>
            <input type="email" required className={cn(field, "mt-2")} value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="block">
            <span className="label-mono">Password</span>
            <input type="password" required minLength={6} className={cn(field, "mt-2")} value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {msg && <p className="font-mono text-[11px] text-signal">{msg}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full border border-foreground bg-foreground px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75 disabled:opacity-40"
          >
            {busy ? "…" : mode === "in" ? "Sign In →" : "Create Account →"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMode(mode === "in" ? "up" : "in")}
            className="font-mono text-[11px] text-muted-foreground underline-offset-4 hover:text-signal hover:underline"
          >
            {mode === "in" ? "Create an account" : "I have an account"}
          </button>
          <Link to="/" className="font-mono text-[11px] text-muted-foreground hover:text-signal">
            ← Site
          </Link>
        </div>
      </div>
    </div>
  );
}
