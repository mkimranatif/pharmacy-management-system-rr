import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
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
  try {
    const data = await request.json()
    return NextResponse.json({ message: "Interaction added", data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add interaction" }, { status: 500 })
  }
}
