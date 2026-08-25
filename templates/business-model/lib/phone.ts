// Some leads have no public phone number — `businessModel.phone` then holds
// fallback text like "See Facebook/Instagram" instead of a real number.
// Never build a tel: link or show a "Call" affordance from that fallback
// text; it strips down to an empty, dead `tel:` href.

export function hasRealPhone(phone: string): boolean {
  return phone.replace(/\D/g, "").length >= 7;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
