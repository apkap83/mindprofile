import { counter, type Category, type Stage, type OfferStage, type PuzzleStage, type PremiumStage } from "./counts";
import { readConsent } from "./components/consent";

function allowed(premium: boolean | "offer" | "puzzle" = false) {
  try { return readConsent(window.localStorage, Date.now(), premium)?.counts === true; }
  catch { return false; }
}

function send(category: Category, stage: Stage) {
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
}

export const measurement = counter(allowed, send);

export function measurePremium(stage: PremiumStage) {
  if (allowed(true)) send("big-five", stage);
}

export function measureOffer(stage: OfferStage) {
  if (!allowed("offer")) return false;
  send("big-five", stage);
  return true;
}

export function measurePuzzle(stage: PuzzleStage) {
  if (!allowed("puzzle")) return false;
  send("cognitive", stage);
  return true;
}
