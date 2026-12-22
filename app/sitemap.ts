import { quizzes } from "@/lib/components/catalog";
import { guides } from "./guides/data";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/science", "/assessments/big-five", "/quiz", "/guides", "/editorial-policy", "/about", "/contact", "/privacy-policy", "/terms-of-service",
    ...quizzes.map(q => q.href),
    ...guides.map(g => "/guides/" + g.slug),
  ];
  return paths.map(path => ({ url: "https://mindprofile.io" + path }));
}
