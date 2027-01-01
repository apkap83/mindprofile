import type { Locale } from "./locale";
import el from "./el.json";
import es from "./es.json";

export function copy(locale: Locale, key: string) {
  const messages: Record<string, string> = locale === "el" ? el : locale === "es" ? es : {};
  return messages[key] || key;
}

const cookieKeys = [
  "Cookie settings",
  "Close",
  "Your privacy choices",
  "We use essential cookies to run this site. With your permission, we also use analytics and advertising.",
  "We use essential cookies to run this site. With your permission, we also measure how people use it.",
  "Learn more",
  "Count test starts, completions, saves, Premium button views and clicks, Stripe redirects and paid returns without answers or scores.",
  "Optional counts cover tests, saves, Premium button views and clicks, Stripe redirects and returns after payment.",
  "Customize",
  "Reject all",
  "Accept all",
  "Save choices",
  "This browser blocks preference storage. Optional tracking stays off.",
  "Essential storage keeps you signed in and remembers your preferences. Optional services are off until you choose them.",
  "Measure visits and how people use the site.",
  "Count page views and referral sources.",
  "Show and measure advertising.",
  "Change your choices anytime in the footer."
];

export function cookieMessages(locale: Locale) {
  return Object.fromEntries(cookieKeys.map(key => [key, copy(locale, key)]));
}
