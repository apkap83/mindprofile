import { headers } from "next/headers";
import { getSessionCookie } from "better-auth/cookies";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Link from "next/link";


import "./globals.css";
import { SharingProvider } from "@/lib/components/SharingProvider";
import { sharingEnabled } from "./api/retention/config";


import PrivacyControls from "@/lib/components/AdSense";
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://app.secureprivacy.ai/script/6a0f27606a5afce30b671bd5.js"
            strategy="beforeInteractive"
          />
        )}
        <a className="skip" href="#content">Skip to content</a>
        <Navbar hasSessionCookie={Boolean(getSessionCookie(await headers()))} />
        <SharingProvider enabled={sharingEnabled()}>
          <div id="content">{children}</div>
        </SharingProvider>
        <footer className="wrap foot">
          <Link href="/">MindProfile.io</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/about">How quizzes work</Link>
          <Link href="/editorial-policy">Editorial policy</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-service">Terms</Link>
          <PrivacyControls publisher={publisher} />
        </footer>
      </body>
    </html>
  );
}
