// Codes are shared by public URLs, HTML, checkout, event counts and the build.
export const languages = {
  en: "English", el: "Ελληνικά", es: "Español",
  de: "Deutsch", "pt-BR": "Português (Brasil)", fr: "Français",
};

export const locales = /** @type {(keyof typeof languages)[]} */ (Object.keys(languages));
export const translations = locales.filter(code => code !== "en");

export function localeOf(/** @type {string | null | undefined} */ value = undefined) {
  return locales.find(code => code === value) ?? "en";
}

export function withoutLocale(/** @type {string} */ path) {
  const code = localeOf(path.split("/")[1]);
  return code === "en" ? path : path.slice(code.length + 1) || "/";
}
