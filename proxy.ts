import { NextResponse, type NextRequest } from "next/server";
import { localeOf } from "./lib/i18n/locale";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const preferred = localeOf(request.cookies.get("mp_language")?.value);
  if (pathname === "/" && !search && preferred !== "en" && request.headers.get("sec-fetch-site") === "none") {
    const response = NextResponse.redirect(new URL("/" + preferred, request.url));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  const headers = new Headers(request.headers);
  headers.set("x-mp-locale", localeOf(pathname.split("/")[1]));
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!api/|_next/|.*\\..*).*)"] };
