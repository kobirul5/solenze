import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
});
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Solenzé | Timeless watches, redefined",
  description:
    "Discover handcrafted Solenzé timepieces, where considered design meets enduring watchmaking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.className} ${cormorantGaramond.variable} scroll-smooth scroll-pt-20 scheme-dark max-[760px]:scroll-pt-16`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
