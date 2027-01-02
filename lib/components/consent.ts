import { withoutLocale } from "../i18n/languages.mjs";
export type Choices = { google: boolean; vercel: boolean; ads: boolean; counts: boolean };
export const blocked: Choices = { google: false, vercel: false, ads: false, counts: false };
export const key = "mindprofile:consent:v1";
export const oldOptOut = "mindprofile:optional-off";
export const lifetime = 180 * 24 * 60 * 60 * 1000;

// No certified CMP. Suppress AdSense in the EEA, UK and Switzerland.
const restricted = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB UK CH AX GF GP MQ RE YT MF IC EA EU EZ UN".split(" "));
export function canOfferAds(country: string | null) {
  return !!country && /^[A-Z]{2}$/.test(country) && !restricted.has(country)
    && new Intl.DisplayNames("en", { type: "region", fallback: "none" }).of(country) !== undefined
    && country !== "ZZ";
}

export function readConsent(storage: Storage, now = Date.now(), premium: boolean | "offer" | "traffic" | "puzzle" = false) {
  try {
    if (storage.getItem(oldOptOut)) return { ...blocked, expires: Infinity };
    const value = JSON.parse(storage.getItem(key) ?? "null");
    if (!value || !Number.isSafeInteger(value.expires) || value.expires <= now ||
        value.expires > now + lifetime || typeof value.google !== "boolean" ||
        typeof value.vercel !== "boolean" || typeof value.ads !== "boolean") return null;
    const permitted = premium === "traffic" ? value.trafficCounts === true :
      premium === "puzzle" ? value.puzzleCounts === true :
      premium === "offer" ? value.offerCounts === true && value.premiumCounts === true : !premium || value.premiumCounts === true;
    return { google: value.google, vercel: value.vercel, ads: value.ads, counts: value.counts === true && permitted, expires: Number(value.expires) };
  } catch { return null; }
}

export function writeConsent(storage: Storage, choices: Choices) {
  // A failed update must not leave the previous grant in storage.
  storage.removeItem(key);
  storage.setItem(key, JSON.stringify({ ...choices, trafficCounts: choices.counts, puzzleCounts: choices.counts, premiumCounts: choices.counts, offerCounts: choices.counts, expires: Date.now() + lifetime }));
  storage.removeItem(oldOptOut);
}

export function privatePage(path: string) {
  return withoutLocale(path).startsWith("/puzzles/") || /\/(login|profile|start|insights)\/?$/.test(path);
}

// A route prefix alone cannot distinguish a real article from a 404.
export function adContent(path: string, published: string | undefined) {
  if (published !== path || privatePage(path)) return false;
  const route = withoutLocale(path);
  return route === "/science" || /^\/guides\/[a-z0-9-]+$/.test(route);
}
