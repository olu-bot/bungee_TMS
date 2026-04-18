import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { getAuthSecretForEdge } from "@/lib/auth-secret-edge";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: getAuthSecretForEdge() });
  const isSignedIn = !!token;
  const isAuthPage = req.nextUrl.pathname.startsWith("/sign-in");
  const isPublicHome = req.nextUrl.pathname === "/";

  if (!isSignedIn && !isAuthPage && !isPublicHome) {
    const url = req.nextUrl.clone();
    url.pathname = "/sign-in";
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  if (isSignedIn && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
