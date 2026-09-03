/**
 * Quick Shot tier: single page, no separate nav routes, and no logo
 * design (business name stands in as the wordmark) — per the brief,
 * logo design isn't scoped into this tier.
 */
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-concrete bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between md:h-20" style={{ paddingInline: "var(--pad)" }}>
        <span className="voice-label text-[13px] text-navy">ClearView Pressure Washing</span>
        <a
          href="tel:+16105550142"
          className="voice-label inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-[12px] text-white transition-transform duration-300 ease-[var(--ease-mass)] active:scale-[0.98]"
        >
          (610) 555-0142
        </a>
      </div>
    </header>
  );
}
