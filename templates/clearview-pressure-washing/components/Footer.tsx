const AREAS = ["Allentown", "Bethlehem", "Easton", "Emmaus", "Whitehall"];

export default function Footer() {
  return (
    <footer className="border-t border-concrete bg-navy text-white">
      <div className="section grid gap-10 py-16 md:grid-cols-3 md:py-20">
        <div>
          <p className="voice-label text-[13px]">ClearView Pressure Washing</p>
          <p className="voice-body mt-3 max-w-xs text-[15px] leading-relaxed text-white/70">
            Curb appeal, restored. Local, owner-operated, no-nonsense.
          </p>
          <span className="voice-label mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[10px] text-white/70">
            Google Guaranteed &middot; Verified Business Profile
          </span>
        </div>

        <div>
          <p className="voice-label text-[11px] text-white/50">Service area</p>
          <ul className="mt-4 space-y-2">
            {AREAS.map((area) => (
              <li key={area} className="voice-body text-[15px] text-white/80">
                {area}, PA
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="voice-label text-[11px] text-white/50">Get in touch</p>
          <a href="tel:+16105550142" className="voice-body mt-4 block text-[17px] text-white hover:text-spray">
            (610) 555-0142
          </a>
          <a href="mailto:hello@clearviewpw.com" className="voice-body mt-2 block text-[15px] text-white/70 hover:text-spray">
            hello@clearviewpw.com
          </a>
        </div>
      </div>

      <div className="section border-t border-white/10 pb-24 pt-6 md:pb-6">
        <p className="voice-label max-w-[calc(100%-7rem)] text-[10px] text-white/40 md:max-w-none">
          &copy; {new Date().getFullYear()} ClearView Pressure Washing — fictional showcase build, not a real business.
        </p>
      </div>
    </footer>
  );
}
