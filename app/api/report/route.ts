import { randomUUID } from "node:crypto";
import { auth } from "@/app/api/auth/service";
import { prisma } from "@/lib/db";
import { localeOf } from "@/lib/i18n/locale";
import { practice, premiumReport } from "@/lib/components/practice";
import { premiumReport as greek } from "@/app/(translations)/el/_components/practice";
import { premiumReport as spanish } from "@/app/(translations)/es/_components/practice";
import { premiumReport as german } from "@/app/(translations)/de/_components/practice";
import { premiumReport as portuguese } from "@/app/(translations)/pt-BR/_components/practice";
import { premiumReport as french } from "@/app/(translations)/fr/_components/practice";
import { checkoutParams } from "./payment";
import { payments, reconcile } from "./service";

function reply(state: string, data = {}, status = 200) {
  return Response.json({state, ...data}, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const config = payments();
  if (!config) return reply("disabled");
  const { live, origin, stripe } = config;
  if (request.headers.get("origin") !== origin || request.headers.get("content-type") !== "application/json") {
    return reply("denied", {}, 403);
  }
  const session = await auth()?.api.getSession({ headers: request.headers });
  const userId = session?.user.id;
  if (!userId || !session.user.emailVerified || request.headers.get("x-profile-owner") !== userId) {
    return reply("denied", {}, 403);
  }
  const body = await request.json().catch(() => null);
  if (!["check","buy"].includes(body?.action)) return reply("invalid", {}, 400);
  const locale = localeOf(body.locale);
  const saved = await prisma.savedResult.findUnique({
    where: { userId_slug: {userId, slug: "big-five"} }, select: { scores:true },
  });
  if (!saved || !practice(saved.scores)) return reply("missing");
  const where = { userId_live: { userId, live } };
  const purchases = prisma.reportPurchase;
  const fields = { userId, live, locale, attempt: randomUUID() };
  try {
    let order = await purchases.findUnique({where});
    let checkout;
    if (order?.state === "pending" && order.sessionId) {
      checkout = await reconcile(stripe, order);
      order = await purchases.findUnique({where});
    }
    if (order?.state === "paid") {
      const language = { en: premiumReport, el: greek, es: spanish, de: german, "pt-BR": portuguese, fr: french }[locale];
      return reply("paid", { live, ...language(saved.scores) });
    }
    if (order?.state === "revoked") return reply("revoked");
    if (body.action === "check") return reply(checkout?.status === "complete" ? "processing" : "offer", { live });
    if (!order) {
      order = await purchases.upsert({where, create: fields, update: {}});
    }
    if (order.state === "expired") {
      order = await purchases.update({
        where: { attempt: order.attempt, state: "expired" },
        data: { ...fields, state:"pending", sessionId:null, createdAt:new Date() },
      });
    }
    if (order.state !== "pending") return reply("processing");
    if (!order.sessionId) {
      checkout = await stripe.checkout.sessions.create(checkoutParams(order, origin), {
        idempotencyKey: order.attempt,
      });
      await purchases.update({where:{ attempt:order.attempt },data:{sessionId:checkout.id}});
    } else if (checkout?.id !== order.sessionId) {
      checkout = await reconcile(stripe, order);
    }
    if (checkout?.status !== "open" || !checkout.url) return reply("processing");
    return reply("redirect", {live, url:checkout.url});
  } catch {
    return reply("unavailable", {}, 503);
  }
}
