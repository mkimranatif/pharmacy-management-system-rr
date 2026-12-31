import { unstable_rethrow } from "next/navigation"
import { connection, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export type UserRole = "ADMIN" | "PHARMACIST"

export interface StaffSession {
  userId: string
  email: string
  name: string
  role: UserRole
}

type Authorized = { ok: true; session: StaffSession }
type Rejected = { ok: false; response: NextResponse }

/**
 * Verifies the caller's Better Auth session on the server and, when
 * `adminOnly` is set, requires the server-side ADMIN role. Every API route
 * must call this before reading or mutating data.
 */
export async function authorizeStaff(
  request: Request,
  options: { adminOnly?: boolean } = {},
): Promise<Authorized | Rejected> {
  // Every protected route depends on the request's session cookie, so it must
  // always render per-request and never be prerendered at build time.
  await connection()

  let session: Awaited<ReturnType<typeof auth.api.getSession>>

  try {
    session = await auth.api.getSession({ headers: request.headers })
  } catch (error) {
    // Let Next.js handle its own control-flow errors (redirects, prerender
    // bailouts) instead of turning them into a 503 response.
    unstable_rethrow(error)
    console.error("[v0] Failed to verify session:", error)
    return {
      ok: false,
      response: NextResponse.json({ error: "Authentication service unavailable" }, { status: 503 }),
    }
  }

  if (!session?.user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Authentication required" }, { status: 401 }),
    }
  }

  const role: UserRole = (session.user as { role?: string }).role === "ADMIN" ? "ADMIN" : "PHARMACIST"

  if (options.adminOnly && role !== "ADMIN") {
    return {
      ok: false,
      response: NextResponse.json({ error: "Administrator access required" }, { status: 403 }),
    }
  }

  return {
    ok: true,
    session: {
      userId: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role,
    },
  }
}
