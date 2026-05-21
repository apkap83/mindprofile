import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Image from "next/image";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/lib/components/Navbar";
import BackgroundOverlay from "@/lib/components/BackgroundOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Know thyself",
  description:
    "A platform for self-discovery through psychology-inspired quizzes!",
  other: {
    "google-adsense-account": "ca-pub-5898197140093966",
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
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5898197140093966"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
      </head>

      <body className="min-h-full flex flex-col bg-black text-white">
        {/* Background Image */}
        <div className="fixed inset-0 -z-20">
          <Image
            src="/img/landing-background-image.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Overlay */}
        <div className="fixed inset-0 -z-10">
          <BackgroundOverlay />
        </div>

        <Navbar />

        <main className="relative z-10 pt-5">{children}</main>

        <Analytics />
        <GoogleAnalytics gaId="G-CQHQEWRYQW" />
        <Script
          src="https://app.secureprivacy.ai/script/6a0f27606a5afce30b671bd5.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
