import type { Locale } from "./locale";
import el from "./el.json";
import es from "./es.json";

export function copy(locale: Locale, key: string) {
  const messages: Record<string, string> = locale === "el" ? el : locale === "es" ? es : {};
  return messages[key] || key;
}

const cookieKeys = [
  "Using your saved cookie settings again.",
  "Optional tracking is off in this browser.",
  "This browser blocks preference storage. Optional tracking stays off.",
  "Use saved cookie choices again",
  "Turn off optional tracking",
  "Optional tracking is off.",
  "Analytics and ads require your consent.",
  "Cookie settings",
  "Secure Privacy couldn’t open its settings. You can still control optional tracking in this browser.",
  "Retry settings",
  "Close"
];

export function cookieMessages(locale: Locale) {
  return Object.fromEntries(cookieKeys.map(key => [key, copy(locale, key)]));
}
