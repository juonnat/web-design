"use client";

import { useEffect, useRef } from "react";

/**
 * Proximity-based light spill — a soft glow that follows the cursor across
 * a section, like the section is being read by the same light the laptop
 * throws in the hero. Subtle by design: low opacity, wide radius, no
 * effect at all on touch devices or with reduced motion.
 */
export default function CursorGlow({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let raf = 0;

    function onMove(e: PointerEvent) {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el!.getBoundingClientRect();
        el!.style.setProperty("--gx", `${e.clientX - rect.left}px`);
        el!.style.setProperty("--gy", `${e.clientY - rect.top}px`);
        el!.style.setProperty("--gi", "1");
      });
    }

    function onLeave() {
      el!.style.setProperty("--gi", "0");
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} id={id} className={`relative ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[var(--gi,0)] transition-opacity duration-700 ease-out"
        style={{
          background:
            "radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), var(--color-glow-dim), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
