import { Prisma } from "@prisma/client";
import { auth } from "@/app/api/auth/service";
import { prisma } from "@/lib/db";
import { quizzes } from "@/lib/components/catalog";
import { facets } from "@/app/assessments/facets";

async function results(request: Request) {
  const session = await auth()?.api.getSession({ headers: request.headers });
  if (!session?.user.emailVerified) return new Response(null, { status: 401 });
  const userId = session.user.id;
  if (request.headers.get("x-profile-owner") !== userId) return new Response(null, { status: 403 });
  const headers = { "Cache-Control": "private, no-store" };
  if (request.method === "GET") {
    const rows = await prisma.savedResult.findMany({
      where: { userId },
      select: { slug: true, label: true, scores: true, savedAt: true, history: true },
      orderBy: { savedAt: "desc" },
    });
    return Response.json(rows.map(({ slug, label, scores, savedAt, history }) => ({
      slug, date: savedAt.getTime(), ...(history !== null && { history }), ...(label ? { label } : { scores }),
    })), { headers });
  }
  if (request.headers.get("origin") !== new URL(process.env.BETTER_AUTH_URL!).origin ||
      request.headers.get("content-type") !== "application/json") return new Response(null, { status: 403 });
  const invalid = () => new Response(null, { status: 400 });
  const text = await request.text();
  if (text.length > 1024) return invalid();
  let body;
  try { body = JSON.parse(text); } catch { return invalid(); }
  const slug = body?.slug;
  const count = slug === "big-five" ? 5 : facets.some(f => f.slug === slug) ? 1 : 0;
  if (!count && !quizzes.some(q => q.slug === slug)) return invalid();
  if (request.method === "PATCH") {
    if (typeof body.enabled !== "boolean" || !Number.isSafeInteger(body.date)) return invalid();
    const savedAt = new Date(body.date);
    if (!Number.isFinite(savedAt.getTime())) return invalid();
    const updated = await prisma.savedResult.updateMany({
      where: { userId, slug, savedAt, ...(body.enabled && { history: { equals: Prisma.DbNull } }) },
      data: { history: body.enabled ? [] : Prisma.DbNull },
      // Enabling twice must never wipe a previously recorded comparison.
    });
    if (!updated.count) return new Response(null, { status: 409, headers });
  } else if (request.method === "DELETE") {
    await prisma.savedResult.deleteMany({ where: { userId, slug } });
  } else {
    if (count) {
      if (!Array.isArray(body.scores) || body.scores.length !== count ||
          !body.scores.every((n: number) => Number.isInteger(n) && n >= 10 && n <= 50)) return invalid();
    } else if (typeof body.label !== "string" || !body.label.trim() || body.label.length > 150) return invalid();
    if (body.saveId !== undefined && (typeof body.saveId !== "string" ||
        !/^[a-f0-9-]{36}$/i.test(body.saveId))) return invalid();
    const data = { saveId: body.saveId ?? null, scores: count ? body.scores : [], label: count ? null : body.label, savedAt: new Date() };
    await prisma.savedResult.upsert({
      where: { userId_slug: { userId, slug } },
      create: { userId, slug, ...data }, update: data,
    });
  }
  return new Response(null, { status: 204, headers });
}

export { results as GET, results as PUT, results as PATCH, results as DELETE };
