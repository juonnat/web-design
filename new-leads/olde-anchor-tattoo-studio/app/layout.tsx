import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { businessModel } from "@/config/business-model";
import { hasRealPhone } from "@/lib/phone";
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

export const metadata: Metadata = {
  // Absolute base for OG/twitter image URLs — without it Next resolves
  // them against localhost:3000 and the card breaks in production.
  metadataBase: new URL("https://olde-anchor-tattoo-studio.vercel.app"),
  title: `${businessModel.name} | Tattoo & Piercing Studio`,
  description: businessModel.tagline,
  openGraph: {
    type: "website",
    siteName: businessModel.name,
    title: `${businessModel.name} | Tattoo & Piercing Studio`,
    description: businessModel.tagline,
    locale: "en_US",
  },
};

// LocalBusiness JSON-LD, built only from real fields already present in
// `businessModel` — no invented phone, ratings, hours, or price range.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: businessModel.name,
  description: businessModel.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: businessModel.address,
  },
  // Only emit `telephone` when the config holds a real number — some leads
  // store fallback text ("See Facebook/Instagram") in that field.
  ...(hasRealPhone(businessModel.phone) ? { telephone: businessModel.phone } : {}),
  ...(businessModel.social.instagram || businessModel.social.facebook
    ? {
        sameAs: [businessModel.social.instagram, businessModel.social.facebook].filter(
          (url): url is string => Boolean(url),
        ),
      }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-shadow text-cream">
        {/* LocalBusiness structured data — Next.js's recommended JSON-LD
            pattern is a <script> tag rendered in layout/page JSX, not a
            hand-authored <head>. See /docs/app/guides/json-ld. */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll />
        <Nav />
        <PageTransition>
          <main className="flex-1 pb-[96px] md:pb-0">{children}</main>
        </PageTransition>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
