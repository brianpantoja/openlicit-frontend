import { NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = ["/login", "/register", "/"];

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const token = req.cookies.get("secop_token")?.value;

  // --------------------------
  // 🔹 1. No hay token -> proteger rutas privadas
  // --------------------------
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p);
  console.log({ hastoken: !!token, isPublic });

  if (!token && !isPublic) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl); // ✅ redirige correctamente
  }

  // --------------------------
  // 🔹 2. Si ya está logueado y quiere acceder a login/register
  // --------------------------
  if (token && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // --------------------------
  // 🔹 3. Evitar cache en dashboard
  // --------------------------
  if (token && pathname.startsWith("/dashboard")) {
    const response = NextResponse.next();
    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
    response.headers.set("Surrogate-Control", "no-store");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico|images).*)",
};
