import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ClearView Pressure Washing | Curb appeal, restored.",
  description:
    "Soft washing, driveway & patio cleaning, roof washing, gutter cleaning, and deck & fence washing serving Allentown, Bethlehem, Easton, Emmaus, and Whitehall.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable}`}>
      <body className="min-h-full bg-white text-navy antialiased">
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
