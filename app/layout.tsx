import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteFrame } from "@/components/site-frame";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { EVENT_CONFIG, SITE_URL } from "@/lib/site-config";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  axes: ["SOFT", "WONK"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: EVENT_CONFIG.shortTitle,
  description: EVENT_CONFIG.description,
  icons: {
    icon: [{ url: "/brand/mark.svg", type: "image/svg+xml" }],
    shortcut: "/brand/mark.svg",
    apple: "/brand/touch.png"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <SiteFrame header={<Navbar />} footer={<Footer />}>{children}</SiteFrame>
      </body>
    </html>
  );
}
