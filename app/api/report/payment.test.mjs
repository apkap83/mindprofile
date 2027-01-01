import { translations } from "../../../lib/i18n/languages.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { checkoutParams, paymentState } from "./payment.ts";

const order = {attempt:"abc", live:false, sessionId:"cs_test", locale:"el"};
const params = checkoutParams(order, "https://mindprofile.io");
const paid = {
  id:order.sessionId, livemode:false, metadata:params.metadata, mode:"payment",
  currency:"eur", amount_total:999, status:"complete", payment_status:"paid",
  payment_intent:{status:"succeeded", amount_received:999, currency:"eur", latest_charge:{paid:true}},
};

test("one card purchase in euros with opaque metadata and localized return", () => {
  assert.equal(params.mode, "payment");
  assert.deepEqual(params.allowed_payment_method_types, ["card"]);
  assert.equal(params.line_items[0].price_data.unit_amount, 999);
  assert.equal(params.line_items[0].price_data.currency, "eur");
  assert.deepEqual(Object.keys(params.metadata).sort(), ["attempt","product"]);
  assert.deepEqual(params.payment_intent_data.metadata, params.metadata);
  assert.equal(params.success_url,"https://mindprofile.io/el/profile?checkout=success#practice");
  assert.equal(checkoutParams({...order,locale:"//evil"}, "https://mindprofile.io").locale,"en");
});

test("reject unrelated orders and price or mode changes", () => {
  for (const change of [{id:"other"},{livemode:true},{metadata:null},{metadata:{...params.metadata,attempt:"different"}},
    {currency:"usd"},{amount_total:1},{mode:"subscription"}]) {
    assert.throws(() => paymentState(order,{...paid,...change}));
  }
});

test("require settled payment and expanded charge", () => {
  assert.equal(paymentState(order,paid),"paid");
  assert.equal(paymentState(order,{...paid,status:"expired"}),"expired");
  for (const change of [{status:"open"},{payment_status:"unpaid"},{payment_intent:"pi"},
    {payment_intent:{...paid.payment_intent,amount_received:1}},
    {payment_intent:{...paid.payment_intent,latest_charge:null}}]) {
    assert.equal(paymentState(order,{...paid,...change}),"pending");
  }
});

test("refunds and disputes revoke access", () => {
  for (const flag of ["refunded","disputed"]) {
    assert.equal(paymentState(order,{...paid,payment_intent:{...paid.payment_intent,
      latest_charge:{paid:true,[flag]:true}}}),"revoked");
  }
});

test("checkout preserves each translated profile and the one-time euro price", () => {
  for (const locale of translations) {
    const checkout = checkoutParams({...order,locale}, "https://mindprofile.io");
    assert.equal(checkout.locale,locale);
    assert.equal(checkout.mode,"payment");
    assert.equal(checkout.line_items[0].price_data.unit_amount,999);
    for (const url of [checkout.success_url,checkout.cancel_url]) {
      assert.equal(new URL(url).pathname,"/"+locale+"/profile");
    }
  }
});
