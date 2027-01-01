import { localeOf, type alternates } from "./locale";

const locales = { en: "en_GB", el: "el_GR", es: "es_ES", de: "de_DE", "pt-BR": "pt_BR", fr: "fr_FR" };

export function publicMetadata(page: {
  title: string;
  description: string;
  alternates: ReturnType<typeof alternates>;
}) {
  const { title, description, alternates: { canonical, languages } } = page;
  const locale = locales[localeOf(canonical.split("/")[1])];
  const images = [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "MindProfile.io" }];
  // Use the same canonical path and translated copy as the visible page and JSON-LD.
  return {
    ...page,
    openGraph: {
      title, description, url: canonical, siteName: "MindProfile.io",
      images, locale, alternateLocale: Object.values(locales).filter(value => value !== locale),
      type: languages.en.startsWith("/guides/") ? "article" as const : "website" as const,
    },
    twitter: { card: "summary_large_image" as const, title, description, images },
  };
}
