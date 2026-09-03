/**
 * The real logo element this tier includes: a water-droplet mark (same
 * shape as app/icon.tsx's favicon) plus the wordmark, per the brief's
 * "simple wordmark + a water-droplet or spray-arc mark, no gimmicks."
 */
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="14" height="18" viewBox="0 0 16 20" fill="none" aria-hidden>
        <path
          d="M8 0C8 0 0 10.5 0 14.5C0 18.5 3.5 20 8 20C12.5 20 16 18.5 16 14.5C16 10.5 8 0 8 0Z"
          fill="#3fa9dc"
        />
      </svg>
      <span className={`voice-label text-[13px] ${dark ? "text-white" : "text-navy"}`}>ClearView</span>
    </span>
  );
}
