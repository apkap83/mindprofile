import { withoutLocale } from "./i18n/languages.mjs";

export function pageGroup(path:string) {
  const route=withoutLocale(path);
  if (route==="/") return "home";
  if (route==="/assessments/cognitive") return "library";
  if (route==="/puzzles/daily") return "daily";
  if (route==="/science") return "science";
  if (route.endsWith("/start")) return null;
  const section=/^\/(puzzles|guides|assessments|quiz)(?:\/[a-z0-9-]+)?$/.exec(route)?.[1];
  return section==="assessments" ? "tests" : section==="quiz" ? "quizzes" : section;
}

export function sourceGroup(referrer:string,origin:string) {
  if (!referrer) return "direct";
  try {
    const url=new URL(referrer);
    if (url.origin===origin) return "internal";
    if (/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com|ecosia\.org)$/.test(url.hostname)) return "search";
    if (/(^|\.)(facebook\.com|instagram\.com|t\.co|x\.com|reddit\.com|linkedin\.com|whatsapp\.com|tiktok\.com)$/.test(url.hostname)) return "social";
  } catch { return "direct"; }
  return "referral";
}
