import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteFrame } from "@/components/site-frame";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PostponementBanner } from "@/components/postponement-banner";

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
  title: "SolveSprint — A student challenge day",
  description:
    "An in-person innovation day at NC State University. High school students tackle real challenges from three local businesses. Event details to be announced.",
  icons: {
    icon: [{ url: "/brand/solvesprint-mark.svg", type: "image/svg+xml" }],
    shortcut: "/brand/solvesprint-mark.svg",
    apple: "/brand/solvesprint-mark.svg"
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
        <PostponementBanner />
        <SiteFrame header={<Navbar />} footer={<Footer />}>{children}</SiteFrame>
      </body>
    </html>
  );
}
