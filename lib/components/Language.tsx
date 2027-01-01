"use client";
import { useEffect, useRef, useState } from "react";
import { languages, localPath, withoutLocale, type Locale } from "@/lib/i18n/locale";

const flags = { en: "🇬🇧", el: "🇬🇷", es: "🇪🇸", de: "🇩🇪", fr: "🇫🇷", "pt-BR": "🇧🇷" };

export default function Language({ locale, onOpen }: { locale: Locale; onOpen: () => void }) {
  const label = { en: "Language", el: "Γλώσσα", es: "Idioma", de: "Sprache", fr: "Langue", "pt-BR": "Idioma" }[locale];
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function choose(next: Locale) {
    close();
    if (next === locale) {
      rememberLanguage(next);
      return;
    }
    const url = new URL(window.location.href);
    if (url.pathname.endsWith("/start") && !confirm({
      de: "Wenn Sie die Sprache wechseln, beginnt der Test von vorn. Fortfahren?",
      fr: "Changer de langue relancera le test depuis le début. Continuer ?",
      "pt-BR": "Ao mudar de idioma, o teste vai recomeçar. Continuar?",
      en: "Changing language restarts this test. Continue?",
      el: "Η αλλαγή γλώσσας θα ξεκινήσει το τεστ από την αρχή. Συνέχεια;",
      es: "Cambiar el idioma reiniciará la prueba. ¿Continuar?",
    }[locale])) return;
    url.pathname = localPath(next, withoutLocale(url.pathname));
    rememberLanguage(next);
    window.location.assign(url.href);
  }

  return (
    <div className="language" ref={root}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") close();
      }}>
      <button type="button" ref={trigger} className="language-trigger"
        aria-label={label + ", " + languages[locale]}
        aria-expanded={open} onClick={() => { if (!open) onOpen(); setOpen(!open); }}>
        <span aria-hidden="true">{flags[locale]}</span>
        {locale.slice(0, 2).toUpperCase()}
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && (
        <div className="language-options" role="group" aria-label={label}>
          {(Object.keys(languages) as Locale[]).map(code => (
            <button type="button" key={code} lang={code} aria-pressed={code === locale}
              onClick={() => choose(code)}>
              <span aria-hidden="true">{flags[code]}</span>
              {languages[code]}
              {code === locale && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function rememberLanguage(next: Locale) {
  try {
    document.cookie = "mp_language=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax";
  } catch { /* The URL works without cookies. */ }
}
