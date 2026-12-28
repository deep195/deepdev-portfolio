import type { Metadata } from "next";
import { Fraunces, Nunito, DM_Mono } from "next/font/google";
import "./globals.css";
import Grain from "@/components/Grain";
import Providers from "@/components/Providers";
import { SITE_URL } from "@/lib/site";

const nunito = Nunito({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["italic"],
  axes: ["SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono-dm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  authors: [{ name: "Deepdev Vyas", url: SITE_URL }],
  title: "Deepdev Vyas · Product Manager, Operations & AI",
  description:
    "Product manager in Bangalore. Led client AI products at BeGig across 21 engagements and phases, after three years delivering enterprise web products at Adobe. Case studies, live prototypes and a working evals demo.",
  openGraph: {
    title: "Deepdev Vyas · Product Manager, Operations & AI",
    description:
      "Five systems into one for a travel agency, 4 to 150+ counties for a property firm, and AI guardrails that are measured, not claimed.",
    type: "website",
    url: "/",
    siteName: "Deepdev Vyas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${fraunces.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}[data-case]{height:auto!important}`}</style>
        </noscript>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:border focus:border-ink focus:bg-paper focus:px-3 focus:py-2 focus:font-mono focus:text-xs"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <div className="vignette-layer" aria-hidden />
        <Grain />
      </body>
    </html>
  );
}
