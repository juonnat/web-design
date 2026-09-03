import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { businessModel } from "@/config/business-model";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

// House style specifies Halyard Display (unlicensed); Inter is the shipped
// substitute for both interface and body voices — see /CLAUDE.md.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// No canonical production domain is on file for this lead yet, so this
// resolves the base URL from Vercel's own deployment env vars rather than
// inventing a domain. Falls back to localhost for local dev builds.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ??
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${businessModel.name} | Tattoo & Piercing Studio`,
  description: businessModel.tagline,
  openGraph: {
    title: `${businessModel.name} | Tattoo & Piercing Studio`,
    description: businessModel.tagline,
    siteName: businessModel.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${businessModel.name} | Tattoo & Piercing Studio`,
    description: businessModel.tagline,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0e10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-shadow text-cream">
        <LocalBusinessSchema />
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
