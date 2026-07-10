"use client";

import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Prevent the browser from auto-restoring scroll position on navigation —
    // we manage scroll position manually so Lenis doesn't fight the browser.
    history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      lerp: prefersReducedMotion ? 1 : 0.1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    let skewTargets: NodeListOf<HTMLElement> | null = null;
    let skewNextRetry = 0;
    skewTargets = document.querySelectorAll<HTMLElement>("[data-skew]");

    const skewTicker = () => {
      if (!skewTargets || skewTargets.length === 0) {
        // Only re-query DOM once per second to avoid per-frame querySelector cost
        const now = Date.now();
        if (now >= skewNextRetry) {
          skewTargets = document.querySelectorAll<HTMLElement>("[data-skew]");
          skewNextRetry = now + 1000;
        }
        return;
      }
      const v = lenis.velocity;
      const skew = Math.max(-3, Math.min(3, v * 0.08));
      gsap.to(skewTargets, {
        skewY: skew,
        duration: 0.3,
        ease: "power3.out",
        overwrite: true,
      });
    };
    gsap.ticker.add(skewTicker);

    const lenisRafFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(lenisRafFn);
    gsap.ticker.lagSmoothing(0);

    // Re-measure all ScrollTrigger positions when content changes height.
    // Debounced so rapid DOM changes (lazy images, panel transitions) don't
    // trigger dozens of expensive refresh() calls per second.
    let roTimer: ReturnType<typeof setTimeout> | null = null;
    const ro = new ResizeObserver(() => {
      if (roTimer) clearTimeout(roTimer);
      roTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);

    return () => {
      if (roTimer) clearTimeout(roTimer);
      gsap.ticker.remove(skewTicker);
      gsap.ticker.remove(lenisRafFn);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      ro.disconnect();
    };
  }, []);

  // On every route change: snap to top and re-measure all ScrollTrigger positions.
  // Belt-and-suspenders reset: native scrollTo first (bypasses any View Transition
  // scroll lock), then Lenis virtual position. Then two-pass refresh:
  //   rAF  — after next paint, catches immediate DOM changes
  //   500ms — after async mounts, lazy images, and font layout are settled
  useEffect(() => {
    const lenis = lenisRef.current;
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenisRef.current}>
      {children}
    </LenisContext.Provider>
  );
}
