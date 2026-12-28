import type Stripe from "stripe";
import { prisma } from "@/lib/db";
import { payments, reconcile } from "../service";

export async function POST(request: Request) {
  const config = payments();
  if (!config) return new Response(null, { status: 503 });
  const { stripe, secret, live } = config;
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response(null, { status: 400 });
  }
  const done = () => new Response(null, { status: 204 });
  if (event.livemode !== live) return done();
  try {
    let attempt: string | undefined;
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
      case "checkout.session.expired":
      case "charge.refunded":
        attempt = event.data.object.metadata?.attempt;
        break;
      case "charge.dispute.created": {
        const charge = event.data.object.charge;
        attempt = (typeof charge === "string" ? await stripe.charges.retrieve(charge) : charge).metadata.attempt;
        break;
      }
      default: return done();
    }
    if (!attempt) return done();
    const order = await prisma.reportPurchase.findUnique({ where: { attempt } });
    if (!order || order.live !== live) return done();
    if (!order.sessionId) return new Response(null, { status: 503 });
    await reconcile(stripe, order);
    return done();
  } catch {
    return new Response(null, { status: 503 });
  }
}
