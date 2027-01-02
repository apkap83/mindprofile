import test from "node:test";
import assert from "node:assert/strict";
import { puzzleActivity, filters, isOwner, totals, ratio, nextCheck } from "./summary.ts";

test("insights require one configured verified owner", () => {
  const owner = { email: "me@example.org", emailVerified: true };
  for (const address of [undefined, "", " ", "other@example.org", "me@example.org,other@example.org"]) {
    assert.equal(isOwner(address, owner), false);
  }
  assert.equal(isOwner(owner.email), false);
  assert.equal(isOwner(owner.email, {...owner, emailVerified:false}), false);
  assert.equal(isOwner(" ME@example.org ", owner), true);
});

test("periods exclude the partial UTC day unless today is selected", () => {
  const now = new Date("2028-03-01T00:01:00Z");
  const week = filters({days:"7", lang:"el"}, now);
  assert.equal(week.locale, "el");
  assert.equal(week.dates.length, 7);
  assert.equal(week.dates[0], "2028-02-23");
  assert.equal(week.dates.at(-1), "2028-02-29");
  assert.equal(+week.start - +week.previous, +week.end - +week.start);
  assert.deepEqual(filters({days:"1"}, now).dates, ["2028-03-01"]);
  assert.equal(filters({days:["7"],lang:"constructor"},now).locale, undefined);
  assert.equal(filters({days:"-1"},now).days,28);
});

test("counts combine languages without mixing categories or clipping ratios", () => {
  const rows = [
    {category:"big-five",stage:"start",total:3},
    {category:"big-five",stage:"start",total:5},
    {category:"short",stage:"start",total:10},
    {category:"big-five",stage:"checkout",total:1},
  ];
  const count = totals(rows);
  assert.equal(count("start"),8);
  assert.equal(count("finish"),0);
  assert.equal(totals(rows,"short")("start"),10);
  assert.equal(ratio(3,8),"37.5%");
  assert.equal(ratio(2,1),"200.0%");
  assert.equal(ratio(2,0),"—");
  assert.match(nextCheck(count), /Check live payments/);
  assert.match(nextCheck(totals([])), /consent/);
});

test("library views, play views and mode totals stay separate from Big Five",()=>{
  const rows=["visit","visit","play-view","preview","start","practice-start","daily-start","daily-finish","finish"]
    .map(stage=>({category:"cognitive",stage,total:1}));
  rows.push({category:"big-five",stage:"start",total:8});
  const data=puzzleActivity(rows);
  assert.deepEqual([data.visits,data.screens,data.previews,data.starts,data.finishes],[2,1,1,3,2]);
  assert.equal(totals(rows)("start"),8);
});
