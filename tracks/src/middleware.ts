import { NextResponse, type NextRequest } from "next/server";
import { readSessionUser, SESSION_COOKIE } from "@/shared/session";

const PUBLIC_PATHS = ["/login"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const isApiAuth =
    pathname.startsWith("/api/auth/login") || pathname.startsWith("/api/auth/logout");
  if (isApiAuth) return NextResponse.next();

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const user = await readSessionUser(token);
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p);

  if (!user && !isPublic && !pathname.startsWith("/api/auth/login")) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Нужен вход" }, { status: 401 });
    }
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (user && pathname === "/login") {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    if (!user || user.role !== "admin") {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Только админ" }, { status: 403 });
      }
      const url = req.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
