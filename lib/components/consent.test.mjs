import { test } from "node:test";
import assert from "node:assert/strict";
import { permissionsFor, blocked } from "./consent.ts";

test("missing, incomplete, refused and withdrawn consent fail closed", () => {
  for (const manager of [undefined, {}, { hasConsent: () => true }, { hasConsent: () => { throw Error(); } }]) {
    assert.deepEqual(permissionsFor(manager), blocked);
  }
  const cmp = { hasConsent: () => true, subConsents: [
    { ComplianceTypeID: 11, ConsentGiven: false, PluginPreferences: [{ ComplianceType: "Google", IsBlockEnabled: false }] },
    { ComplianceTypeID: 13, ConsentGiven: true, PluginPreferences: [
      { ComplianceType: "Google Analytics", IsBlockEnabled: false },
      { ComplianceType: "Vercel Analytics", IsBlockEnabled: true },
    ] },
  ] };
  assert.deepEqual(permissionsFor(cmp), { google: true, vercel: false, ads: false });
  cmp.subConsents[0].ConsentGiven = true;
  cmp.subConsents[1].ConsentGiven = false;
  assert.deepEqual(permissionsFor(cmp), { google: false, vercel: false, ads: true });
  cmp.hasConsent = () => false;
  assert.deepEqual(permissionsFor(cmp), blocked);
});
