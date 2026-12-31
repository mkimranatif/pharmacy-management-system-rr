import { NextResponse, type NextRequest } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

const PUBLIC_PAGES = new Set(["/", "/auth/login", "/auth/signup"])

/**
 * Optimistic navigation guard only: redirects visitors without a session
 * cookie away from app pages. Real authorization happens in route handlers
 * via `authorizeStaff`, which validates the session against the database.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/api") || PUBLIC_PAGES.has(pathname)) {
    return NextResponse.next()
  }

  const hasSessionCookie = Boolean(getSessionCookie(request))
  if (!hasSessionCookie) {
    const loginUrl = new URL("/auth/login", request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)"],
}
