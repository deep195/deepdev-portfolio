import type { Metadata } from "next";
import { Fraunces, Nunito, DM_Mono } from "next/font/google";
import "./globals.css";
import Grain from "@/components/Grain";
import Providers from "@/components/Providers";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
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
  title: "Deepdev Vyas · Product Manager, Operations & AI",
  description:
    "Product manager in Bangalore. Led 17 client projects to completion at BeGig in seven months, after three years delivering enterprise web products at Adobe. Case studies, live prototypes and a working evals demo.",
  openGraph: {
    title: "Deepdev Vyas · Product Manager, Operations & AI",
    description:
      "Five systems into one for a travel agency, 4 to 150+ counties for a property firm, and AI guardrails that are measured, not claimed.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${fraunces.variable} ${mono.variable}`}>
      <body>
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
