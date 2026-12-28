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

for (const language of ["el","es"]) test(language + " localizes all practice readings", async () => {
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
