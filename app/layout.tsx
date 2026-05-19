import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
        {/* ✅ CRITICAL: must be BEFORE interactive */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5898197140093966"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
      </head>

      <body className="min-h-full flex flex-col text-white">
        <Navbar />

        <div
          className="fixed inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/img/landing-background-image.webp')",
          }}
        />

        <BackgroundOverlay />

        <main className="relative z-10 pt-15">{children}</main>

        <Analytics />
      </body>
    </html>
  );
}
