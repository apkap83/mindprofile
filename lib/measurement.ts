import { counter } from "./counts";
import { readConsent } from "./components/consent";

export const measurement = counter(() => {
  try { return readConsent(window.localStorage)?.counts === true; }
  catch { return false; }
}, (category, stage) => {
  // Never send the page URL, answers, identifiers or session cookies.
  try {
    void fetch("/api/counts", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer",
      // With no-referrer, same-origin mode can send Origin: null. Keep the API origin check.
      mode: "cors", redirect: "error", keepalive: true,
      headers: { "Content-Type": "application/json", "X-MP-Counts": "opt-in" },
      body: JSON.stringify({ category, stage, locale: document.documentElement.lang }),
    }).catch(() => {});
  } catch { /* Measurement must never interrupt a test or a save. */ }
});
