import { auth } from "@/app/api/auth/service";
import { mergeProgress, parseProgress } from "@/app/assessments/cognitive/progress";
import { prisma } from "@/lib/db";

export async function POST(request:Request) {
  const headers=request.headers;
  if (!process.env.BETTER_AUTH_URL || headers.get("origin")!==new URL(process.env.BETTER_AUTH_URL).origin ||
      headers.get("content-type")!=="application/json") return new Response(null,{status:403});
  const session=await auth()?.api.getSession({headers});
  const userId=session?.user.id;
  if (!userId || !session.user.emailVerified || headers.get("x-profile-owner")!==userId)
    return new Response(null,{status:403});
  const length=Number(headers.get("content-length"));
  if (!(length>0 && length<=20000)) return new Response(null,{status:413});
  const input=await request.json().catch(()=>null);
  if (!Array.isArray(input?.done)) return new Response(null,{status:400});
  const local=parseProgress(JSON.stringify(input));
  const result=await prisma.$transaction(async tx=>{
    // Serialize simultaneous syncs, including the first sync on a new account.
    await tx.$executeRaw`INSERT INTO "PuzzleProgress" ("userId","data") VALUES (${userId},'{}'::jsonb)
      ON CONFLICT ("userId") DO NOTHING`;
    const [row]=await tx.$queryRaw<{data:unknown}[]>`SELECT "data" FROM "PuzzleProgress" WHERE "userId"=${userId} FOR UPDATE`;
    const data=mergeProgress(parseProgress(JSON.stringify(row.data)),local);
    await tx.puzzleProgress.update({where:{userId},data:{data}});
    return data;
  });
  return Response.json(result,{headers:{"Cache-Control":"private, no-store"}});
}
