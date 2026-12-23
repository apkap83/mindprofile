"use client";
import { languages, localPath, localeOf, type Locale } from "@/lib/i18n/locale";

export default function Language({ locale }: { locale: Locale }) {
  const label = { en: "Language", el: "Γλώσσα", es: "Idioma" }[locale];
  return <select className="language" aria-label={label} value={locale} onChange={event => {
    const next = localeOf(event.target.value);
    const url = new URL(window.location.href);
    if (url.pathname.endsWith("/start") && !confirm({
      en: "Changing language restarts this test. Continue?",
      el: "Η αλλαγή γλώσσας θα ξεκινήσει το τεστ από την αρχή. Συνέχεια;",
      es: "Cambiar el idioma reiniciará la prueba. ¿Continuar?",
    }[locale])) return;
    url.pathname = localPath(next, url.pathname.replace(/^\/(el|es)(?=\/|$)/, "") || "/");
    try {
      document.cookie = "mp_language=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax";
    } catch { /* The URL works without cookies. */ }
    window.location.assign(url.href);
  }}>
    {Object.entries(languages).map(([code, name]) =>
      <option key={code} value={code} lang={code}>{name}</option>)}
  </select>;
}
