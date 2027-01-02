import { translations } from "../i18n/languages.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { adContent, blocked, canOfferAds, key, lifetime, oldOptOut, privatePage, readConsent, writeConsent } from "./consent.ts";

function store() {
  const values = new Map();
  return {
    getItem: name => values.get(name) ?? null,
    setItem: (name, value) => values.set(name, value),
    removeItem: name => values.delete(name),
  };
}

test("first visit, invalid data and blocked storage never grant permission", () => {
  const storage = store();
  assert.equal(readConsent(storage), null);
  for (const data of ["{", "null", "{}", JSON.stringify({ ...blocked, google: "true", expires: Date.now() + 1000 })]) {
    storage.setItem(key, data);
    assert.equal(readConsent(storage), null);
  }
  assert.equal(readConsent({ getItem() { throw Error(); } }), null);
});

test("each service is independent and consent expires after 180 days", () => {
  const storage = store();
  for (const service of Object.keys(blocked)) {
    const choices = { ...blocked, [service]: true };
    writeConsent(storage, choices);
    const { expires, ...stored } = readConsent(storage);
    assert.deepEqual(stored, choices);
    assert.ok(readConsent(storage, expires - 1));
    assert.equal(readConsent(storage, expires), null);
    assert.equal(readConsent(storage, expires - lifetime - 1), null);
  }
});

test("honor prior opt-outs and persist explicit rejection after opting in", () => {
  const storage = store();
  storage.setItem(oldOptOut, "1");
  assert.deepEqual(readConsent(storage), { ...blocked, expires: Infinity });
  writeConsent(storage, { ...blocked, google: true });
  assert.equal(readConsent(storage).google, true);
  writeConsent(storage, blocked);
  const saved = readConsent(storage);
  assert.deepEqual(saved, { ...blocked, expires: saved.expires });
});

test("a failed write cannot restore a previous grant after quota exhaustion", () => {
  const storage = store();
  writeConsent(storage, { ...blocked, ads: true });
  storage.setItem = () => { throw Error("quota"); };
  assert.throws(() => writeConsent(storage, blocked));
  assert.equal(readConsent(storage), null);
});

test("AdSense is unavailable in restricted or unknown regions", () => {
  for (const region of ["GR", "ES", "GB", "CH", "NO", "LI", "IS", null, "", "ZZ", "EU", "AX", "RE", "XX", "gr"]) {
    assert.equal(canOfferAds(region), false);
  }
  assert.equal(canOfferAds("US"), true);
});

test("private paths stay free of tracking in all languages", () => {
  for (const prefix of ["", ...translations.map(l => "/" + l)]) {
    for (const path of ["/puzzles/riddles", "/puzzles/daily", "/insights", "/insights/", "/login", "/profile/", "/assessments/big-five/start", "/quiz/a/b/start/"]) {
      assert.ok(privatePage(prefix + path));
    }
    assert.equal(privatePage(prefix + "/guides"), false);
  }
});

test("only published editorial pages are eligible for ads", () => {
  for (const prefix of ["", ...translations.map(l => "/" + l)]) {
    for (const path of [prefix + "/science", prefix + "/guides/reverse-scoring"]) {
      assert.ok(adContent(path, path));
      assert.equal(adContent(path, undefined), false);
      assert.equal(adContent(path, "/another-page"), false);
    }
    for (const suffix of ["", "/", "/guides", "/guides/test/extra", "/assessments", "/assessments/big-five", "/quiz", "/quiz/a/b", "/login", "/profile", "/quiz/a/b/start", "/privacy-policy", "/contact", "/terms-of-service"]) {
      assert.equal(adContent(prefix+suffix, prefix+suffix), false);
    }
  }
});

test("older test counts consent does not extend to checkout", () => {
  const storage = store();
  const choices = { ...blocked, counts:true };
  storage.setItem(key, JSON.stringify({...choices, expires:Date.now()+10000}));
  assert.equal(readConsent(storage).counts, true);
  assert.equal(readConsent(storage, Date.now(), true).counts, false);
  writeConsent(storage, choices);
  assert.equal(readConsent(storage, Date.now(), true).counts, true);
  writeConsent(storage, blocked);
  assert.equal(readConsent(storage, Date.now(), true).counts, false);
});

test("premium button counts require the updated disclosure and current permission", () => {
  const storage = store();
  const choices = { ...blocked, counts:true };
  storage.setItem(key, JSON.stringify({...choices, premiumCounts:true, expires:Date.now()+10000}));
  assert.equal(readConsent(storage, Date.now(), true).counts, true);
  assert.equal(readConsent(storage, Date.now(), "offer").counts, false);
  writeConsent(storage, choices);
  assert.equal(readConsent(storage, Date.now(), "offer").counts, true);
  writeConsent(storage, blocked);
  assert.equal(readConsent(storage, Date.now(), "offer").counts, false);
});

test("puzzle visits require the new disclosure and stop on withdrawal",()=>{
  const storage=store();
  const choices={...blocked,counts:true};
  storage.setItem(key,JSON.stringify({...choices,premiumCounts:true,offerCounts:true,expires:Date.now()+10000}));
  const permitted=()=>readConsent(storage,Date.now(),"puzzle").counts;
  assert.equal(permitted(),false);
  writeConsent(storage,choices);
  assert.equal(permitted(),true);
  writeConsent(storage,blocked);
  assert.equal(permitted(),false);
});
