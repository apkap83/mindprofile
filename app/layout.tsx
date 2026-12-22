import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import AdSense from "@/lib/components/AdSense";
import Navbar from "@/lib/components/Navbar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const publisher = "ca-pub-5898197140093966";

export const metadata: Metadata = {
  metadataBase: new URL("https://mindprofile.io"),
  title: "MindProfile.io | Free personality quizzes",
  description:
    "Explore how you make decisions, handle pressure and connect with others. Free quizzes for personal reflection, with no subscription.",
  other: {
    "google-adsense-account": publisher,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <AdSense publisher={publisher} />
      </head>
      <body>
        <Script
          src="https://app.secureprivacy.ai/script/6a0f27606a5afce30b671bd5.js"
          strategy="beforeInteractive"
        />
        <a className="skip" href="#content">Skip to content</a>
        <Navbar />
        <div id="content">{children}</div>
        <footer className="wrap foot">
          <Link href="/">MindProfile.io</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/about">How quizzes work</Link>
          <Link href="/editorial-policy">Editorial policy</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-service">Terms</Link>
        </footer>

        <Analytics />
        <GoogleAnalytics gaId="G-CQHQEWRYQW" />
      </body>
    </html>
  );
}
