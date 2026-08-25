import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import PageTransition from "@/components/PageTransition";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A1 Gallery — Allentown's Private Tattoo Studio",
  description:
    "A1 Gallery is a private tattoo studio in Allentown, PA, offering high-quality custom tattoo work at competitive prices.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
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
