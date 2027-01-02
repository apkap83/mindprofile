import test from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server.js";
import { proxy } from "./proxy.ts";

const site = "https://mindprofile.io";
function visit(country, headers = {}, path = "/", method = "GET") {
  return proxy(new NextRequest(site + path, {
    method,
    headers: { ...(country && { "x-vercel-ip-country": country }), ...headers },
  })).headers;
}

test("first visits use country defaults and keep campaign parameters", () => {
  for (const [locale, countries] of Object.entries({
    de: ["DE", "AT", "LI"], el: ["GR", "CY"], fr: ["FR", "MC"],
    es: ["ES", "MX", "AR", "CO", "GQ"], "pt-BR": ["BR"],
  })) {
    for (const country of countries) {
      const headers = visit(country, { "sec-fetch-site": "cross-site" }, "/?utm_source=newsletter");
      assert.equal(headers.get("location"), site + "/" + locale + "?utm_source=newsletter");
      assert.equal(headers.get("cache-control"), "private, no-store");
      assert.equal(headers.has("set-cookie"), false);
    }
  }
});

test("unknown and missing countries stay in English regardless of browser language", () => {
  for (const country of ["US", "GB", "JP", "ZZ", undefined]) {
    assert.equal(visit(country, { "accept-language": "de" }).get("location"), null);
  }
});

test("multilingual countries use the highest ranked supported browser language", () => {
  for (const country of ["BE", "CH", "CA"]) {
    const location = value => visit(country, { "accept-language": value }).get("location");
    assert.equal(location("nl, de;q=0.4, fr-CA;q=0.9"), site + "/fr");
    assert.equal(location("de-CH,fr"), site + "/de");
    assert.equal(location("pt-BR"), site + "/pt-BR");
    assert.equal(location("en-CA, fr;q=0.5"), null);
    assert.equal(location("nl, fr;q=0, *"), null);
    assert.equal(location(""), null);
  }
});

test("explicit preferences including English override geography", () => {
  const saved = code => visit("DE", { cookie: "mp_language=" + code }).get("location");
  assert.equal(saved("en"), null);
  assert.equal(saved("pt-BR"), site + "/pt-BR");
  assert.equal(saved("invalid"), site + "/de");
});

test("direct links, internal navigation, crawlers and posts bypass detection", () => {
  for (const path of ["/fr", "/pt-BR/profile", "/assessments", "/login", "/insights"]) {
    assert.equal(visit("DE", { cookie: "mp_language=es" }, path).get("location"), null);
  }
  assert.equal(visit("DE", { "sec-fetch-site": "same-origin" }).get("location"), null);
  assert.equal(visit("DE", { "user-agent": "Googlebot" }).get("location"), null);
  assert.equal(visit("DE", {}, "/", "POST").get("location"), null);
});

test("login starts on the configured MindProfile origin before OAuth", t => {
  const previous = process.env.BETTER_AUTH_URL;
  t.after(() => {
    if (previous === undefined) delete process.env.BETTER_AUTH_URL;
    else process.env.BETTER_AUTH_URL = previous;
  });
  const deployment = "https://mindprofile-example.vercel.app";
  const request = (path, method = "GET", host = deployment) =>
    proxy(new NextRequest(host + path, { method }));

  process.env.BETTER_AUTH_URL = site + "/";
  for (const path of ["/login", "/el/login?intent=report&mode=register", "/pt-BR/login?intent=import"]) {
    const response = request(path);
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), site + path);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
  }
  assert.equal(request("/login", "HEAD", "https://www.mindprofile.io").headers.get("location"), site + "/login");
  assert.equal(request("/login", "POST").headers.get("location"), null);
  assert.equal(request("/el/profile").headers.get("location"), null);
  assert.equal(request("/login", "GET", site).headers.get("location"), null);
  assert.equal(request("/login", "GET", "http://localhost:3000").headers.get("location"), null);
  process.env.BETTER_AUTH_URL = deployment;
  assert.equal(request("/el/login").headers.get("location"), null);
});
