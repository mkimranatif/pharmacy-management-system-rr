import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const members = [
      {
        id: "1",
        customerName: "John Doe",
        email: "john@example.com",
        phone: "+1-555-0101",
        totalSpent: 5250,
        points: 525,
        tier: "GOLD",
        joinDate: "2023-01-15",
      },
    ]
    return NextResponse.json(members)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch loyalty members" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const data = await request.json()
    return NextResponse.json({ message: "Member added", data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add member" }, { status: 500 })
  }
}
