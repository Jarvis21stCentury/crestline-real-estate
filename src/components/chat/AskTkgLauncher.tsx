"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { HEADER_TAGLINE } from "@/lib/chatbot";

/**
 * Persistent Ask TKG launcher (task 4.2).
 *
 * Sits bottom-right on every page. /chat remains the full-page version of the
 * same assistant, so the launcher hides itself there.
 *
 * ChatInterface is loaded on demand rather than imported directly: it pulls in
 * GSAP SplitText and the chat scene, and paying for that on every page load
 * would blow the Phase 6 LCP budget. Nothing downloads until the panel opens.
 */
const ChatInterface = dynamic(
  () => import("./ChatInterface").then((m) => m.ChatInterface),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <p className="font-body text-sm text-oxford/50">Loading Ask TKG…</p>
      </div>
    ),
  }
);

export function AskTkgLauncher() {
  const pathname = usePathname();
  // The panel is open only on the route it was opened from, so navigating
  // closes it without an effect that resets state (and without the cascading
  // render that comes with one).
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape and return focus to the launcher, so keyboard users are
  // never stranded inside the panel.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // The full-page assistant already is Ask TKG — no floating copy of it.
  if (pathname === "/chat") return null;

  return (
    <>
      <div
        ref={panelRef}
        id="ask-tkg-panel"
        hidden={!open}
        aria-label="Ask TKG"
        className="fixed bottom-24 right-4 z-[60] flex w-[min(calc(100vw-2rem),400px)] flex-col overflow-hidden rounded-3xl border border-oxford/10 bg-white shadow-[0_24px_60px_rgba(12,30,46,0.28)] sm:right-6"
        style={{ height: "min(70vh, 560px)" }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-oxford/10 px-5 py-4">
          <div>
            <p className="font-bebas text-lg tracking-wide text-oxford">Ask TKG</p>
            <p className="mt-0.5 font-body text-[11px] leading-snug text-oxford/60">
              {HEADER_TAGLINE}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Link
              href="/chat"
              className="rounded-full px-2.5 py-1.5 font-body text-xs text-oxford/60 transition-colors duration-200 hover:bg-oxford/5 hover:text-oxford"
            >
              Full page
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label="Close Ask TKG"
              className="flex h-8 w-8 items-center justify-center rounded-full text-oxford/60 transition-colors duration-200 hover:bg-oxford/5 hover:text-oxford"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2 2L12 12M12 2L2 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1">{open && <ChatInterface compact />}</div>
      </div>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="ask-tkg-panel"
        data-cursor="pointer"
        className={cn(
          "fixed bottom-6 right-4 z-[60] flex items-center gap-2.5 rounded-full border border-white/15 bg-oxford px-5 py-3.5 shadow-[0_10px_30px_rgba(12,30,46,0.35)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-6",
          open && "translate-y-0"
        )}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
        </span>
        <span className="font-bebas text-sm tracking-[0.15em] text-white">
          {open ? "Close" : "Ask TKG"}
        </span>
      </button>
    </>
  );
}
