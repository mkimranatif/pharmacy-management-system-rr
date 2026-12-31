import { hashPassword } from "better-auth/crypto"
import { NextResponse } from "next/server"
import { z } from "zod"
import { authorizeStaff } from "@/lib/api-auth"
import { pool } from "@/lib/db"

const ROLE_VALUES = ["ADMIN", "PHARMACIST"] as const

const updateStaffSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(100).optional(),
    role: z.enum(ROLE_VALUES).optional(),
    pharmacy: z
      .string()
      .trim()
      .max(120)
      .nullable()
      .optional()
      .transform((value) => (value === "" ? null : value)),
    password: z.string().min(8, "Password must be at least 8 characters").max(128).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "No changes were provided",
  })

interface TargetRow {
  id: string
  name: string
  email: string
  role: string
  pharmacy: string | null
  createdAt: string
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  const { id } = await params

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const parsed = updateStaffSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid staff details" },
      { status: 400 },
    )
  }

  const { name, role, pharmacy, password } = parsed.data
  const isSelf = access.session.userId === id

  if (isSelf && role !== undefined) {
    return NextResponse.json({ error: "You cannot change your own role" }, { status: 400 })
  }
  if (isSelf && password !== undefined) {
    return NextResponse.json(
      { error: "Use account settings to change your own password" },
      { status: 400 },
    )
  }

  const client = await pool.connect()

  try {
    await client.query("BEGIN")

    const targetResult = await client.query<TargetRow>(
      'SELECT id, name, email, role, pharmacy, "createdAt" FROM "user" WHERE id = $1 FOR UPDATE',
      [id],
    )
    const target = targetResult.rows[0]
    if (!target) {
      await client.query("ROLLBACK")
      return NextResponse.json({ error: "Staff account not found" }, { status: 404 })
    }

    if (role === "PHARMACIST" && target.role === "ADMIN") {
      const admins = await client.query<{ count: number }>(
        'SELECT count(*)::int AS count FROM "user" WHERE role = $1',
        ["ADMIN"],
      )
      if ((admins.rows[0]?.count ?? 0) <= 1) {
        await client.query("ROLLBACK")
        return NextResponse.json({ error: "At least one administrator is required" }, { status: 400 })
      }
    }

    const updated = await client.query<TargetRow>(
      `UPDATE "user"
       SET name = COALESCE($2, name),
           role = COALESCE($3, role),
           pharmacy = CASE WHEN $4::boolean THEN $5 ELSE pharmacy END,
           "updatedAt" = now()
       WHERE id = $1
       RETURNING id, name, email, role, pharmacy, "createdAt"`,
      [id, name ?? null, role ?? null, pharmacy !== undefined, pharmacy ?? null],
    )

    if (password !== undefined) {
      const passwordHash = await hashPassword(password)
      const credentialAccount = await client.query<{ id: string }>(
        `SELECT id FROM account WHERE "userId" = $1 AND "providerId" = 'credential'`,
        [id],
      )

      if (credentialAccount.rows[0]) {
        await client.query(
          `UPDATE account SET password = $2, "updatedAt" = now() WHERE id = $1`,
          [credentialAccount.rows[0].id, passwordHash],
        )
      } else {
        await client.query(
          `INSERT INTO account (id, "accountId", "providerId", "userId", password, "createdAt", "updatedAt")
           VALUES ($1, $2, 'credential', $2, $3, now(), now())`,
          [crypto.randomUUID(), id, passwordHash],
        )
      }

      // Force the staff member to sign in again with the new password.
      await client.query(`DELETE FROM session WHERE "userId" = $1`, [id])
    }

    await client.query("COMMIT")

    const row = updated.rows[0]
    return NextResponse.json({
      staff: {
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role === "ADMIN" ? "ADMIN" : "PHARMACIST",
        pharmacy: row.pharmacy,
        createdAt: row.createdAt,
      },
    })
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {})
    console.error("[v0] Failed to update staff account:", error)
    return NextResponse.json({ error: "Failed to update staff account" }, { status: 500 })
  } finally {
    client.release()
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  const { id } = await params

  if (access.session.userId === id) {
    return NextResponse.json({ error: "You cannot delete your own account" }, { status: 400 })
  }

  const client = await pool.connect()

  try {
    await client.query("BEGIN")

    const targetResult = await client.query<{ id: string; role: string }>(
      'SELECT id, role FROM "user" WHERE id = $1 FOR UPDATE',
      [id],
    )
    const target = targetResult.rows[0]
    if (!target) {
      await client.query("ROLLBACK")
      return NextResponse.json({ error: "Staff account not found" }, { status: 404 })
    }

    if (target.role === "ADMIN") {
      const admins = await client.query<{ count: number }>(
        'SELECT count(*)::int AS count FROM "user" WHERE role = $1',
        ["ADMIN"],
      )
      if ((admins.rows[0]?.count ?? 0) <= 1) {
        await client.query("ROLLBACK")
        return NextResponse.json({ error: "At least one administrator is required" }, { status: 400 })
      }
    }

    await client.query(`DELETE FROM session WHERE "userId" = $1`, [id])
    await client.query(`DELETE FROM account WHERE "userId" = $1`, [id])
    await client.query(`DELETE FROM "user" WHERE id = $1`, [id])
    await client.query("COMMIT")

    return NextResponse.json({ ok: true })
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {})
    console.error("[v0] Failed to delete staff account:", error)
    return NextResponse.json({ error: "Failed to delete staff account" }, { status: 500 })
  } finally {
    client.release()
  }
}
