import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Big_Shoulders } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Intro from "@/components/Intro";
import CookieConsent from "@/components/CookieConsent";
import ScrollProgress from "@/components/ScrollProgress";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Body: a humanist grotesque with actual warmth in the curves, not a
// neutral Inter substitute — stays quiet at paragraph length so Fraunces
// and the amber "yet." remain the loudest thing on the page.
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Labels/nav: condensed, industrial — reads like hand-painted shop
// signage rather than a code editor. Deliberately not a treatment of the
// body face; the client base (garage owners, tattoo shops) is the reason.
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Ju Ju — Web design, Lehigh Valley PA",
  description:
    "Custom websites for local businesses, built by hand and run on a monthly retainer — hosting, updates, and Google Business Profile management included.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hankenGrotesk.variable} ${bigShoulders.variable} antialiased`}>
      <body className="min-h-screen bg-void text-paper">
        <Intro />
        <ScrollProgress />
        {/* Wrapped so the intro can mark the whole site `inert` while it
            covers the page — the overlay blocks pointer input on its own,
            this keeps keyboard focus out too. */}
        <div id="site-root">
          <SmoothScroll />
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
        <CookieConsent />
      </body>
    </html>
  );
}
