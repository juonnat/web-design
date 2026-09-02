import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { businessModel } from "@/config/business-model";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";

// House style specifies Halyard Display (unlicensed); Inter is the shipped
// substitute for both interface and body voices — see /CLAUDE.md.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Unconfirmed lead, not yet deployed — there is no real production domain
// yet. Set NEXT_PUBLIC_SITE_URL once/if this site actually deploys so
// metadataBase (and the JSON-LD `url` below) resolve to the real domain
// instead of localhost.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${businessModel.name} | Tattoo & Piercing Studio`,
  description: businessModel.tagline,
};

// --- LocalBusiness JSON-LD, built strictly from config/business-model.ts ---

const DAY_NAMES: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

const DAY_ORDER = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** "Mon–Fri" -> ["Monday", ..., "Friday"]; "Sat" -> ["Saturday"] */
function expandDays(day: string): string[] {
  if (/[–-]/.test(day)) {
    const [start, end] = day.split(/[–-]/).map((d) => d.trim());
    const startIdx = DAY_ORDER.indexOf(start);
    const endIdx = DAY_ORDER.indexOf(end);
    if (startIdx === -1 || endIdx === -1) return [day];
    const days: string[] = [];
    for (let i = startIdx; i <= endIdx; i++) days.push(DAY_NAMES[DAY_ORDER[i]]);
    return days;
  }
  return [DAY_NAMES[day] ?? day];
}

/** "11am" / "8:30pm" -> "11:00" / "20:30" (24h HH:MM) */
function parseTime(time: string): string {
  const match = time.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (!match) return "00:00";
  let hour = parseInt(match[1], 10);
  const minute = match[2] ?? "00";
  const period = match[3].toLowerCase();
  if (period === "pm" && hour !== 12) hour += 12;
  if (period === "am" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${minute}`;
}

const openingHoursSpecification = businessModel.hours.flatMap((h) => {
  const [opensRaw, closesRaw] = h.time.split("–").map((t) => t.trim());
  return expandDays(h.day).map((dayOfWeek) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek,
    opens: parseTime(opensRaw),
    closes: parseTime(closesRaw),
  }));
});

/** "427 Van Houten Ave, Passaic, NJ 07055" -> PostalAddress parts */
function parseAddress(address: string) {
  const [streetAddress = "", addressLocality = "", regionAndZip = ""] = address
    .split(",")
    .map((p) => p.trim());
  const [addressRegion = "", postalCode = ""] = regionAndZip.split(/\s+/);
  return { streetAddress, addressLocality, addressRegion, postalCode };
}

/** "(973) 330-0355" -> "+19733300355" (US 10-digit numbers only) */
function telephoneE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}

const parsedAddress = parseAddress(businessModel.address);

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: businessModel.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: parsedAddress.streetAddress,
    addressLocality: parsedAddress.addressLocality,
    addressRegion: parsedAddress.addressRegion,
    postalCode: parsedAddress.postalCode,
    addressCountry: "US",
  },
  telephone: telephoneE164(businessModel.phone),
  url: siteUrl,
  openingHoursSpecification,
  sameAs: [businessModel.social.facebook, businessModel.social.instagram, businessModel.social.tiktok].filter(
    (link): link is string => Boolean(link)
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-shadow text-cream">
        {/* JSON-LD is crawled from anywhere in the document — body
            placement is valid and avoids touching <head>. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <SmoothScroll />
        <Nav />
        <PageTransition>
          <main className="flex-1 pb-24 md:pb-0">{children}</main>
        </PageTransition>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
