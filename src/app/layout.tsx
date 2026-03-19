import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aravela — Curated Luxury Villas & Resorts Indonesia",
  description:
    "Temukan penginapan mewah di Aravela. Booking mudah untuk hotel dan villa dengan fasilitas eksklusif, promo spesial, dan pengalaman liburan tak terlupakan di Indonesia.",
  openGraph: {
    title: "Aravela Properties",
    description: "Curated luxury villas and resorts across Indonesia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
