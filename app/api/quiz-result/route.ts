import { sharingEnabled } from "../retention/config";
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/db";
import { quizzes } from "@/lib/components/catalog";

const slugs = new Set(quizzes.map(q => q.slug === "who-are-you-really" ? "test1" : q.slug));

async function readBody(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return null;
  const text = await req.text();
  if (text.length > 12000) return null;
  try { return JSON.parse(text); } catch { return null; }
}

export async function POST(req: Request) {
  const body = await readBody(req);
  if (body?.consent !== "quiz-improvement-v1" || !slugs.has(body.quizSlug) ||
      !Number.isInteger(body.score) || body.score < 0 || body.score > 250 ||
      typeof body.result !== "string" || body.result.length > 150 ||
      !body.answers || typeof body.answers !== "object" || Array.isArray(body.answers)) {
    return new Response(null, { status: 400 });
  }
  // Do not collect new submissions until the production cleanup job can authenticate.
  if (!sharingEnabled()) return new Response(null, { status: 503 });
  const receipt = randomUUID();
  await prisma.quizResult.create({
    data: {
      id: receipt, score: body.score, result: body.result, quizSlug: body.quizSlug,
      answers: { ...body.answers, consent: body.consent },
    },
  });
  return Response.json({ receipt }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(req: Request) {
  const body = await readBody(req);
  if (typeof body?.receipt !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(body.receipt)) {
    return new Response(null, { status: 400 });
  }
  await prisma.quizResult.deleteMany({ where: { id: body.receipt } });
  return Response.json({ removed: true }, { headers: { "Cache-Control": "no-store" } });
}
