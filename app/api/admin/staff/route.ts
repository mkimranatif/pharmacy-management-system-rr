import { hashPassword } from "better-auth/crypto"
import { NextResponse } from "next/server"
import { z } from "zod"
import { authorizeStaff } from "@/lib/api-auth"
import { pool } from "@/lib/db"

const ROLE_VALUES = ["ADMIN", "PHARMACIST"] as const

const createStaffSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(254),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
  role: z.enum(ROLE_VALUES).default("PHARMACIST"),
  pharmacy: z
    .string()
    .trim()
    .max(120)
    .optional()
    .transform((value) => (value ? value : null)),
})

interface StaffRow {
  id: string
  name: string
  email: string
  role: string
  pharmacy: string | null
  createdAt: string
}

function toStaff(row: StaffRow) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role === "ADMIN" ? ("ADMIN" as const) : ("PHARMACIST" as const),
    pharmacy: row.pharmacy,
    createdAt: row.createdAt,
  }
}

export async function GET(request: Request) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const { rows } = await pool.query<StaffRow>(
      'SELECT id, name, email, role, pharmacy, "createdAt" FROM "user" ORDER BY "createdAt" DESC',
    )
    return NextResponse.json({ staff: rows.map(toStaff) })
  } catch (error) {
    console.error("[v0] Failed to list staff:", error)
    return NextResponse.json({ error: "Failed to load staff accounts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const parsed = createStaffSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid staff details" },
      { status: 400 },
    )
  }

  const { name, email, password, role, pharmacy } = parsed.data
  const client = await pool.connect()

  try {
    await client.query("BEGIN")

    const existing = await client.query<{ id: string }>(
      'SELECT id FROM "user" WHERE lower(email) = lower($1)',
      [email],
    )
    if (existing.rows.length > 0) {
      await client.query("ROLLBACK")
      return NextResponse.json({ error: "A staff account with this email already exists" }, { status: 409 })
    }

    const userId = crypto.randomUUID()
    const passwordHash = await hashPassword(password)

    const { rows } = await client.query<StaffRow>(
      `INSERT INTO "user" (id, name, email, "emailVerified", role, pharmacy, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, false, $4, $5, now(), now())
       RETURNING id, name, email, role, pharmacy, "createdAt"`,
      [userId, name, email, role, pharmacy],
    )

    await client.query(
      `INSERT INTO account (id, "accountId", "providerId", "userId", password, "createdAt", "updatedAt")
       VALUES ($1, $2, 'credential', $3, $4, now(), now())`,
      [crypto.randomUUID(), userId, userId, passwordHash],
    )

    await client.query("COMMIT")
    return NextResponse.json({ staff: toStaff(rows[0]) }, { status: 201 })
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {})
    console.error("[v0] Failed to create staff account:", error)
    return NextResponse.json({ error: "Failed to create staff account" }, { status: 500 })
  } finally {
    client.release()
  }
}
