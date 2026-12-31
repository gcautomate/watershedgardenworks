import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"], style: ["normal", "italic"] });

const BASE = "https://watershedgardenworks.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Watershed Garden Works — Pacific Northwest Native Plant Nursery",
    template: "%s — Watershed Garden Works",
  },
  description: "Retail & wholesale nursery specializing in Pacific Northwest native plants. Custom seed collection, revegetation, consultation, and an organic farm in Longview, Washington.",
  keywords: ["native plant nursery", "Pacific Northwest natives", "wholesale nursery Longview WA", "revegetation", "seed collection", "organic farm", "CSA Longview Washington", "Watershed Garden Works"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE,
    siteName: "Watershed Garden Works",
    title: "Watershed Garden Works — Pacific Northwest Native Plant Nursery",
    description: "Over 200 native species, custom seed collection, revegetation services, and an organic farm on family land since 1962 in Longview, Washington.",
    images: [{ url: "/img/img09.jpg", width: 1200, height: 630, alt: "Nursery rows at Watershed Garden Works" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Watershed Garden Works — Pacific Northwest Native Plant Nursery",
    description: "Native plants, custom seed collection, revegetation, and an organic farm — Longview, Washington.",
    images: ["/img/img09.jpg"],
  },
};

const JSONLD = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "GardenStore"],
  name: "Watershed Garden Works",
  description: "Retail and wholesale nursery specializing in Pacific Northwest native plants, with custom seed collection, revegetation services, consultation, and an organic farm.",
  url: BASE,
  telephone: "+1-360-423-6456",
  email: "dixie@watershedgardenworks.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2039 44th Ave",
    addressLocality: "Longview",
    addressRegion: "WA",
    postalCode: "98632",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 46.1382, longitude: -122.9382 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "14:00" },
  ],
  foundingDate: "1962",
  image: BASE + "/img/img09.jpg",
  priceRange: "$$",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body style={{ margin: 0 }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
