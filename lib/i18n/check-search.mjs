import { localeOf, locales, translations } from "./languages.mjs";
// Run against a local production build with node lib/i18n/check-search.mjs http://localhost:3000
import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const origin = "https://mindprofile.io";
async function read(path) {
  const res = await fetch(new URL(path, base), { headers: { "User-Agent": "Googlebot" }, redirect: "manual" });
  assert.equal(res.status, 200, path);
  return res.text();
}

const sitemap = await read("/sitemap.xml");
const entries = new Map([...sitemap.matchAll(/<url>\s*<loc>(.*?)<\/loc>([\s\S]*?)<\/url>/g)].map(([,url,links]) => [url, links]));
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
assert.ok(paths.includes("/assessments/big-five"));
assert.equal(new Set(paths).size, paths.length);
const seller = (await read("/ads.txt")).trim().match(/^google\.com, (pub-\d{16}), DIRECT, f08c47fec0942fa0$/);
assert.ok(seller);
const extra = paths.filter(p => /\/(quiz|assessments)\//.test(p)).map(p => p + "/start");
for (const prefix of ["", ...translations.map(l => "/" + l)]) extra.push(prefix + "/login", prefix + "/profile", prefix + "/assessments/big-five/sample");
const routes = new Set([...paths, ...extra]);
const titles = new Set();
const descriptions = new Set();
const incoming = new Set();
for (const path of routes) {
  const html = await read(path);
  assert.ok(html.includes('name="google-adsense-account" content="ca-' + seller[1] + '"'), path);
  const lang = localeOf(path.split("/")[1]);
  const prefix = lang === "en" ? "" : "/" + lang;
  const english = path.slice(prefix.length) || "/";
  assert.ok(html.includes('<html lang="' + lang + '"'), path);
  if (!paths.includes(path)) {
    assert.match(html, /name="robots" content="noindex/, path);
    continue;
  }
  assert.doesNotMatch(html, /name="robots" content="noindex/, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, path);
  assert.equal(new URL(canonical).href, origin + path, path);
  for (const code of [...locales, "x-default"]) {
    const href = html.match(new RegExp('hreflang="' + code + '" href="([^"]+)"', "i"))?.[1];
    const target = ["en", "x-default"].includes(code) ? english : "/" + code + (english === "/" ? "" : english);
    assert.ok(href && paths.includes(target), path + " " + code);
    assert.equal(new URL(href).href, origin + target, path);
    assert.ok(entries.get(origin + path)?.includes('hreflang="' + code + '" href="' + origin + target + '"'), path);
  }
  const graph = JSON.parse(html.match(/<script[^>]* type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? "{}")["@graph"];
  assert.ok(graph, path);
  const entity = type => graph.find(node => node["@type"] === type);
  const page = entity("WebPage");
  assert.equal(page.url, origin + path);
  assert.equal(page.inLanguage, lang);
  if (english === "/") assert.ok(entity("WebSite") && entity("Organization"));
  else assert.equal(entity("BreadcrumbList").itemListElement.at(-1).item, page.url);
  if (english.startsWith("/guides/")) {
    const article = entity("Article");
    assert.equal(article.headline, page.name);
    assert.equal(page.mainEntity["@id"], article["@id"]);
    assert.ok(article.citation && html.includes('href="' + article.citation.replaceAll("&", "&amp;") + '"'), path);
  }
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), path + " title");
  assert.ok(description && !descriptions.has(description), path + " description");
  titles.add(title);
  descriptions.add(description);
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    const target = new URL(href, base).pathname;
    assert.ok(routes.has(target) && target.startsWith(prefix), path + " links to " + target);
    if (path !== target) incoming.add(target);
  }
}
assert.deepEqual(paths.filter(path => !incoming.has(path)), []);
console.log(paths.length, "public pages and", extra.length, "noindex routes passed");
