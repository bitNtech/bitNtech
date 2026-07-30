import { useState } from "react";
import { Link } from "react-router-dom";

/** Fixed bottom-right assistant launcher — the paper plane's landing point. */
export function ChatAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      {open && (
        <div className="w-[260px] border border-border bg-background/95 p-4 shadow-lg backdrop-blur-md animate-scale-in">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">Assistant</p>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
            Tell us what you want to build — software, AI, robotics, automation or embedded hardware.
          </p>
          <Link
            to="/start-a-build"
            onClick={() => setOpen(false)}
            className="mt-4 block border border-foreground bg-foreground px-3 py-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-75"
          >
            Start a Build
          </Link>

        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat assistant"
        aria-expanded={open}
        className="group relative grid h-14 w-14 place-items-center rounded-full border border-signal/60 bg-background/90 backdrop-blur-md transition-colors hover:border-signal"
      >
        {/* dual chat bubbles */}
        <svg viewBox="0 0 512 512" className="h-7 w-7" fill="hsl(var(--signal))">
          <path d="M56 32h296a16 16 0 0 1 16 16v192a80 80 0 0 1-80 80H136a24 24 0 0 0-14.4 4.8L26 388a12 12 0 0 1-19.2-9.6V88A56 56 0 0 1 56 32Zm52 96a16 16 0 0 0 0 32h180a16 16 0 0 0 0-32H108Zm0 64a16 16 0 0 0 0 32h180a16 16 0 0 0 0-32H108Z" />
          <path d="M400 144h48a56 56 0 0 1 56 56v276.4a12 12 0 0 1-19.2 9.6l-95.6-71.7A24 24 0 0 0 374.8 409H200a56 56 0 0 1-56-56v-25h144a112 112 0 0 0 112-112v-72Z" />
        </svg>
      </button>
    </div>
  );
}


