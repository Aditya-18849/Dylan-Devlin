import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dylan Devlin — Personal Trainer, Belfast (Concept)",
  description:
    "Strength. Physique. Performance. An independent concept for Dylan Devlin's personal training brand.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#111315",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${bebas.variable} ${inter.variable}`}>
      <body className="bg-obsidian text-bone">{children}</body>
    </html>
  );
}
