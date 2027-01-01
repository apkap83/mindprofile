import { translations } from "../i18n/languages.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { practice } from "./practice.ts";

test("only complete raw Big Five totals produce a practice report", () => {
  for (const bad of [[], Array(5), [30], [30,30,30,30,30,30], ...[9,51,NaN,29.5,"30"].map(v => [30,30,30,v,30])]) {
    assert.equal(practice(bad), null);
  }
});

test("each trait selects its own exercise and preserves totals including ties", () => {
  const middle = practice([30,30,30,30,30]);
  for (let i=0; i<5; i++) {
    const versions = new Set();
    for (let total=10; total<=50; total++) {
      const scores = Array(5).fill(30);
      scores[i] = total;
      const rows = practice(scores);
      assert.deepEqual(rows.map(row=>row.total), scores);
      rows.forEach((row,j) => {
        if (j !== i) assert.deepEqual(row, middle[j]);
      });
      versions.add(rows[i].exercise);
      assert.equal(rows[i].exercise === middle[i].exercise, total >= 27 && total <= 33);
    }
    assert.equal(versions.size, 3);
  }
});

for (const language of translations) test(language + " localizes all practice readings", async () => {
  const local = await import("../../app/(translations)/"+language+"/_components/practice.ts");
  for (const score of [10,30,50]) {
    const scores = Array(5).fill(score);
    const english = practice(scores);
    local.practice(scores).forEach((row,i) => {
      assert.equal(row.total, score);
      for (const field of ["heading","reflection","exercise"]) {
        assert.ok(row[field] && row[field] !== english[i][field]);
      }
    });
  }
});

test("premium pairs follow both scores across all 243 band combinations in every language", async () => {
  const versions = await Promise.all(["./practice.ts", ...translations.map(l =>
    "../../app/(translations)/"+l+"/_components/practice.ts")].map(path => import(path)));
  for (const {premiumReport} of versions) {
    assert.equal(premiumReport([30]), null);
    const variants = new Map();
    for (let n=0; n<243; n++) {
      const scores = Array.from({length:5}, (_,i) => [26,30,34][Math.floor(n/3**i)%3]);
      const {rows, chapters} = premiumReport(scores);
      assert.deepEqual(rows.map(row => row.total), scores);
      assert.equal(chapters.length, 3);
      chapters.forEach(({title,traits,reading,exercise},i) => {
        const original = versions[0].premiumReport(scores).chapters[i];
        if (premiumReport !== versions[0].premiumReport) {
          assert.notEqual(title, original.title);
          assert.notEqual(reading, original.reading);
          assert.notEqual(exercise, original.exercise);
        }
        const key = [title,...traits.map(t=>scores[t])].join("/");
        const value = [reading,exercise].join("/");
        if (variants.has(key)) assert.equal(variants.get(key),value);
        variants.set(key,value);
      });
    }
    assert.equal(new Set(variants.values()).size,27);
  }
});

test("previews use both scores in each paid pairing and localize all bands", async () => {
  const {premiumReport} = await import("./practice.ts");
  const {reportPreviews} = await import("./preview.ts");
  for (const locale of translations) {
    const local = await import("../../app/(translations)/"+locale+"/_components/preview.ts");
    const variants = [new Set(),new Set(),new Set()];
    for (const first of [26,30,34]) for (const second of [26,30,34]) {
      const scores = [first,second,second,second,first];
      const english = reportPreviews(scores);
      const {chapters} = premiumReport(scores);
      local.reportPreviews(scores).forEach((item,i) => {
        assert.deepEqual(item.traits, chapters[i].traits);
        for (const field of ["label","reading","prompt"]) assert.ok(item[field] && item[field] !== english[i][field]);
        variants[i].add(item.reading+item.prompt);
      });
    }
    assert.deepEqual(variants.map(set=>set.size),[9,9,9]);
  }
});
