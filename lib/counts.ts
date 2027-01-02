import { locales } from "./i18n/languages.mjs";
const categories = ["quiz", "big-five", "short", "cognitive", "traffic"] as const;
const stages = ["start", "finish", "save"] as const;

export type Category = typeof categories[number];
const premiumStages = ["checkout", "paid-return"] as const;
const offerStages = ["guest-view", "guest-click", "offer-view", "offer-click"] as const;
export type OfferStage = typeof offerStages[number];
export type PremiumStage = typeof premiumStages[number];
const puzzleStages = ["visit", "play-view", "preview", "daily-start", "daily-finish", "practice-start", "practice-finish", "start", "finish"] as const;
export type PuzzleStage = typeof puzzleStages[number];
export type TrafficStage = "invite-open" | "invite-view" | `deck-${number}` | `${string}:${string}:${string}:${string}`;
export type Stage = TrafficStage | PuzzleStage | typeof stages[number] | PremiumStage | OfferStage;
type Count = { category: Category; stage: Stage; locale: typeof locales[number] };

export function validCount(value: unknown): value is Count {
  if (!value || typeof value !== "object" || Object.keys(value).length !== 3) return false;
  const row = value as Count;
  if (!categories.includes(row.category) || !locales.includes(row.locale)) return false;
  if (row.category === "traffic") return typeof row.stage==="string" &&
    (/^(invite-open|invite-view|deck-([0-9]|10))$/.test(row.stage) || trafficDimensions(row.stage,null).length>0);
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

// Store only separate daily dimensions, never combinations of visitor attributes.
export function trafficDimensions(stage:string,country:string|null) {
  const match=/^(home|library|daily|puzzles|guides|tests|quizzes|science):(search|social|referral|direct|internal):(small|medium|large):(first|return|repeat)$/.exec(stage);
  if (!match) return [];
  const [,page,source,screen,visit]=match;
  const region=country && /^[A-Z]{2}$/.test(country) ? country : "unknown";
  return ["page-"+page,"screen-"+screen,"country-"+region,
    ...(source==="internal" ? [] : ["entry-"+page,"source-"+source]),
    ...(visit==="repeat" ? [] : ["browser-"+visit])];
}
