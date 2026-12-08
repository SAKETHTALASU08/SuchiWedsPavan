import type { Metadata, Viewport } from "next";
import { Cormorant_Infant, Great_Vibes, Noto_Serif_Telugu } from "next/font/google";
import { SITE_URL } from "@/data/wedding";
import "./globals.css";

const cormorant = Cormorant_Infant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const notoTelugu = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600"],
  variable: "--font-telugu",
  display: "swap",
});

const ogImageUrl = `${SITE_URL}/og-image.jpg`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets env(safe-area-inset-*) work around notches
  themeColor: "#070d1f",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Suchita & Pavan Kalyan · 18–19 December 2026",
  description:
    "Smt. & Sri Talasu Hari Prasad – Sudha Rani solicit your gracious presence at the wedding of Chy. La. Sow. Suchita with Chy. Pavan Kalyan · Friday night 18 Dec → Sat 19 Dec 2026, 3:44 AM IST · Hari Convention Hall, Nimmada Junction.",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Suchita weds Pavan",
    title: "Suchita & Pavan Kalyan · 18–19 December 2026",
    description:
      "Talasu’s wedding invitation · Sumuhurtham: Friday night 18 Dec → Sat 19 Dec, 3:44 AM IST · Hari Convention Hall, Nimmada Junction · తాళాసు వారి వివాహ ఆహ్వానము",
    locale: "en_IN",
    alternateLocale: ["te_IN"],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Suchita and Pavan Kalyan — wedding invitation, 18–19 December 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suchita & Pavan Kalyan · 18–19 December 2026",
    description:
      "Talasu’s wedding invitation · Sumuhurtham: Friday night 18 Dec → Sat 19 Dec, 3:44 AM IST · Hari Convention Hall, Nimmada Junction",
    images: [ogImageUrl],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${notoTelugu.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070d1f] text-[#faf3e3] selection:bg-[#e2c885]/30 selection:text-[#fff9ec]">
        {children}
      </body>
    </html>
  );
}
