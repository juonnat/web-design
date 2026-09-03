// Some leads have no public phone number — `businessModel.phone` then holds
// fallback text like "See Facebook/Instagram" instead of a real number.
// Never build a tel: link or show a "Call" affordance from that fallback
// text; it strips down to an empty, dead `tel:` href. Gate every call
// affordance on `hasRealPhone()` first.

export function hasRealPhone(phone: string): boolean {
  return phone.replace(/\D/g, "").length >= 7;
}

/**
 * Builds an E.164 `tel:` href so it matches the `telephone` value in the
 * LocalBusiness JSON-LD and dials correctly from international and VoIP
 * clients. "(973) 330-0355" -> "tel:+19733300355". Numbers that are already
 * `+`-prefixed, or that aren't a US 10-digit number, pass through with only
 * their formatting characters stripped.
 */
export function telHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  if (cleaned.startsWith("+")) return `tel:${cleaned}`;
  return `tel:${cleaned.length === 10 ? `+1${cleaned}` : cleaned}`;
}
