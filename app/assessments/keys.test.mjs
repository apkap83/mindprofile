import { test } from "node:test";
import assert from "node:assert/strict";
import { keys, profile } from "./keys.ts";

// One-based reversed positions after interleaving the IPIP keys.
for (const [slug, reversed] of Object.entries({
  assertiveness: [2, 4, 6, 8, 10],
  "self-efficacy": [2, 4, 6, 8],
  adventurousness: [2, 4, 6, 8, 9, 10],
})) {
  test(slug, () => {
    assert.equal(new Set(keys[slug].map(row => row.question)).size, 10);
    for (const points of [1, 3, 5]) {
      const ratings = keys[slug].map((_, i) => reversed.includes(i + 1) ? 6 - points : points);
      const result = profile(slug, ratings);
      assert.equal(result.total, points * 10);
      assert.equal(result.neutral, points === 3 ? 10 : 0);
      assert.equal(result.above + result.below + result.neutral, 10);
    }
    for (const bad of [0, undefined, 6, 2.5, "4"]) {
      assert.throws(() => profile(slug, [bad, ...Array(9).fill(3)]));
    }
  });
}
