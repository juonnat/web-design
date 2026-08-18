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

export const metadata: Metadata = {
  title: `${businessModel.name} | Tattoo & Piercing Studio`,
  description: businessModel.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-shadow text-cream">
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
