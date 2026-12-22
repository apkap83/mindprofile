import { test } from "node:test";
import assert from "node:assert/strict";
import { cutoff, expire } from "./policy.ts";

test("retention preview and idempotent deletion with a strict boundary", async () => {
  const now = new Date("2026-04-01T00:00:00Z");
  const edge = cutoff(now);
  assert.equal(edge.toISOString(), "2026-01-01T00:00:00.000Z");
  let dates = [new Date(+edge - 1), edge, now];
  const store = {
    count: async q => dates.filter(d => d < q.where.createdAt.lt).length,
    deleteMany: async q => {
      const count = await store.count(q);
      dates = dates.filter(d => d >= q.where.createdAt.lt);
      return { count };
    },
  };
  assert.deepEqual(await expire(store, now, false), { dryRun: true, eligible: 1, deleted: 0 });
  assert.equal(dates.length, 3);
  assert.equal((await expire(store, now, true)).deleted, 1);
  assert.deepEqual(dates, [edge, now]);
  assert.equal((await expire(store, now, true)).deleted, 0);
});
