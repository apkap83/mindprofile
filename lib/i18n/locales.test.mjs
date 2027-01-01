import { locales, translations } from "./languages.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { items, score } from "../../app/assessments/big-five/instrument.ts";
import { keys, profile } from "../../app/assessments/keys.ts";
import { days } from "../components/questionsOfDay.ts";

const ids = [...readFileSync("lib/components/resultLabels.ts", "utf8")
  .matchAll(/^  "([^"]+)":/gm)].map(match => match[1]);
const answers = Array.from({ length: 50 }, (_, i) => (i * 3 + Math.floor(i / 5)) % 5 + 1);

test("localized dictionaries cover shared copy, cookie names and checkout amounts", () => {
  const dictionaries = translations.map(lang => JSON.parse(readFileSync(new URL("./" + lang + ".json", import.meta.url), "utf8")));
  const shared = Object.keys(dictionaries[0]);
  dictionaries.forEach((dictionary, i) => {
    for (const key of shared) {
      const text = dictionary[key];
      assert.ok(text?.trim(), translations[i] + " missing " + key);
      if (key.includes("€9.99")) assert.match(text, /9,99\s*€/);
      if (key.includes("mp_language")) assert.ok(text.includes("mp_language"));
    }
  });
});

for (const lang of translations) {
  const base = "../../app/(translations)/" + lang;
  test(lang + " preserves saved identifiers", async () => {
    const labels = await import(base + "/_components/resultLabels.ts");
    assert.ok(ids.length >= 41);
    for (const id of ids) assert.equal(labels.storedLabel(labels.displayLabel(id)), id);
  });
  test(lang + " preserves assessment scoring", async () => {
    const big = await import(base + "/assessments/big-five/instrument.ts");
    const short = await import(base + "/assessments/keys.ts");
    const scoring = rows => rows.map(({ reverse, factor }) => [reverse, factor]);
    const checkQuestions = (local, original) => {
      assert.equal(new Set(local.map(row => row.question)).size, original.length);
      local.forEach(({ question }, i) => assert.ok(question && question !== original[i].question, lang + " " + question));
    };
    checkQuestions(big.items, items);
    assert.deepEqual(scoring(big.items), scoring(items));
    assert.deepEqual(big.score(answers), score(answers));
    for (const slug of Object.keys(keys)) {
      checkQuestions(short.keys[slug], keys[slug]);
      assert.deepEqual(scoring(short.keys[slug]), scoring(keys[slug]));
      assert.equal(short.profile(slug, answers).total, profile(slug, answers).total);
    }
  });
  test(lang + " preserves daily prompts and quiz scoring fields", async () => {
    const local = await import(base + "/_components/questionsOfDay.ts");
    assert.deepEqual(local.days.map(day => day.slug), days.map(day => day.slug));
    local.days.forEach((day, i) => {
      assert.notEqual(day.question, days[i].question);
      assert.ok(day.choices.every(Boolean));
    });
    const dir = "(allPages)/quiz";
    const fields = file => readFileSync(file, "utf8").match(/\b(?:dimension|score|reverse|profile):\s*(?:"[^"]*"|-?\d+|true|false)/g);
    for (const file of readdirSync("app/" + dir, { recursive: true })) {
      if (/\.tsx?$/.test(file)) {
        const path = dir + "/" + file;
        assert.deepEqual(fields("app/(translations)/" + lang + "/" + path), fields("app/" + path));
      }
    }
  });
}

test("every methods guide is translated with identical routes and citations", async () => {
  const { methods } = await import("../../app/guides/methods.ts");
  assert.equal(new Set(methods.map(m => m.slug)).size, 10);
  for (const lang of translations) {
    const local = await import("../../app/(translations)/" + lang + "/guides/methods.ts");
    for (const [i, guide] of methods.entries()) {
      const match = local.methods[i];
      for (const key of ["slug","quiz","url","source"]) assert.equal(match[key],guide[key]);
      const copy = g => [g.title,g.intro,g.question,g.explanation,...g.sections.flat()];
      const translated = copy(match);
      copy(guide).forEach((value,j) => assert.ok(translated[j] && translated[j] !== value, value));
    }
  }
});

test("premium samples cover three distinct reflections in every locale at the checkout price", async () => {
  const { price } = await import("../../app/api/report/payment.ts");
  const samples = new Set();
  for (const lang of locales) {
    const dir = lang === "en" ? "lib/components" : "app/(translations)/" + lang + "/_components";
    const { preview } = await import("../../" + dir + "/preview.ts");
    const component = readFileSync(dir + "/ReportSample.tsx", "utf8");
    const amount = (price / 100).toFixed(2);
    assert.ok(component.includes(lang === "en" ? "€" + amount : amount.replace(".", ",") + " €"));
    for (const score of [20, 30, 40]) {
      const reflection = preview(score);
      assert.ok(reflection && !samples.has(reflection), lang + " " + score);
      samples.add(reflection);
    }
  }
});
