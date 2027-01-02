import test from "node:test";
import assert from "node:assert/strict";
import { counter, validCount } from "./counts.ts";
import { key, readConsent } from "./components/consent.ts";

test("prior analytics grants and malformed grants do not enable counts", () => {
  for (const counts of [undefined, false, 1, "true", true]) {
    const raw = JSON.stringify({ google:true, vercel:true, ads:true, expires:2000, counts });
    const storage = { getItem: name => name === key ? raw : null };
    assert.equal(readConsent(storage, 1000).counts, counts === true);
    assert.equal(readConsent(storage, 2000), null);
  }
});

test("reject personal data, unrecognised events and extra fields", () => {
  const valid = { category:"quiz", stage:"finish", locale:"el" };
  assert.ok(validCount(valid));
  for (const invalid of [null, [], {}, {...valid, score:30}, {...valid, stage:"unknown"},
    {...valid, locale:"user"}, {...valid, category:"personality-result"}]) {
    assert.equal(validCount(invalid), false);
  }
});

test("review, retries and late responses cannot inflate saves", () => {
  const events = [];
  const c = counter(() => true, (category, stage) => events.push([category,stage]));
  for (const category of ["quiz","big-five","short"]) {
    c.start(category);
    const saved = c.finish(category);
    c.finish(category)();
    saved();
    assert.deepEqual(events.splice(0), ["start","finish","save"].map(stage=>[category,stage]));
  }
  c.start("quiz");
  const late = c.finish("quiz");
  c.start("quiz");
  late();
  assert.equal(events.length,3);
});

test("no backfill after opt-in and withdrawal stops pending saves", () => {
  const events = [];
  let allowed = false;
  const c = counter(() => allowed, (_, stage) => events.push(stage));
  c.start("short");
  allowed = true;
  assert.equal(c.finish("short"),undefined);
  c.start("short");
  const save = c.finish("short");
  allowed = false;
  save();
  allowed = true;
  save();
  assert.deepEqual(events, ["start","finish"]);
});

test("premium stages are limited to Big Five and have no customer fields", () => {
  for (const stage of ["guest-view", "guest-click", "offer-view", "offer-click", "checkout", "paid-return"]) {
    const row = { category:"big-five", stage, locale:"es" };
    assert.ok(validCount(row));
    assert.equal(validCount({...row, category:"quiz"}), false);
    assert.equal(validCount({...row, sessionId:"example"}), false);
    assert.equal(validCount({...row, scores:[30]}), false);
  }
});

test("puzzle events are isolated from assessment saves and payments",()=>{
  const row={category:"cognitive",stage:"visit",locale:"el"};
  for(const stage of ["visit","preview","play-view","practice-start","practice-finish","daily-start","daily-finish","start","finish"])
    assert.ok(validCount({...row,stage}));
  for(const bad of [{stage:"save"},{stage:"checkout"},{category:"quiz"},{category:"big-five"},{id:21},{answer:"A"}])
    assert.equal(validCount({...row,...bad}),false);
});

test("traffic needs a fresh grant and cannot contain raw URLs, identifiers or custom dimensions",async()=>{
  const {trafficDimensions}=await import("./counts.ts");
  const {pageGroup,sourceGroup}=await import("./traffic.ts");
  const {writeConsent,blocked}=await import("./components/consent.ts");
  let raw=JSON.stringify({...blocked,counts:true,puzzleCounts:true,expires:Date.now()+10000});
  const storage={getItem:k=>k===key?raw:null,removeItem(){},setItem(k,v){raw=v;}};
  assert.equal(readConsent(storage,Date.now(),"traffic").counts,false);
  writeConsent(storage,{...blocked,counts:true});
  assert.equal(readConsent(storage,Date.now(),"traffic").counts,true);
  const event=stage=>validCount({stage,locale:"el",category:"traffic"});
  assert.ok(event("home:direct:large:return"));
  for (const stage of ["home:https://example.org:large:first","deck-11","country-DE","invite-view/1",["invite-open"]]) assert.equal(event(stage),false);
  assert.deepEqual(trafficDimensions("daily:internal:small:repeat","GR"),["page-daily","screen-small","country-GR"]);
  assert.equal(pageGroup("/el/puzzles/daily"),"daily");
  assert.equal(pageGroup("/fr/assessments/big-five/start"),null);
  assert.equal(pageGroup("/insights"),undefined);
  assert.equal(sourceGroup("https://www.google.de/search?q=test","https://mindprofile.io"),"search");
});
