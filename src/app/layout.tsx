import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Serif_Telugu } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const notoTelugu = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600"],
  variable: "--font-telugu",
});

export const metadata: Metadata = {
  title: "Suchita & Pavan Kalyan · 18 December 2026",
  description:
    "Smt. & Sri Talasu Hari Prasad – Sudha Rani solicit your gracious presence at the wedding of Chy. La. Sow. Suchita with Chy. Pavan Kalyan — Hari Convention Hall, Nimmada Junction, 18 December 2026.",
  openGraph: {
    title: "Suchita & Pavan Kalyan · 18 December 2026",
    description:
      "Talasu’s wedding invitation · Hari Convention Hall, Nimmada Junction · తాళాసు వారి వివాహ ఆహ్వానము",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${notoTelugu.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070d1f] text-[#f5ecd9] selection:bg-[#d9bc77]/30 selection:text-[#fff8eb]">
        {children}
      </body>
    </html>
  );
}
