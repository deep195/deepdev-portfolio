import type { Metadata } from "next";
import { Big_Shoulders, Figtree } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { SITE_URL } from "@/lib/site";

const shoulders = Big_Shoulders({
  subsets: ["latin", "latin-ext"],
  weight: "900",
  variable: "--font-shoulders",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  authors: [{ name: "Deepdev Vyas", url: SITE_URL }],
  title: "Deepdev Vyas · Product Manager, Operations & AI",
  description:
    "Product manager in Bangalore. Leads client AI products at BeGig, across 21 engagements and phases, after three years delivering enterprise web products at Adobe. Case studies, live prototypes and a working evals demo.",
  openGraph: {
    title: "Deepdev Vyas · Product Manager, Operations & AI",
    description:
      "A travel platform linking 52,000+ bookings, property data grown from 4 to 150+ counties, and a chatbot evals demo.",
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
    <html lang="en" className={`${shoulders.variable} ${figtree.variable}`}>
      <body>
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}[data-case]{height:auto!important}`}</style>
        </noscript>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-paper focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
