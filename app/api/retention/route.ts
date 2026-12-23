import { timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/db";
import { expire } from "./policy";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const token = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (!secret || secret.length < 16 || token.length !== expected.length || !timingSafeEqual(token, expected)) {
    return new Response(null, { status: 401 });
  }
  const enabled = process.env.VERCEL_ENV === "production" && process.env.QUIZ_RETENTION_MODE !== "preview";
  const now = new Date();
  const summary = await expire(prisma.quizResult, now, enabled);
  if (enabled) {
    await prisma.session.deleteMany({ where: { expiresAt: { lt: now } } });
    await prisma.verification.deleteMany({ where: { expiresAt: { lt: now } } });
    await prisma.rateLimit.deleteMany({ where: { lastRequest: { lt: BigInt(now.getTime() - 86400000) } } });
  }
  console.info("Quiz retention", summary);
  return Response.json(summary, { headers: { "Cache-Control": "no-store" } });
}
