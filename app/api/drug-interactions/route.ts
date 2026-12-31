import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  try {
    const interactions = [
      {
        id: "1",
        drug1: "Warfarin",
        drug2: "Aspirin",
        severity: "CRITICAL",
        description: "Combined use increases bleeding risk significantly",
      },
    ]
    return NextResponse.json(interactions)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch interactions" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const data = await request.json()
    return NextResponse.json({ message: "Interaction added", data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add interaction" }, { status: 500 })
  }
}
