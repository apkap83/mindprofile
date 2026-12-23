import { auth } from "@/app/api/auth/service";

async function handle(request: Request) {
  const service = auth();
  if (!service && new URL(request.url).pathname.endsWith("/get-session")) {
    return Response.json(null, { headers: { "Cache-Control": "no-store" } });
  }
  return service ? service.handler(request) : new Response(null, { status: 503 });
}

export { handle as GET, handle as POST };
