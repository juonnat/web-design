"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const WORDS = ["this one", "good call", "solid pick", "smart", "this'll work", "nice", "yep", "that's the one"];

const MAX_PARTICLES = 6;
const PARTICLE_LIFETIME = 800; // ms, matches the tween duration below

type Particle = {
  id: number;
  word: string;
  left: string;
  top: string;
  dx: number;
  dy: number;
  rotate: number;
  delay: number;
};

function randomEdgeSpawn(): Omit<Particle, "id" | "word" | "delay" | "rotate"> {
  const edge = Math.floor(Math.random() * 4);
  const t = Math.random();
  const spread = () => (Math.random() - 0.5) * 40;
  const push = () => 24 + Math.random() * 26;
  switch (edge) {
    case 0: // top
      return { left: `${t * 100}%`, top: "-4%", dx: spread(), dy: -push() };
    case 1: // right
      return { left: "104%", top: `${t * 100}%`, dx: push(), dy: spread() };
    case 2: // bottom
      return { left: `${t * 100}%`, top: "104%", dx: spread(), dy: push() };
    default: // left
      return { left: "-4%", top: `${t * 100}%`, dx: -push(), dy: spread() };
  }
}

/**
 * Confident little text fragments that drift off the card on hover — a
 * layer on top of the existing border/shadow "wake" bloom, never a
 * replacement for it. Spawn positions, words, drift, rotation, and timing
 * are all randomized per burst so no two hovers look identical.
 *
 * Gated once on mount (not per-event) behind the same hover+reduced-motion
 * checks CursorGlow uses elsewhere on this page: touch devices and
 * prefers-reduced-motion never attach the listeners that would spawn
 * anything, rather than attaching them and then no-op'ing per event.
 */
export default function PricingCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleCountRef = useRef(0);
  const idRef = useRef(0);
  const burstTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const removalTimeoutsRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    function spawnBurst() {
      const room = MAX_PARTICLES - particleCountRef.current;
      if (room <= 0) return;
      const count = Math.min(room, 2 + Math.floor(Math.random() * 3)); // 2-4
      const next: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const id = idRef.current++;
        const word = WORDS[Math.floor(Math.random() * WORDS.length)];
        const delay = i * (0.08 + Math.random() * 0.08);
        const particle: Particle = { id, word, delay, ...randomEdgeSpawn(), rotate: (Math.random() - 0.5) * 24 };
        next.push(particle);

        const removeAt = (delay * 1000) + PARTICLE_LIFETIME;
        const t = setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== id));
          particleCountRef.current -= 1;
          removalTimeoutsRef.current.delete(t);
        }, removeAt);
        removalTimeoutsRef.current.add(t);
      }
      particleCountRef.current += next.length;
      setParticles((prev) => [...prev, ...next]);
    }

    function scheduleNextBurst() {
      burstTimeoutRef.current = setTimeout(() => {
        spawnBurst();
        scheduleNextBurst();
      }, 900 + Math.random() * 500);
    }

    function onEnter() {
      if (burstTimeoutRef.current) return; // already running, ignore re-entrant enter
      spawnBurst();
      scheduleNextBurst();
    }

    function onLeave() {
      if (burstTimeoutRef.current) {
        clearTimeout(burstTimeoutRef.current);
        burstTimeoutRef.current = null;
      }
      // In-flight particles keep their already-scheduled removal timeouts
      // and finish their own fade — nothing to do here.
    }

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
      removalTimeoutsRef.current.forEach((t) => clearTimeout(t));
      removalTimeoutsRef.current.clear();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
      {/* Overlay sits above content but never blocks it — pointer-events
          none, and every particle is decorative (aria-hidden). */}
      <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
            animate={{ opacity: [0, 1, 0], x: p.dx, y: p.dy, rotate: p.rotate }}
            transition={{ duration: PARTICLE_LIFETIME / 1000, delay: p.delay, times: [0, 0.35, 1], ease: "easeOut" }}
            style={{ left: p.left, top: p.top }}
            className="absolute font-mono text-[10px] whitespace-nowrap uppercase tracking-[0.08em] text-glow"
          >
            {p.word}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
