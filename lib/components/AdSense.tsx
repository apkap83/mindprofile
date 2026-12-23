"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { blocked, openSettings, permissionsFor, type PrivacyManager } from "./consent";

type PrivacyWindow = Window & { sp?: PrivacyManager };
const manager = () => (window as PrivacyWindow).sp;
const optOutKey = "mindprofile:optional-off";

// Tracking scripts remain active until the document is replaced.
let trackingStarted = false;

function privateNavigation(href: string) {
  return (event: { preventDefault(): void }) => {
    if (window.location.pathname + window.location.search === href) {
      event.preventDefault();
    } else if (trackingStarted) {
      event.preventDefault();
      window.location.assign(href);
    }
  };
}

export const navigateToProfile = privateNavigation("/profile");
export const navigateToLogin = privateNavigation("/login");
export { privateNavigation };

function clearTrackingCookies() {
  const names = document.cookie.split(";").map(c => c.trim().split("=")[0]);
  for (const name of names.filter(n => /^(_ga($|_)|_gid$|_gat|_gcl_|__gads$|__gpi$|__eoi$)/.test(n))) {
    for (const domain of ["", "; Domain=mindprofile.io"]) {
      document.cookie = name + "=; Max-Age=0; Path=/" + domain;
    }
  }
}

export default function PrivacyControls({ publisher, messages }: { publisher: string; messages: Record<string,string> }) {
  const t = (key: string) => messages[key] || key;
  const fallback = useRef<HTMLDialogElement>(null);
  const path = usePathname().replace(/^\/(el|es)(?=\/|$)/, "") || "/";
  const [consent, setConsent] = useState(blocked);
  const [off, setOff] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const session = path === "/profile" || path === "/login" || /\/start\/?$/.test(path);
    let active = blocked;
    let closing = false;
    function sync() {
      if (closing) return;
      let next = blocked;
      try {
        const disabled = !!localStorage.getItem(optOutKey);
        setOff(disabled);
        if (!disabled && !session) next = permissionsFor(manager());
      } catch { /* No persistent preferences available. */ }
      if (active.google === next.google && active.vercel === next.vercel && active.ads === next.ads) return;
      // A loaded third-party library survives a React unmount.
      if ((active.google && !next.google) || (active.vercel && !next.vercel) || (active.ads && !next.ads)) {
        closing = true;
        clearTrackingCookies();
        window.location.reload();
        return;
      }
      if (next.google || next.vercel || next.ads) trackingStarted = true;
      active = next;
      setConsent(next);
    }
    function withdraw() {
      clearTrackingCookies();
      try { localStorage.setItem(optOutKey, "1"); } catch { /* blocked storage */ }
      sync();
    }
    sync();
    // The CMP initializes asynchronously and can save changes inside its iframe.
    const timer = window.setInterval(sync, 1000);
    window.addEventListener("sp_consent_withdrawn", withdraw);
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      clearInterval(timer);
      window.removeEventListener("sp_consent_withdrawn", withdraw);
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, [path]);

  function toggle() {
    try {
      if (off) {
        localStorage.removeItem(optOutKey);
        setOff(false);
        setMessage(t("Using your saved cookie settings again."));
      } else {
        localStorage.setItem(optOutKey, "1");
        setOff(true);
        clearTrackingCookies();
        setMessage(t("Optional tracking is off in this browser."));
        if (consent.ads || consent.google || consent.vercel) window.location.reload();
      }
    } catch {
      setMessage(t("This browser blocks preference storage. Optional tracking stays off."));
    }
  }

  function preferences() {
    setMessage("");
    fallback.current?.close();
    if (!openSettings(manager())) fallback.current?.showModal();
  }

  const toggleLabel = off ? t("Use saved cookie choices again") : t("Turn off optional tracking");

  return (
    <>
      <button type="button" onClick={preferences}>{t("Cookie settings")}</button>
      <button type="button" onClick={toggle}>{toggleLabel}</button>
      {message && <span role="status">{message}</span>}
      <dialog ref={fallback} aria-labelledby="cookie-title"
        className="m-auto w-[min(90vw,26rem)] rounded-2xl border border-white/15 bg-[#151d28] p-6 text-left text-sm leading-relaxed text-white backdrop:bg-black/70">
        <h2 id="cookie-title" className="text-xl font-semibold">{t("Cookie settings")}</h2>
        <p className="my-4">{t("Secure Privacy couldn’t open its settings. You can still control optional tracking in this browser.")}</p>
        <p role="status">{message || (off ? t("Optional tracking is off.") : t("Analytics and ads require your consent."))}</p>
        <div className="mt-5 flex flex-wrap gap-4">
          <button type="button" className="w-full rounded-lg bg-purple-200 p-3 text-slate-950" onClick={toggle}>{toggleLabel}</button>
          <button type="button" className="underline" onClick={preferences}>{t("Retry settings")}</button>
          <button type="button" className="ml-auto" onClick={() => fallback.current?.close()}>{t("Close")}</button>
        </div>
      </dialog>
      {path !== "/profile" && path !== "/login" && !path.endsWith("/start") && (
        <>
          {consent.google && <GoogleAnalytics gaId="G-CQHQEWRYQW" />}
          {consent.vercel && <Analytics />}
          {consent.ads && <Script async crossOrigin="anonymous" strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`} />}
        </>
      )}
    </>
  );
}
