import type { Category, Stage } from "@/lib/counts";

export function isOwner(owner: string | undefined, user?: { email: string; emailVerified: boolean }) {
  const email = owner?.trim().toLowerCase();
  return !!email && user?.emailVerified === true && user.email.toLowerCase() === email;
}

export const periods = [1, 7, 28, 90];
export const languages = { en: "English", el: "Greek", es: "Spanish", de: "German", "pt-BR": "Brazilian Portuguese", fr: "French" };
const dayMs = 86400000;
export const iso = (date: Date) => date.toISOString().slice(0, 10);

export function filters(query: Record<string, string | string[] | undefined>, now = new Date()) {
  const days = periods.find(n => String(n) === query.days) ?? 28;
  const locale = typeof query.lang === "string" && Object.hasOwn(languages, query.lang) ? query.lang : undefined;
  const today = Date.parse(iso(now));
  const start = new Date(today - (days === 1 ? 0 : days) * dayMs);
  const end = new Date(+start + days * dayMs);
  const previous = new Date(+start - days * dayMs);
  const dates = Array.from({ length: days }, (_, i) => iso(new Date(+start + i * dayMs)));
  return { days, locale, start, end, previous, dates };
}

type Row = { category: string; stage: string; day: Date; total: number };
export function totals(rows: Row[], category: Category = "big-five") {
  const counts = new Map<string, number>();
  for (const row of rows) {
    if (row.category === category) counts.set(row.stage, (counts.get(row.stage) ?? 0) + row.total);
  }
  return (stage: Stage) => counts.get(stage) ?? 0;
}

export function ratio(n: number, d: number) {
  return d ? (100 * n / d).toFixed(1) + "%" : "—";
}

export const comparisons = [
  ["Test completion", "First answers", "Results shown", "start", "finish"],
  ["Result saves", "Results shown", "Successful saves", "finish", "save"],
  ["Guest sign-in", "Button views", "Sign-in clicks", "guest-view", "guest-click"],
  ["Premium offer", "Button views", "Buy clicks", "offer-view", "offer-click"],
  ["Stripe return", "Live redirects", "Paid returns", "checkout", "paid-return"],
] as const;

export function nextCheck(count: ReturnType<typeof totals>) {
  if (!count("start") && !count("guest-view") && !count("offer-view") && !count("checkout"))
    return "No recorded starts or offers. Check traffic and consent coverage before drawing conclusions about demand.";
  if (count("checkout") && !count("paid-return"))
    return "Stripe redirects were recorded without a paid return. Check live payments in Stripe first. Buyers can close the tab after paying.";
  if (count("offer-click") && !count("checkout"))
    return "Buy clicks were recorded without a live redirect. Check the checkout flow and server logs for errors.";
  if (count("offer-view") && !count("offer-click"))
    return "The purchase button appeared but received no recorded clicks. Review the report preview and price on mobile.";
  if (count("guest-click") && !count("offer-view"))
    return "Guests clicked to sign in, but no purchase button views were recorded. Check the return to Premium after sign-in.";
  if (count("guest-view") && !count("guest-click"))
    return "Guests saw the sign-in option without clicking. Check whether the page explains why an account is needed.";
  if (count("finish") && !count("guest-view") && !count("offer-view"))
    return "Results were displayed without recorded Premium views. Check button visibility and whether consent covered offer events.";
  if (count("start") && !count("finish"))
    return "Starts were recorded without completions. Try finishing the assessment on a phone and check the navigation between steps.";
  return "Compare the event ratios with the previous period. Check the underlying counts before acting on a change in a small sample.";
}

export const puzzleModes = [
  ["Daily challenge", "daily-start", "daily-finish"],
  ["Library practice", "practice-start", "practice-finish"],
  ["Classic · 15 puzzles", "start", "finish"],
] as const;

export function puzzleActivity(rows: Row[]) {
  const get = totals(rows, "cognitive");
  return {
    visits: get("visit"), screens: get("play-view"), previews: get("preview"),
    starts: puzzleModes.reduce((n, [,start]) => n + get(start), 0),
    finishes: puzzleModes.reduce((n, [,,finish]) => n + get(finish), 0),
    get,
  };
}
