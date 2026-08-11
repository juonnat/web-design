import type { Metadata, Viewport } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/business";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://david-a-klein-real-estate.vercel.app";
const title = "David A. Klein Real Estate, Ltd. | Bethlehem, PA Realtors";
const description =
  "A local Bethlehem, PA real estate brokerage helping buyers and sellers across the Lehigh Valley — first-time homebuyers, listings, and townhomes. 4.4 stars, 48 Google reviews.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "real estate agent Bethlehem PA",
    "realtor Lehigh Valley",
    "homes for sale Bethlehem PA",
    "first time homebuyer PA",
    "listing agent Bethlehem",
    "townhomes Lehigh Valley",
  ],
  authors: [{ name: BUSINESS.name }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: BUSINESS.name,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f8f3e9",
  colorScheme: "light",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: BUSINESS.name,
  telephone: BUSINESS.phone.href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.zip,
    addressCountry: "US",
  },
  url: siteUrl,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: {
    "@type": "Place",
    name: "Lehigh Valley, PA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
