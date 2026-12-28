const categories = ["quiz", "big-five", "short"] as const;
const stages = ["start", "finish", "save"] as const;
const locales = ["en", "el", "es"] as const;
export type Category = typeof categories[number];
type Stage = typeof stages[number];
type Count = { category: Category; stage: Stage; locale: typeof locales[number] };

export function validCount(value: unknown): value is Count {
  if (!value || typeof value !== "object" || Object.keys(value).length !== 3) return false;
  const row = value as Count;
  return categories.includes(row.category) && stages.includes(row.stage) && locales.includes(row.locale);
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
