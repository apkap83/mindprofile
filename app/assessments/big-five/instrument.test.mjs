// Run with node --experimental-strip-types --test app/assessments/big-five/instrument.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { analyse, items, score } from "./instrument.ts";

test("each item changes only its published scale in the keyed direction", () => {
  // One-based item numbers from https://ipip.ori.org/new_ipip-50-item-scale.htm
  const reversed = new Set([6,16,26,36,46, 2,12,22,32, 8,18,28,38, 4,14,24,29,34,39,44,49, 10,20,30]);
  assert.equal(new Set(items.map(item => item.question)).size, 50);
  for (let i = 0; i < 50; i++) {
    const answers = Array(50).fill(3);
    answers[i] = 5;
    const expected = [30, 30, 30, 30, 30];
    expected[i % 5] += reversed.has(i + 1) ? -2 : 2;
    assert.deepEqual(score(answers), expected, "Statement " + (i + 1));
  }
});

test("reject incomplete and out-of-scale answers", () => {
  for (const value of [undefined, 0, 6, 2.5, "3"]) {
    assert.throws(() => score([...Array(49).fill(3), value]));
  }
});

test("equal totals retain distinct response patterns and raw frequencies", () => {
  const neutral = Array(50).fill(3);
  const mixed = [...neutral];
  mixed[0] = mixed[5] = 5;
  const { traits, distribution } = analyse(mixed);
  assert.deepEqual(distribution, [0, 0, 48, 0, 2]);
  assert.deepEqual(score(mixed), score(neutral));
  assert.equal(traits[0].above, 1);
  assert.equal(traits[0].below, 1);
  assert.equal(traits[0].middle, 8);
  assert.equal(analyse(neutral).traits[0].middle, 10);
});

test("endpoints and editorial comparisons stay within their scales", async () => {
  const { readings } = await import("./start/interpretation.ts");
  for (const value of [1, 5]) {
    const answers = items.map(item => item.reverse ? 6 - value : value);
    assert.deepEqual(score(answers), Array(5).fill(value * 10));
  }
  readings.forEach(({ pairs }, i) => {
    for (const [a, b] of pairs) {
      assert.equal(items[a - 1].factor, i);
      assert.equal(items[b - 1].factor, i);
    }
  });
});
