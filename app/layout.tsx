import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: {
    default: "Your Fishing Trip — Plan Your Next Fishing Trip",
    template: "%s | Your Fishing Trip",
  },
  description:
    "Discover the best fishing spots, nearby stays, tide times, local services and gear lists around the world.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://yourfishingtrip.com"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
