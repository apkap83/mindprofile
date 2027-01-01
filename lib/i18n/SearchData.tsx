import { locales } from "./languages.mjs";
import { localeOf, localPath, type Locale } from "./locale";

const origin = "https://mindprofile.io";
const organization = {
  "@type": "Organization", "@id": origin + "/#organization",
  name: "MindProfile.io", url: origin + "/",
};
const sections: Record<string, Record<Locale, string>> = {
  guides: { en: "Guides", el: "Οδηγοί", es: "Guías", de: "Ratgeber", "pt-BR": "Guias", fr: "Guides" },
  quiz: { en: "Quizzes", el: "Κουίζ", es: "Cuestionarios", de: "Quiz", "pt-BR": "Quizzes", fr: "Quiz" },
  assessments: { en: "Assessments", el: "Αξιολογήσεις", es: "Evaluaciones", de: "Tests", "pt-BR": "Testes", fr: "Tests" },
};

type PageInfo = {
  title: string;
  description: string;
  alternates: { canonical: string; languages: { en: string } };
};

export default function SearchData({ page, citation }: { page: PageInfo; citation?: string }) {
  const { canonical, languages } = page.alternates;
  const locale = localeOf(canonical.split("/")[1]);
  const [, section, slug] = languages.en.split("/");
  const name = page.title.replace(/ \| MindProfile\.io$/, "");
  const url = origin + canonical;
  const home = languages.en === "/";
  const article = section === "guides" && slug;
  const trail = [
    { name: "MindProfile.io", item: origin + localPath(locale, "/") },
    ...(slug && sections[section] ? [{
      name: sections[section][locale], item: origin + localPath(locale, "/" + section),
    }] : []),
    { name, item: url },
  ];
  const graph = [
    ...(home ? [organization, {
      "@type": "WebSite", "@id": origin + "/#website", name: "MindProfile.io",
      url: origin + "/", inLanguage: locales, publisher: organization,
    }] : [{
      "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
      itemListElement: trail.map((step, index) => ({
        "@type": "ListItem", position: index + 1, ...step,
      })),
    }]),
    {
      "@type": "WebPage", "@id": url + "#page", name, description: page.description,
      url, inLanguage: locale, isPartOf: { "@id": origin + "/#website" },
      ...(article && { mainEntity: { "@id": url + "#article" } }),
      ...(!home && { breadcrumb: { "@id": url + "#breadcrumbs" } }),
    },
    ...(article ? [{
      "@type": "Article", "@id": url + "#article", citation, isAccessibleForFree: true, headline: name, description: page.description,
      mainEntityOfPage: { "@id": url + "#page" }, inLanguage: locale,
      author: organization, publisher: organization, url,
    }] : []),
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return <script data-published-page={canonical} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
