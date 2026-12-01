import type { Metadata, Viewport } from "next";
import { Geist, Inria_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SampleNotice } from "@/components/layout/SampleNotice";
import { heroNarrow } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Reveals } from "@/components/motion/Reveals";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { showingSamples } from "@/lib/content";
import { organisationJsonLd, shareImages } from "@/lib/seo";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const inria = Inria_Serif({
  subsets: ["latin"],
  weight: ["300"],
  style: ["normal"],
  variable: "--font-inria",
  display: "swap",
});

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : null),
  title: { default: `${site.name}, ${site.institution}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    title: site.name,
    description: site.description,
    ...shareImages(),
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#fafaf7", colorScheme: "light" };

// Content is only ever hidden for an entrance once this has run. If the rest of
// the scripts never arrive, the class is taken away and everything shows.
const boot = `document.documentElement.classList.add("js");setTimeout(function(){window.__irc||document.documentElement.classList.remove("js")},4000)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${inria.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd()) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <MotionProvider>
          <Header menuArt={<LineFigure id="mn" figure={heroNarrow} mode="load" delay={0.25} duration={1.4} />} />
          {children}
          <Footer />
        </MotionProvider>
        {showingSamples && <SampleNotice />}
        <SmoothScroll />
        <Reveals />
      </body>
    </html>
  );
}
