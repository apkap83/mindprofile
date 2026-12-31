import test from "node:test";
import assert from "node:assert/strict";
import { readEntry, nextEntry } from "./resultHistory.ts";

const slug = "big-five";
const make = date => ({ slug, date, scores: [10 + date, 20, 30, 40, 50], saveId: String(date) });
test("legacy saves stay latest-only and imports do not copy guest history", () => {
  const prior = readEntry(JSON.stringify(make(1)), slug, 5);
  assert.deepEqual(nextEntry(prior, { ...make(2), history: [make(1)] }), make(2));
  assert.deepEqual(nextEntry(undefined, { ...make(1), history: [make(0)] }), make(1));
});
test("opt-in keeps five recent snapshots, ignores retries and drops nested data", () => {
  let entry = { ...make(0), history: [] };
  for (let i=1; i<=9; i++) entry = nextEntry(entry, make(i));
  assert.deepEqual(entry.history.map(item => item.date), [8,7,6,5,4]);
  assert.deepEqual(Object.keys(entry.history[0]), ["date", "scores"]);
  assert.deepEqual(nextEntry(entry, {...make(9), date:10}), entry);
  assert.equal(nextEntry({...entry, history:undefined}, make(10)).history, undefined);
});
test("reject malformed scores and strip unrelated data from history", () => {
  const row = {...make(1), history:[{...make(0), answers:[1]}, {date:4, scores:[52]}, null]};
  assert.deepEqual(readEntry(JSON.stringify(row), slug, 5).history, [{date:0, scores:make(0).scores}]);
  for (const raw of ["{", "null", JSON.stringify({...row,date:1e30}), JSON.stringify({...row,slug:"other"})])
    assert.equal(readEntry(raw,slug,5),undefined);
});
test("short tests and quizzes compare only their respective summary types", () => {
  for (const data of [{scores:[21]}, {label:"A shared lead"}]) {
    const current = {slug:"example", date:1, ...data, history:[]};
    assert.deepEqual(nextEntry(current,{...current,date:2}).history,[{date:1,...data}]);
  }
});
