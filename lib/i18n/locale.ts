import { languages, locales } from "./languages.mjs";
export { languages, localeOf, withoutLocale } from "./languages.mjs";
export type Locale = keyof typeof languages;

export function localPath(locale: Locale, path: string) {
  return locale === "en" ? path : "/" + locale + (path === "/" ? "" : path);
}
export function alternates(path: string, locale: Locale = "en") {
  const urls = Object.fromEntries(locales.map(code => [code, localPath(code, path)])) as Record<Locale, string>;
  return {
    canonical: localPath(locale, path),
    languages: { ...urls, "x-default": path },
  };
}
