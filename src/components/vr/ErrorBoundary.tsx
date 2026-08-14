import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: Error | null };

/**
 * Without this, any throw inside a lazy() route — a module that fails to
 * evaluate, or a hashed chunk removed by a newer deploy — unmounts the tree and
 * leaves a blank dark page with no console breadcrumb for the user.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    // A stale index.html pointing at chunks a redeploy removed; a reload pulls the new manifest.
    const isStaleChunk = /dynamically imported module|Importing a module script failed|Failed to fetch/i.test(
      error.message
    );

    return (
      <main className="grid min-h-screen place-items-center bg-background px-6">
        <div className="w-full max-w-[46ch] border border-border bg-card p-8">
          <span className="label-mono text-signal">Error</span>
          <h1 className="display-serif mt-4 text-[clamp(1.4rem,3vw,2rem)]">
            {isStaleChunk ? "This page is out of date." : "Something broke on this page."}
          </h1>
          <p className="mt-4 font-mono text-[12px] leading-relaxed text-muted-foreground">
            {isStaleChunk
              ? "A newer version of the site has been deployed. Reload to continue."
              : "The rest of the site is unaffected. If this persists, email hello@bitntech.tech."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-foreground bg-foreground px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-75"
            >
              Reload
            </button>
            <a
              href="/"
              className="border border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-signal hover:text-signal"
            >
              Back to Index
            </a>
          </div>
        </div>
      </main>
    );
  }
}
