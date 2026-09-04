"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type WorkSlot = {
  name: string;
  description: string;
  href: string;
  image: string;
  tier: string;
  tierName: string;
  depositAmount: number;
};

/**
 * A confirmation step before sending someone off-site to a live example —
 * the Work cards link out to real, separately-hosted demo builds, so this
 * gives a beat to see what they're about to open before the tab switch.
 *
 * Focus moves into the dialog on open and back to the card that triggered
 * it on close, since a plain click handler on the card (swapped in from
 * an <a>) leaves no native focus-return behavior to rely on.
 */
export default function WorkPreviewModal({
  slot,
  onClose,
  triggerEl,
}: {
  slot: WorkSlot | null;
  onClose: () => void;
  triggerEl: HTMLElement | null;
}) {
  const reduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!slot) return;

    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      triggerEl?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slot]);

  return (
    <AnimatePresence>
      {slot && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-void/85 p-6 backdrop-blur-sm"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-preview-title"
            className="relative w-full max-w-md overflow-hidden rounded-lg border border-ash bg-room-2"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              <Image src={slot.image} alt="" fill sizes="448px" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-room-2 via-room-2/10 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full border border-glow bg-void/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-glow">
                {slot.tier}
              </span>
            </div>

            <div className="p-7 pt-5">
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close preview"
                onClick={onClose}
                className="absolute right-5 top-5 font-mono text-[11px] uppercase tracking-[0.1em] text-fog transition-colors duration-300 hover:text-glow"
              >
                Close
              </button>

              <p id="work-preview-title" className="text-[19px] font-medium text-paper">
                {slot.name}
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-fog">{slot.description}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-fog">
                This is a live, real build — not a mockup. Take a look around.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={slot.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit rounded-md border border-ash bg-room px-6 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-fog transition-[color,border-color,box-shadow] duration-500 ease-out hover:border-glow hover:text-paper hover:shadow-[0_0_32px_-4px_var(--color-glow-bloom)]"
                >
                  View live site
                </a>
                <a
                  href={`/pay?amount=${slot.depositAmount}&description=${encodeURIComponent(`${slot.tierName} — 50% deposit`)}`}
                  className="w-fit rounded-md border border-glow bg-void px-6 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-glow transition-[box-shadow] duration-500 ease-out hover:shadow-[0_0_32px_-4px_var(--color-glow-bloom)]"
                >
                  Get this — ${slot.depositAmount}
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[12px] uppercase tracking-[0.1em] text-fog transition-colors duration-300 hover:text-paper"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
