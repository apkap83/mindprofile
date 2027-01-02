"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { measurePage, measurement } from "@/lib/measurement";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { adContent, blocked, privatePage, readConsent, writeConsent, type Choices } from "./consent";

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

type Props = {
  publisher: string;
  messages: Record<string, string>;
  privacyUrl: string;
  offerAds: boolean;
};

export default function PrivacyControls({ publisher, messages, privacyUrl, offerAds }: Props) {
  const t = (key: string) => messages[key] || key;
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const [inventory, setInventory] = useState<string>();
  const [choices, setChoices] = useState(blocked);
  const [draft, setDraft] = useState(blocked);
  const [prompt, setPrompt] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const active = useRef(blocked);

  useEffect(() => {
    let counted=false;
    function visible() {
      if (!counted && document.visibilityState==="visible") counted=measurePage(path);
    }
    let timer: number;
    function sync() {
      clearTimeout(timer);
      let saved = null;
      try {
        saved = readConsent(window.localStorage);
      } catch { /* No access to browser storage. */ }
      const published = document.querySelector<HTMLElement>("[data-published-page]")?.dataset.publishedPage;
      setInventory(adContent(path, published) ? path : undefined);
      setPrompt(!saved);
      const next = saved ? { google: saved.google, vercel: saved.vercel, ads: offerAds && saved.ads, counts: saved.counts } : blocked;
      if (!next.counts || !privatePage(path)) measurement.reset();
      setChoices(next);
      if (!next.counts) { try { localStorage.removeItem("mindprofile:visit-day"); } catch {} }
      visible();
      if (saved && Number.isFinite(saved.expires)) {
        timer = window.setTimeout(sync, Math.max(1, Math.min(2147483647, saved.expires - Date.now())));
      }
    }
    sync();
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    window.addEventListener("mp-consent", sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("mp-consent", sync);
    };
  }, [offerAds, path]);

  const allowed = useMemo(() => privatePage(path) ? blocked : {
    ...choices, ads: offerAds && choices.ads && inventory === path,
  }, [path, choices, offerAds, inventory]);
  useEffect(() => {
    const previous = active.current;
    active.current = allowed;
    if (allowed.google || allowed.vercel || allowed.ads) trackingStarted = true;
    if ((previous.google && !allowed.google) || (previous.vercel && !allowed.vercel) ||
        (previous.ads && !allowed.ads)) {
      if (!privatePage(path) && (!choices.google || !choices.ads)) clearTrackingCookies();
      window.location.reload();
    }
  }, [allowed, choices, path]);

  function save(next: Choices) {
    dialog.current?.close();
    if (!next.google || !next.ads) clearTrackingCookies();
    try {
      writeConsent(window.localStorage, next);
      setUnavailable(false);
      setDismissed(false);
      window.dispatchEvent(new Event("mp-consent"));
    } catch {
      measurement.reset();
      setChoices(blocked);
      setUnavailable(true);
      setDismissed(true);
    }
  }

  function settings() {
    setDraft(choices);
    dialog.current?.showModal();
  }

  const services = [
    ["counts", "MindProfile", "Count puzzle visits and plays, test starts, completions, saves, Premium button views and clicks, Stripe redirects and paid returns without answers or scores."],
    ["google", "Google Analytics", "Measure visits and how people use the site."],
    ["vercel", "Vercel Web Analytics", "Count page views and referral sources."],
    ...(offerAds ? [["ads", "Google AdSense", "Show and measure advertising."] as const] : []),
  ] as const;
  const accept = () => save({ google: true, vercel: true, ads: offerAds, counts: true });
  return (
    <>
      <button type="button" onClick={settings}>{t("Cookie settings")}</button>
      {prompt && !dismissed && (
        <aside className="cookie-banner" aria-labelledby="cookie-heading">
          <div>
            <h2 id="cookie-heading">{t("Your privacy choices")}</h2>
            <p>{t(offerAds
              ? "We use essential cookies to run this site. With your permission, we also use analytics and advertising."
              : "We use essential cookies to run this site. With your permission, we also measure how people use it.")}{" "}
              {t("Optional counts cover puzzle visits and plays, tests, saves, Premium button views and clicks, Stripe redirects and returns after payment.")}{" "}
              {t("Optional counts include page sections, referral type, country, screen size, return visits, puzzle plays and sharing actions. We store the last visit date locally.")}{" "}
              <a href={privacyUrl}>{t("Learn more")}</a>
            </p>
          </div>
          <div className="cookie-actions">
            <button type="button" onClick={settings}>{t("Customize")}</button>
            <button type="button" onClick={() => save(blocked)}>{t("Reject all")}</button>
            <button type="button" onClick={accept}>{t("Accept all")}</button>
          </div>
        </aside>
      )}
      {unavailable && <p className="cookie-alert" role="status">{t("This browser blocks preference storage. Optional tracking stays off.")}
        <button type="button" onClick={() => setUnavailable(false)}>{t("Close")}</button>
      </p>}
      <dialog className="cookie-panel" ref={dialog} aria-labelledby="cookie-title">
        <div className="cookie-line">
          <h2 id="cookie-title">{t("Cookie settings")}</h2>
          <button type="button" aria-label={t("Close")} onClick={() => dialog.current?.close()}>×</button>
        </div>
        <p>{t("Essential storage keeps you signed in and remembers your preferences. Optional services are off until you choose them.")}{" "}
          <a href={privacyUrl} onClick={() => dialog.current?.close()}>{t("Learn more")}</a>
        </p>
        {services.map(([id, name, detail]) => (
          <label className="cookie-line" key={id}>
            <span><strong>{name}</strong><small>{t(detail)} {id==="counts" && t("Optional counts include page sections, referral type, country, screen size, return visits, puzzle plays and sharing actions. We store the last visit date locally.")}</small></span>
            <input type="checkbox" checked={draft[id]}
              onChange={event => setDraft({ ...draft, [id]: event.target.checked })} />
          </label>
        ))}
        <p>{t("Change your choices anytime in the footer.")}</p>
        <div className="cookie-actions">
          <button type="button" onClick={() => save(blocked)}>{t("Reject all")}</button>
          <button type="button" onClick={() => save(draft)}>{t("Save choices")}</button>
        </div>
      </dialog>
      {allowed.google && <GoogleAnalytics gaId="G-CQHQEWRYQW" />}
      {allowed.vercel && <Analytics />}
      {allowed.ads && offerAds && <Script async crossOrigin="anonymous" strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`} />}
    </>
  );
}
