import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { SaveErrorBanner } from "@/components/SaveErrorBanner";
import { ServiceWorker } from "@/components/ServiceWorker";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Envy",
  description: "My playbook for showing up for Envy, every day.",
  applicationName: "Envy",
  appleWebApp: {
    capable: true,
    title: "Envy",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fff4f6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable}`}>
      <body className="font-sans antialiased">
        <div className="mx-auto min-h-svh w-full max-w-md">
          <SaveErrorBanner />
          {children}
        </div>
        <ServiceWorker />
      </body>
    </html>
  );
}
