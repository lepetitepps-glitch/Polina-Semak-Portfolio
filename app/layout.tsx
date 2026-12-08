import type { Metadata, Viewport } from "next";
import { Homemade_Apple, IBM_Plex_Mono, Inter_Tight, Nanum_Pen_Script } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ScrollColour } from "@/components/ScrollColour";
import { Header } from "@/components/Header";
import "./globals.css";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});
const homemade = Homemade_Apple({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-homemade",
});

// The big marker figure on the home page.
const nanum = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marker",
});

export const metadata: Metadata = {
  title: {
    default: "Polina Semak — Websites for architecture studios",
    template: "%s — Polina Semak",
  },
  description:
    "I design websites for architecture studios, so every project is presented with care and the right clients get in touch.",
};

export const viewport: Viewport = {
  themeColor: "#e9e7e2",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${plexMono.variable} ${homemade.variable} ${nanum.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* Sand edge for the home headline: the text stays real, selectable text. */}
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="sand" x="-2%" y="-5%" width="104%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollColour />
        <Reveal />
      </body>
    </html>
  );
}
