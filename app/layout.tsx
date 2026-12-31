import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Watershed Garden Works — Pacific Northwest Native Plant Nursery",
  description: "Retail & wholesale nursery specializing in Pacific Northwest native plants. Custom seed collection, revegetation, consultation, and an organic farm in Longview, Washington.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
