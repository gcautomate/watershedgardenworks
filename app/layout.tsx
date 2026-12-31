import type { Metadata } from "next";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Watershed Garden Works — Pacific Northwest Native Plant Nursery",
    template: "%s — Watershed Garden Works",
  },
  description: "Retail & wholesale nursery specializing in Pacific Northwest native plants. Custom seed collection, revegetation, consultation, and an organic farm in Longview, Washington.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, 'Times New Roman', serif", color: "#1c3a27", background: "#f7f5ef" }}>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
