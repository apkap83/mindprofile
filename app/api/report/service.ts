import Stripe from "stripe";
import type { ReportPurchase } from "@prisma/client";
import { prisma } from "@/lib/db";
import { paymentState } from "./payment";

export function payments() {
  const { STRIPE_SECRET_KEY: key, STRIPE_WEBHOOK_SECRET: secret, STRIPE_MODE: mode, BETTER_AUTH_URL: base } = process.env;
  if (!base || !secret?.startsWith("whsec_") || (mode !== "test" && mode !== "live") ||
      !key || !(key.startsWith("sk_" + mode + "_") || key.startsWith("rk_" + mode + "_"))) return null;
  const url = new URL(base);
  if (mode === "live" && (url.protocol !== "https:" ||
      (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"))) return null;
  return { stripe: new Stripe(key, { timeout: 8000, maxNetworkRetries: 1 }),
    live: mode === "live", origin: url.origin, secret };
}

export async function reconcile(stripe: Stripe, order: ReportPurchase) {
  const session = await stripe.checkout.sessions.retrieve(order.sessionId!, {
    expand: ["payment_intent.latest_charge"],
  });
  const state = paymentState(order, session);
  if (state !== "pending") {
    // Older delivery attempts must never restore a refunded purchase.
    await prisma.reportPurchase.updateMany({
      where: { attempt: order.attempt, state: state === "revoked" ? { not: "revoked" } : "pending" },
      data: { state },
    });
  }
  return session;
}
