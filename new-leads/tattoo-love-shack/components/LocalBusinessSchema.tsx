import { businessModel } from "@/config/business-model";
import { hasRealPhone } from "@/lib/phone";

// Renders a LocalBusiness JSON-LD block, built ONLY from `businessModel`.
// "TattooParlor" is not a valid schema.org type (schema.org has no
// tattoo-specific LocalBusiness subtype), so this intentionally uses the
// generic, always-valid "LocalBusiness" type rather than inventing one.
//
// No canonical production domain is known for this lead yet, so `url` and
// `@id` are omitted rather than guessed — add them once the site has a
// real domain.

const DAY_ORDER = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const DAY_ABBR: Record<string, (typeof DAY_ORDER)[number]> = {
  Sun: "Sunday",
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
};

/**
 * "Mon–Sat" / "Sun" / "Wed, Fri–Sat" -> ["Monday", ...] / ["Sunday"] /
 * ["Wednesday", "Friday", "Saturday"]. Splits on commas first (compound
 * day groups), then handles each comma-part as a single day or a dash
 * range. Unrecognized input yields [].
 */
function parseDayRange(raw: string): string[] {
  const groups = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const days: string[] = [];

  for (const group of groups) {
    const parts = group
      .split(/[–—-]/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (parts.length === 1) {
      const day = DAY_ABBR[parts[0]];
      if (day && !days.includes(day)) days.push(day);
      continue;
    }

    const start = DAY_ORDER.indexOf(DAY_ABBR[parts[0]]);
    const end = DAY_ORDER.indexOf(DAY_ABBR[parts[1]]);
    if (start === -1 || end === -1) continue;

    for (let i = start; ; i = (i + 1) % 7) {
      const day = DAY_ORDER[i];
      if (!days.includes(day)) days.push(day);
      if (i === end) break;
    }
  }

  return days;
}

/** "12pm" / "9:30am" -> "12:00" / "09:30". Returns null if unparseable. */
function parseClockTime(raw: string): string | null {
  const m = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (!m) return null;
  let hour = parseInt(m[1], 10);
  const minute = m[2] ?? "00";
  const period = m[3].toLowerCase();
  if (period === "pm" && hour !== 12) hour += 12;
  if (period === "am" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${minute}`;
}

/** "12pm – 8pm" -> { opens: "12:00", closes: "20:00" }. Returns null (e.g. "Closed") otherwise. */
function parseTimeRange(raw: string): { opens: string; closes: string } | null {
  const parts = raw.split(/[–—-]/).map((s) => s.trim());
  if (parts.length !== 2) return null;
  const opens = parseClockTime(parts[0]);
  const closes = parseClockTime(parts[1]);
  if (!opens || !closes) return null;
  return { opens, closes };
}

/**
 * Best-effort parse of "13338 Pennsylvania Ave, Hagerstown, MD 21742" or
 * "7310 Ritchie Hwy, Suite 242, Glen Burnie, MD 21061" (an extra
 * comma-part, e.g. a suite/unit, before the city). Parses from the right:
 * the last part is always state+zip, the second-to-last is always the
 * city, and everything before that (rejoined) is the street address —
 * so a suite line stays part of streetAddress instead of being
 * misread as the city.
 */
function parseAddress(raw: string) {
  const parts = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length < 2) {
    return { streetAddress: raw, addressLocality: "", addressRegion: "", postalCode: "", addressCountry: "US" };
  }

  const stateZip = parts[parts.length - 1];
  const addressLocality = parts[parts.length - 2];
  const streetAddress = parts.slice(0, parts.length - 2).join(", ");
  const stateZipMatch = stateZip.match(/^([A-Za-z]{2})\s+(\d{5}(?:-\d{4})?)$/);

  return {
    streetAddress: streetAddress || raw,
    addressLocality,
    addressRegion: stateZipMatch?.[1] ?? "",
    postalCode: stateZipMatch?.[2] ?? "",
    addressCountry: "US",
  };
}

/** "(240) 347-4881" -> "+12403474881" for a US 10-digit number; passthrough otherwise. */
function formatSchemaTelephone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `+1${digits}` : phone;
}

export default function LocalBusinessSchema() {
  const address = parseAddress(businessModel.address);

  const openingHoursSpecification = businessModel.hours
    .map((row) => {
      const dayOfWeek = parseDayRange(row.day);
      const times = parseTimeRange(row.time);
      if (dayOfWeek.length === 0 || !times) return null; // e.g. "Sun / Closed"
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek,
        opens: times.opens,
        closes: times.closes,
      };
    })
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);

  const sameAs = [businessModel.social.facebook, businessModel.social.instagram, businessModel.social.tiktok].filter(
    (link): link is string => Boolean(link)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessModel.name,
    address: {
      "@type": "PostalAddress",
      ...address,
    },
    ...(hasRealPhone(businessModel.phone) ? { telephone: formatSchemaTelephone(businessModel.phone) } : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
