import { locales } from "./i18n/languages.mjs";
const categories = ["quiz", "big-five", "short", "cognitive"] as const;
const stages = ["start", "finish", "save"] as const;

export type Category = typeof categories[number];
const premiumStages = ["checkout", "paid-return"] as const;
const offerStages = ["guest-view", "guest-click", "offer-view", "offer-click"] as const;
export type OfferStage = typeof offerStages[number];
export type PremiumStage = typeof premiumStages[number];
const puzzleStages = ["visit", "play-view", "preview", "daily-start", "daily-finish", "practice-start", "practice-finish", "start", "finish"] as const;
export type PuzzleStage = typeof puzzleStages[number];
export type Stage = PuzzleStage | typeof stages[number] | PremiumStage | OfferStage;
type Count = { category: Category; stage: Stage; locale: typeof locales[number] };

export function validCount(value: unknown): value is Count {
  if (!value || typeof value !== "object" || Object.keys(value).length !== 3) return false;
  const row = value as Count;
  if (!categories.includes(row.category) || !locales.includes(row.locale)) return false;
  if (row.category === "cognitive") return puzzleStages.some(stage => stage === row.stage);
  return stages.some(stage => stage === row.stage) ||
    (row.category === "big-five" && [...premiumStages, ...offerStages].some(stage => stage === row.stage));
}

// One in-memory attempt per tab. Review and retry can remount a report.
export function counter(allowed: () => boolean, send: (category: Category, stage: Stage) => void) {
  let attempt: { category: Category; finished: boolean; saved: boolean } | undefined;
  function permitted() {
    if (allowed()) return true;
    attempt = undefined;
    return false;
  }
  return {
    reset() { attempt = undefined; },
    start(category: Category) {
      if (!permitted()) return;
      attempt = { category, finished: false, saved: false };
      send(category, "start");
    },
    finish(category: Category) {
      if (!permitted() || !attempt || attempt.category !== category) return;
      const current = attempt;
      if (!current.finished) {
        current.finished = true;
        send(category, "finish");
      }
      return () => {
        if (attempt !== current || current.saved || !permitted()) return;
        current.saved = true;
        send(category, "save");
      };
    },
  };
}
