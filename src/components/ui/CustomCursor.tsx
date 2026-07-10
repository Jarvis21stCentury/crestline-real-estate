"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-init";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (!canHover) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    dot.style.opacity = "1";
    ring.style.opacity = "1";
    gsap.to(glow, { opacity: 1, duration: 1, delay: 0.5 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power2" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power2" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
    const xGlow = gsap.quickTo(glow, "x", { duration: 1.4, ease: "power3" });
    const yGlow = gsap.quickTo(glow, "y", { duration: 1.4, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      xGlow(e.clientX);
      yGlow(e.clientY);
    };

    const onEnterInteractive = () => {
      gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.3, ease: "power3.out" });
      gsap.to(dot, { scale: 0.5, duration: 0.3, ease: "power3.out" });
      gsap.to(glow, { scale: 1.6, opacity: 0.8, duration: 0.4, ease: "power3.out" });
    };

    const onLeaveInteractive = () => {
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out" });
      gsap.to(dot, { scale: 1, duration: 0.3, ease: "power3.out" });
      gsap.to(glow, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
    };

    const interactiveSelector = "a, button, [data-cursor]";

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(interactiveSelector)) onEnterInteractive();
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const related = e.relatedTarget as HTMLElement | null;
      if (
        target.closest(interactiveSelector) &&
        (!related || !related.closest(interactiveSelector))
      ) {
        onLeaveInteractive();
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[9997] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.28) 0%, transparent 70%)" }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 opacity-0 mix-blend-difference"
      />
    </>
  );
}
