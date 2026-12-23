import { localeOf, localPath } from "@/lib/i18n/locale";
import { copy, cookieMessages } from "@/lib/i18n/chrome";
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOf((await headers()).get("x-mp-locale"));
  return {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    metadataBase: new URL("https://mindprofile.io"),
    title: "MindProfile.io | " + copy(locale, "Free personality quizzes"),
    description:
      copy(locale, "Explore how you make decisions, handle pressure and connect with others. Free quizzes for personal reflection, with no subscription."),
    other: {
      "google-adsense-account": publisher,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const request = await headers();
  const locale = localeOf(request.get("x-mp-locale"));
  const t = (key: string) => copy(locale, key);
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://app.secureprivacy.ai/script/6a0f27606a5afce30b671bd5.js"
            strategy="beforeInteractive"
          />
        )}
        <a className="skip" href="#content">{t("Skip to content")}</a>
        <Navbar locale={locale} labels={["Assessments","Quizzes","Guides","Science","About","Contact","Profile","Sign in","Main"].map(t)} hasSessionCookie={Boolean(getSessionCookie(request))} />
        <SharingProvider enabled={sharingEnabled()}>
          <div id="content">{children}</div>
        </SharingProvider>
        <footer className="wrap foot">
          <Link href={localPath(locale, "/")}>{t("MindProfile.io")}</Link>
          <Link href={localPath(locale, "/guides")}>{t("Guides")}</Link>
          <Link href={localPath(locale, "/about")}>{t("How quizzes work")}</Link>
          <Link href={localPath(locale, "/editorial-policy")}>{t("Editorial policy")}</Link>
          <Link href={localPath(locale, "/privacy-policy")}>{t("Privacy")}</Link>
          <Link href={localPath(locale, "/terms-of-service")}>{t("Terms")}</Link>
          <PrivacyControls messages={cookieMessages(locale)} publisher={publisher} />
        </footer>
      </body>
    </html>
  );
}
