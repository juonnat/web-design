/** The one cheetah detail left in the app: a single small leopard rosette beside the wordmark. */
export function Rosette({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className={className}>
      <ellipse cx="12" cy="12.4" rx="5.2" ry="4.4" fill="currentColor" opacity="0.28" transform="rotate(-18 12 12.4)" />
      <g fill="currentColor">
        <path d="M5.2 9.6c-.9 2.1-.6 4.6.8 6.4l1.6-1.1c-1-1.3-1.2-3.1-.6-4.6z" />
        <path d="M8.4 4.9c2-1.2 4.5-1.3 6.6-.4l-.6 1.8c-1.6-.6-3.4-.5-4.9.3z" />
        <path d="M18.3 7.6c1.4 1.7 1.9 4 1.3 6.1l-1.8-.5c.4-1.5 0-3.1-1-4.3z" />
        <path d="M15.9 18.6c-1.9 1.1-4.3 1.3-6.3.5l.6-1.7c1.5.5 3.1.4 4.5-.3z" />
      </g>
    </svg>
  );
}

/** Section marker: a serif Roman numeral inside a fine double ring, like a watch index. */
export function Marker({ n, className = "" }: { n: string; className?: string }) {
  return (
    <span className={`relative flex size-11 items-center justify-center ${className}`} aria-hidden>
      <svg viewBox="0 0 44 44" className="absolute inset-0 size-full">
        <circle cx="22" cy="22" r="21" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="22" cy="22" r="17.5" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      </svg>
      <span className="font-display text-[19px] leading-none italic">{n}</span>
    </span>
  );
}

/** Progress ring for today's routine. Static: the check-off is the only motion here. */
export function ProgressRing({ done, total, size = 76 }: { done: number; total: number; size?: number }) {
  const stroke = 5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const frac = total ? Math.min(1, done / total) : 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${done} of ${total} done today`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-hairline)" strokeWidth={stroke} />
        {frac > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--color-rose)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${c * frac} ${c}`}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-mono text-[17px] font-medium tabular-nums">
          {done}
          <span className="text-fog">/{total}</span>
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-fog uppercase">Today</span>
      </div>
    </div>
  );
}
