import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KDKMP | Tepung Mocaf",
  description: "Unit bisnis penjualan tepung mocaf KDKMP. Produk pangan lokal berbahan dasar singkong.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
