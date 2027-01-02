import Stripe from "stripe";
import type { ReportPurchase } from "@prisma/client";
import { prisma } from "@/lib/db";
import { paymentState } from "./payment";
import { paymentConfig } from "./config";

export function payments() {
  const config = paymentConfig(process.env);
  if (!config) return null;
  const { key, ...settings } = config;
  return { ...settings, stripe: new Stripe(key, { timeout: 8000, maxNetworkRetries: 1 }) };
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
  const intent=session.payment_intent;
  const charge=intent && typeof intent!=="string" && intent.latest_charge;
  if ((state==="paid" || state==="revoked") && charge && typeof charge!=="string") {
    // Stripe reports the cumulative amount, including partial refunds. Ignore stale deliveries.
    const refundedCents=charge.amount_refunded;
    await prisma.reportPurchase.updateMany({
      where:{attempt:order.attempt,OR:[{refundedCents:null},{refundedCents:{lt:refundedCents}}]},
      data:{refundedCents},
    });
  }
  return session;
}
