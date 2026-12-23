# Updating MindProfile translations

English uses the existing URLs. Greek and Spanish use /el and /es. Keep English pages and components as the source of truth. Edit el.json and es.json together, using English text as keys with whitespace collapsed. Missing entries retain English. Shared navigation, language selection and authentication emails have separate labels in chrome.ts, Language.tsx and app/api/auth/service.ts.

Run `pnpm run i18n` after source or dictionary edits during development. Installation, dev startup and the build also regenerate the ignored app/(translations) tree. Changes made inside that tree will be overwritten. Review generated output when introducing new route names, dynamic text, imports or technical strings that match dictionary keys. Update generate.mjs when adding a route prefix.

Run `node --experimental-strip-types --test lib/i18n/locales.test.mjs` after generation. Check both localizations on desktop and mobile, including sign-in callbacks and previously saved profiles. Switching languages reloads the current URL and restarts in-progress tests after confirmation.

The 50-item Big Five uses IPIP translations by [Maria Vakola](https://www.ipip.ori.org/Greek50-itemBigFiveFactorMarkers.htm) and [Rodrigo de Oliveira](https://www.ipip.ori.org/SpanishBig-FiveFactorMarkers.htm). Keep item ordering, scoring and saved identifiers stable. Other copy includes machine-assisted drafts using Argos translation models. Arrange native-language review, especially for legal copy and assessment wording. Scoring parity tests do not establish psychometric validity.
