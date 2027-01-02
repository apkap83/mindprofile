import { NextResponse, userAgent, type NextRequest } from "next/server.js";
import { localeOf, locales, withoutLocale } from "./lib/i18n/languages.mjs";

type Locale = typeof locales[number];

const countryLanguages: Record<string, Locale> = {
  DE: "de", AT: "de", LI: "de",
  GR: "el", CY: "el",
  FR: "fr", MC: "fr",
  BR: "pt-BR",
  ES: "es", AR: "es", BO: "es", CL: "es", CO: "es", CR: "es", CU: "es",
  DO: "es", EC: "es", GQ: "es", GT: "es", HN: "es", MX: "es", NI: "es",
  PA: "es", PE: "es", PR: "es", PY: "es", SV: "es", UY: "es", VE: "es",
};

function browserLanguage(header: string): Locale {
  let best: Locale = "en";
  let weight = 0;
  for (const entry of header.toLowerCase().split(",")) {
    const [tag, quality] = entry.trim().split(/\s*;\s*q=/);
    const q = quality === undefined ? 1 : Number(quality);
    const code = tag.split("-")[0];
    const supported = locales.find(lang => lang.split("-")[0] === code);
    if (supported && q > weight && q <= 1) {
      best = supported;
      weight = q;
    }
  }
  return best;
}

function homepageLanguage(request: NextRequest): Locale {
  const preference = request.cookies.get("mp_language")?.value;
  const saved = locales.find(code => code === preference);
  if (saved) return saved;

  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "";
  if (["CH", "BE", "CA"].includes(country)) {
    return browserLanguage(request.headers.get("accept-language") ?? "");
  }
  return countryLanguages[country] ?? "en";
}

export function proxy(request: NextRequest) {
  const { hostname, pathname, search } = request.nextUrl;
  // Start OAuth on the same origin that receives the callback and session cookie.
  if ((request.method === "GET" || request.method === "HEAD") &&
      (hostname.endsWith(".vercel.app") || hostname === "www.mindprofile.io") &&
      withoutLocale(pathname) === "/login" &&
      process.env.BETTER_AUTH_URL?.replace(/\/$/, "") === "https://mindprofile.io") {
    const url = new URL("https://mindprofile.io");
    url.pathname = pathname;
    url.search = search;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  // Only choose a language on entry. Keep internal links and explicit URLs stable.
  if (pathname === "/" && request.method === "GET" &&
      request.headers.get("sec-fetch-site") !== "same-origin" &&
      !userAgent(request).isBot) {
    const language = homepageLanguage(request);
    if (language !== "en") {
      const url = request.nextUrl.clone();
      url.pathname = "/" + language;
      const response = NextResponse.redirect(url, 307);
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
  }
  const headers = new Headers(request.headers);
  headers.set("x-mp-locale", localeOf(pathname.split("/")[1]));
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!api/|_next/|.*\\..*).*)"] };
