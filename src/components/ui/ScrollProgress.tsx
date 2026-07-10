"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-init";

export function ScrollProgress() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      if (!barRef.current) return;

      gsap.set(barRef.current, { scaleX: 0 });

      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });
    },
    { scope: wrapperRef, dependencies: [pathname] }
  );

  return (
    <div ref={wrapperRef} className="fixed top-0 left-0 right-0 z-[9998] h-[2px]">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gold"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
