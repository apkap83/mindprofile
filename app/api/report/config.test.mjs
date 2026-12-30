import test from "node:test";
import assert from "node:assert/strict";
import { paymentConfig } from "./config.ts";

const env = {
  STRIPE_MODE: "live", STRIPE_SECRET_KEY: "rk_live_PRIVATE",
  STRIPE_WEBHOOK_SECRET: "whsec_PRIVATE", BETTER_AUTH_URL: "https://example.org",
  VERCEL_ENV: "production",
};

test("matching standard and restricted keys work without logging", t => {
  const log = t.mock.method(console, "warn", () => {});
  for (const prefix of ["rk", "sk"]) {
    for (const mode of ["live", "test"]) {
      const config = paymentConfig({ ...env, STRIPE_MODE: mode, STRIPE_SECRET_KEY: prefix + "_" + mode + "_PRIVATE" });
      assert.equal(config.live, mode === "live");
    }
  }
  assert.equal(log.mock.callCount(), 0);
});

test("configuration errors identify fields without logging values", t => {
  const log = t.mock.method(console, "warn", () => {});
  for (const [field, value, reason] of [
    ["STRIPE_MODE", "live\n", "whitespace"],
    ["STRIPE_MODE", "PRIVATE", "live or test"],
    ["STRIPE_WEBHOOK_SECRET", '"whsec_PRIVATE"', "quotes"],
    ["STRIPE_WEBHOOK_SECRET", "PRIVATE", "prefix"],
    ["STRIPE_SECRET_KEY", "rk_test_PRIVATE", "match"],
    ["STRIPE_SECRET_KEY", "pk_live_PRIVATE", "prefix"],
    ["BETTER_AUTH_URL", "PRIVATE", "invalid URL"],
    ["BETTER_AUTH_URL", "http://PRIVATE", "HTTPS"],
    ["VERCEL_ENV", "preview", "production"],
  ]) {
    assert.equal(paymentConfig({ ...env, [field]: value }), null);
    const message = log.mock.calls.at(-1).arguments.join(" ");
    assert.ok(message.includes(field) && message.includes(reason));
    assert.ok(!message.includes("PRIVATE"));
  }
  assert.equal(paymentConfig({}), null);
  const missing = log.mock.calls.at(-1).arguments.join(" ");
  for (const field of ["STRIPE_MODE", "STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "BETTER_AUTH_URL"]) {
    assert.ok(missing.includes(field + " missing"));
  }
});
