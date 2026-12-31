import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: {
    default: "Watershed Garden Works — Pacific Northwest Native Plant Nursery",
    template: "%s — Watershed Garden Works",
  },
  description: "Retail & wholesale nursery specializing in Pacific Northwest native plants. Custom seed collection, revegetation, consultation, and an organic farm in Longview, Washington.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body style={{ margin: 0 }}>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
