import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const returns = [
      {
        id: "1",
        returnNumber: "RET-001",
        saleDate: "2024-01-10",
        returnDate: "2024-01-12",
        reason: "Damaged packaging",
        medicines: "Paracetamol 500mg x 2 strips",
        quantity: 20,
        refundAmount: 450.0,
        status: "APPROVED",
      },
    ]
    return NextResponse.json(returns)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch returns" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    return NextResponse.json({ message: "Return created", data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create return" }, { status: 500 })
  }
}
