import { auth } from "@/app/api/auth/service";
import { prisma } from "@/lib/db";
import { quizzes } from "@/lib/components/catalog";
import { facets } from "@/app/assessments/facets";
import { sharingEnabled } from "../retention/config";
import { cutoff } from "../retention/policy";

async function results(request: Request) {
  const session = await auth()?.api.getSession({ headers: request.headers });
  if (!session?.user.emailVerified) return new Response(null, { status: 401 });
  const userId = session.user.id;
  if (request.headers.get("x-profile-owner") !== userId) return new Response(null, { status: 403 });
  const headers = { "Cache-Control": "private, no-store" };
  if (request.method === "GET") {
    const rows = await prisma.savedResult.findMany({
      where: { userId, savedAt: { gte: cutoff(new Date()) } },
      select: { slug: true, label: true, scores: true, savedAt: true },
      orderBy: { savedAt: "desc" },
    });
    return Response.json(rows.map(({ slug, label, scores, savedAt }) => ({
      slug, date: savedAt.getTime(), ...(label ? { label } : { scores }),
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
  if (request.method === "DELETE") {
    await prisma.savedResult.deleteMany({ where: { userId, slug } });
  } else {
    if (process.env.VERCEL_ENV === "production" && !sharingEnabled()) return new Response(null, { status: 503 });
    if (count) {
      if (!Array.isArray(body.scores) || body.scores.length !== count ||
          !body.scores.every((n: number) => Number.isInteger(n) && n >= 10 && n <= 50)) return invalid();
    } else if (typeof body.label !== "string" || !body.label.trim() || body.label.length > 150) return invalid();
    const data = { scores: count ? body.scores : [], label: count ? null : body.label, savedAt: new Date() };
    await prisma.savedResult.upsert({
      where: { userId_slug: { userId, slug } },
      create: { userId, slug, ...data }, update: data,
    });
  }
  return new Response(null, { status: 204, headers });
}

export { results as GET, results as PUT, results as DELETE };
