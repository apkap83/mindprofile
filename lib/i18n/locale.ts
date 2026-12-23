export const languages = { en: "🇬🇧 English", el: "🇬🇷 Ελληνικά", es: "🇪🇸 Español" };
export type Locale = keyof typeof languages;
export function localeOf(value?: string | null): Locale {
  return value === "el" || value === "es" ? value : "en";
}
export function localPath(locale: Locale, path: string) {
  return locale === "en" ? path : "/" + locale + (path === "/" ? "" : path);
}
export function alternates(path: string, locale: Locale = "en") {
  return {
    canonical: localPath(locale, path),
    languages: { en: path, el: localPath("el", path), es: localPath("es", path), "x-default": path },
  };
}
