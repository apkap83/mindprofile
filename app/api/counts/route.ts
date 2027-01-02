import { validCount, trafficDimensions } from "@/lib/counts";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const headers = request.headers;
  if (headers.get("origin") !== new URL(request.url).origin ||
      headers.get("x-mp-counts") !== "opt-in" || headers.has("cookie")) {
    return new Response(null, { status: 403 });
  }
  const length = Number(headers.get("content-length"));
  if (headers.get("content-type") !== "application/json" || !(length > 0 && length <= 128)) {
    return new Response(null, { status: 400 });
  }
  const row = await request.json().catch(() => null);
  if (!validCount(row)) return new Response(null, { status: 400 });
  const { category, stage, locale } = row;
  const dimensions=category==="traffic" && stage.includes(":")
    ? trafficDimensions(stage,headers.get("x-vercel-ip-country")) : [stage];
  await prisma.$executeRaw`
    INSERT INTO "ConversionCount" ("day", "locale", "category", "stage", "total")
    SELECT (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date, ${locale}, ${category}, value, 1
    FROM jsonb_array_elements_text(${JSON.stringify(dimensions)}::jsonb) ORDER BY value
    ON CONFLICT ("day", "locale", "category", "stage")
    DO UPDATE SET "total" = "ConversionCount"."total" + 1
  `;
  return new Response(null, { status: 204 });
}
