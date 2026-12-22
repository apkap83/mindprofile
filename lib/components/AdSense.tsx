"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { blocked, permissionsFor, type PrivacyManager } from "./consent";

type PrivacyWindow = Window & { sp?: PrivacyManager };
const manager = () => (window as PrivacyWindow).sp;
const optOutKey = "mindprofile:optional-off";

function clearTrackingCookies() {
  const names = document.cookie.split(";").map(c => c.trim().split("=")[0]);
  for (const name of names.filter(n => /^(_ga($|_)|_gid$|_gat|_gcl_|__gads$|__gpi$|__eoi$)/.test(n))) {
    for (const domain of ["", "; Domain=mindprofile.io"]) {
      document.cookie = name + "=; Max-Age=0; Path=/" + domain;
    }
  }
}

export default function PrivacyControls({ publisher }: { publisher: string }) {
  const path = usePathname();
  const [consent, setConsent] = useState(blocked);
  const [off, setOff] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const session = /\/start\/?$/.test(path);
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
        setMessage("Using your saved cookie settings again.");
      } else {
        localStorage.setItem(optOutKey, "1");
        setOff(true);
        clearTrackingCookies();
        setMessage("Optional tracking is off in this browser.");
        if (consent.ads || consent.google || consent.vercel) window.location.reload();
      }
    } catch {
      setMessage("This browser blocks preference storage. Optional tracking stays off.");
    }
  }

  function preferences() {
    const cmp = manager();
    if (cmp?.openPreferenceCenter && cmp.spPrefCenterEnabled !== false) {
      cmp.openPreferenceCenter();
    } else if (cmp?.showCookieBanner) {
      cmp.showCookieBanner();
    } else {
      setMessage("Cookie settings are unavailable. Try reloading or turn off optional tracking here.");
    }
  }

  return (
    <>
      <button type="button" onClick={preferences}>Cookie settings</button>
      <button type="button" onClick={toggle}>
        {off ? "Use saved cookie choices again" : "Turn off optional tracking"}
      </button>
      {message && <span role="status">{message}</span>}
      {!path.endsWith("/start") && (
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
