import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { LockGate } from "@/components/LockGate";
import { SaveErrorBanner } from "@/components/SaveErrorBanner";
import { ServiceWorker } from "@/components/ServiceWorker";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Envy",
  description: "My playbook for showing up for her, every day.",
  applicationName: "Envy",
  appleWebApp: {
    capable: true,
    title: "Envy",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0e1626",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <div className="mx-auto min-h-svh w-full max-w-md">
          <LockGate>
            <SaveErrorBanner />
            {children}
          </LockGate>
        </div>
        <ServiceWorker />
      </body>
    </html>
  );
}
