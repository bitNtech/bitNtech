import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Mark } from "./Glyphs";
import { AmbientField } from "./AmbientField";
import { ChatAssistant } from "./ChatAssistant";
import { ScrollDriver, Magnetic } from "./ScrollMotion";

import { Rule } from "./Primitives";
import { cn } from "@/lib/utils";

const nav = [
  ["Index", "/"],
  ["About", "/about"],
  ["Capabilities", "/capabilities"],
  ["Process", "/process"],
  ["Contact", "/contact"],
] as const;

/** Thin scroll-progress rail at the very top of the viewport. */
function ScrollRail() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-px bg-transparent">
      <div
        className="h-px bg-signal transition-[width] duration-150 ease-out"
        style={{ width: `${p}%` }}
      />
    </div>
  );
}


export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="theme-dossier relative flex min-h-screen flex-col">
      <ScrollDriver />
      <AmbientField />
      <ScrollRail />
      <ChatAssistant />



      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-3 md:px-8">
          <Link to="/" aria-label="bitNtech — home" className="flex items-center gap-2.5">
            <Mark />
            <span className="hidden font-mono text-[10px] uppercase leading-tight tracking-[0.18em] sm:block">
              <span className="text-muted-foreground">bit</span>
              <span className="text-signal">N</span>
              <span>tech</span>
              <span className="block text-muted-foreground">Intelligent Systems</span>
            </span>

          </Link>

          <nav className="flex items-center gap-4 md:gap-7">
            {nav.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative hidden font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors sm:block",
                    "after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-signal after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100",
                    isActive ? "text-signal after:scale-x-100" : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic>
              <Link
                to="/start-a-build"
                className="hidden border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-75 md:block"
              >
                Start a Build
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* mobile nav strip */}
        <nav className="flex items-center justify-between border-t border-border px-5 py-2 sm:hidden">
          {nav.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                  isActive ? "text-signal" : "text-muted-foreground"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>



      <main className="relative z-10 mx-auto w-full max-w-[1240px] flex-1 px-5 md:px-8">{children}</main>

      <footer className="relative z-10 mt-24 border-t border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1240px] px-5 py-10 md:px-8">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div className="max-w-[34ch]">
              <span role="img" aria-label="bitNtech">
                <Mark size={26} />
              </span>
              <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                Intelligent software, AI, robotics, automation and embedded hardware.
              </p>
            </div>
            <nav className="flex flex-wrap gap-x-8 gap-y-2">
              {nav.map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-signal"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <Rule className="my-8" />
          <div className="label-mono flex flex-wrap items-center justify-between gap-3">
            <span>© {new Date().getFullYear()} bitNtech</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
