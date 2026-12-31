import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const expenses = [
      { id: "1", category: "RENT", description: "Monthly rent - January", amount: 5000, date: "2024-01-01" },
      { id: "2", category: "ELECTRICITY", description: "Electric bill - January", amount: 800, date: "2024-01-05" },
    ]
    return NextResponse.json(expenses)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const data = await request.json()
    return NextResponse.json({ message: "Expense created", data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create expense" }, { status: 500 })
  }
}
