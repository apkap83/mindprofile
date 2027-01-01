import { localeOf } from "../../../lib/i18n/languages.mjs";
import type Stripe from "stripe";

export const price = 999;
const product = "big-five-practice-v1";

type Order = { attempt: string; live: boolean; sessionId: string | null; locale: string };

export function checkoutParams(order: Order, origin: string): Stripe.Checkout.SessionCreateParams {
  const language = localeOf(order.locale);
  const profile = origin + (language === "en" ? "" : "/" + language) + "/profile";
  const metadata = { product, attempt: order.attempt };
  return {
    mode: "payment", allowed_payment_method_types: ["card"], locale: language,
    metadata, payment_intent_data: { metadata },
    line_items: [{ quantity: 1, price_data: {
      currency: "eur", unit_amount: price,
      product_data: { name: "MindProfile.io · Big Five Premium" },
    }}],
    success_url: profile + "?checkout=success#practice",
    cancel_url: profile + "?checkout=cancel#practice",
  };
}

// A return URL or a signed notification alone is insufficient. Verify the
// current Stripe record against the attempt that this account created.
export function paymentState(order: Order, session: Stripe.Checkout.Session) {
  if (session.id !== order.sessionId || session.livemode !== order.live ||
      session.metadata?.product !== product || session.metadata.attempt !== order.attempt ||
      session.mode !== "payment" || session.currency !== "eur" || session.amount_total !== price) {
    throw new Error("Checkout does not match order");
  }
  if (session.status === "expired") return "expired";
  if (session.status !== "complete" || session.payment_status !== "paid") return "pending";
  const intent = session.payment_intent;
  if (!intent || typeof intent === "string" || intent.status !== "succeeded" ||
      intent.amount_received !== price || intent.currency !== "eur") return "pending";
  const charge = intent.latest_charge;
  if (!charge || typeof charge === "string" || !charge.paid) return "pending";
  if (charge.refunded || charge.disputed) return "revoked";
  return "paid";
}
