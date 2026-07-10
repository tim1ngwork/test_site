import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED: readonly string[] = ["/account", "/admin"];

/**
 * Защита приватных разделов: пока нет валидной HMAC-сессии — редиректим
 * на /auth/login. Админка дополнительно проверяет роль уже в layout.tsx.
 */
export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtected = PROTECTED.some(
    (p) => path === p || path.startsWith(p + "/"),
  );
  if (isProtected && !req.cookies.has("session")) {
    const url = req.nextUrl.clone();
    url.pathname = "/auth/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
