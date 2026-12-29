import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CREATOR_CONFIG } from "@/config/creator";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `2027 Personalised Kundli Report | ${CREATOR_CONFIG.brandName}`,
  description:
    "Order your personalised 5-page A4 2027 Vedic Astrology & Kundli PDF Report with exact Lagna, Rashi, Dasha, and Q1–Q4 roadmap.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FFFBF5] text-[#1F1A17] selection:bg-[#C68B2C]/20">
        {children}
      </body>
    </html>
  );
}
