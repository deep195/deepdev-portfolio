import type { Metadata } from "next";
import { Figtree, Gabarito } from "next/font/google";
import "./globals.css";
import VisitCounter from "@/components/VisitCounter";
import { SITE_URL } from "@/lib/site";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito", display: "swap" });
const figtree = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  authors: [{ name: "Deepdev Vyas", url: SITE_URL }],
  title: "Deepdev Vyas · Product Manager in Bangalore, AI & Operations",
  description:
    "Product manager in Bangalore for AI and operations products. At BeGig now, after three years at Adobe. Client case studies in travel and property data, plus working prototypes.",
  openGraph: {
    title: "Deepdev Vyas · Product Manager in Bangalore, AI & Operations",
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
    <html lang="en" className={`${gabarito.variable} ${figtree.variable}`}>
      <body>
        <noscript>
          <style>{`dialog[data-case]{display:block!important;position:static!important;opacity:1!important;translate:none!important;margin:1.25rem 0!important;width:auto!important}[data-opens],[data-closes]{display:none!important}`}</style>
        </noscript>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-paper focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <VisitCounter />
      </body>
    </html>
  );
}
