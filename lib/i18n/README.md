# Updating MindProfile translations

English uses the existing URLs. Greek, Spanish, German, Brazilian Portuguese and French use /el, /es, /de, /pt-BR and /fr. Keep English pages and components as the source of truth. Edit all five locale JSON files together, using English text as keys with whitespace collapsed. Missing entries retain English. Shared navigation, language selection and authentication emails have separate labels in chrome.ts, Language.tsx and app/api/auth/service.ts.

Run `pnpm run i18n` after source or dictionary edits during development. Installation, dev startup and the build also regenerate the ignored app/(translations) tree. Changes made inside that tree will be overwritten. Review generated output when introducing new route names, dynamic text, imports or technical strings that match dictionary keys. Register new locales in languages.mjs.

Run `node --experimental-strip-types --test lib/i18n/locales.test.mjs` after generation. Check all localizations on desktop and mobile, including sign-in callbacks and previously saved profiles. Switching languages reloads the current URL and restarts in-progress tests after confirmation.

The Greek and Spanish versions of the 50-item Big Five use IPIP translations by [Maria Vakola](https://www.ipip.ori.org/Greek50-itemBigFiveFactorMarkers.htm) and [Rodrigo de Oliveira](https://www.ipip.ori.org/SpanishBig-FiveFactorMarkers.htm). Keep item ordering, scoring and saved identifiers stable. German, Brazilian Portuguese and French assessment statements are MindProfile adaptations of the English items. Other copy includes machine-assisted drafts using Argos translation models. Arrange native-language review, especially for legal copy and assessment wording. Scoring parity tests do not establish psychometric validity.

## Search checks

With the production server running locally, run `node lib/i18n/check-search.mjs http://localhost:3000`. The check reads the sitemap, visits every public URL and checks internal links, metadata, structured data and the noindex routes. It does not measure indexing or rankings.

For optional Google Search Console URL-prefix verification, set `GOOGLE_SITE_VERIFICATION` to the content value of the HTML tag supplied by Google and redeploy. Keep it configured after verification. Existing DNS verification needs no change. Submit https://mindprofile.io/sitemap.xml once and monitor impressions, clicks and test landing pages by country and language path.
