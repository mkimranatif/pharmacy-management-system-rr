import { connection, type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  await connection()
  try {
    const medicineId = request.nextUrl.searchParams.get("medicine_id")

    // Mock adjustments - replace with Supabase query
    const mockAdjustments = [
      {
        id: "1",
        medicine_name: "Amoxicillin 500mg",
        adjustment_type: "DAMAGED",
        quantity_changed: -5,
        reason: "Damaged during inventory count",
        created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        user_name: "John Admin",
      },
    ]

    return NextResponse.json(medicineId ? mockAdjustments.filter((a) => a.id === medicineId) : mockAdjustments)
  } catch (error) {
    console.error("Error fetching adjustments:", error)
    return NextResponse.json({ error: "Failed to fetch adjustments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const body = await request.json()

    // Validate
    if (!body.medicine_id || !body.adjustment_type || !body.quantity_changed || !body.reason) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In production, insert into Supabase stock_adjustments table
    console.log("[v0] Stock adjustment:", body)

    return NextResponse.json(
      {
        id: Math.random().toString(36).substr(2, 9),
        ...body,
        created_at: new Date().toISOString(),
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating adjustment:", error)
    return NextResponse.json({ error: "Failed to create adjustment" }, { status: 500 })
  }
}
