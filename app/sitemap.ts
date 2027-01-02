import { categories, categoryPath } from "./puzzles/catalog";
import { locales } from "@/lib/i18n/languages.mjs";
import { alternates } from "@/lib/i18n/locale";
import { facets } from "./assessments/facets";
import { quizzes } from "@/lib/components/catalog";
import { allGuides } from "./guides/data";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/science", "/assessments", "/assessments/big-five", "/assessments/cognitive", "/quiz", "/guides", "/editorial-policy", "/about", "/contact", "/privacy-policy", "/terms-of-service",
    ...categories.map(({ slug }) => categoryPath(slug)),
    ...facets.map(f => "/assessments/" + f.slug),
    ...quizzes.map(q => q.href),
    ...allGuides.map(g => "/guides/" + g.slug),
  ];
  return paths.flatMap(path => {
    const { languages } = alternates(path);
    const urls = Object.fromEntries(Object.entries(languages).map(([key, url]) => [key, "https://mindprofile.io" + url]));
    return locales.map(key => ({ url: urls[key], alternates: { languages: urls } }));
  });
}
