import { connection, type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  await connection()
  try {
    const saleId = request.nextUrl.searchParams.get("sale_id")

    // Mock receipt data
    const mockReceipts = [
      {
        id: "1",
        sale_id: "sale-001",
        receipt_number: "REC-001",
        created_at: new Date().toISOString(),
        printed_at: null,
      },
    ]

    const receipts = saleId ? mockReceipts.filter((r) => r.sale_id === saleId) : mockReceipts

    return NextResponse.json(receipts)
  } catch (error) {
    console.error("Error fetching receipts:", error)
    return NextResponse.json({ error: "Failed to fetch receipts" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  try {
    const body = await request.json()

    if (!body.sale_id) {
      return NextResponse.json({ error: "Sale ID required" }, { status: 400 })
    }

    const newReceipt = {
      id: Math.random().toString(36).substr(2, 9),
      sale_id: body.sale_id,
      receipt_number: `REC-${Date.now()}`,
      receipt_format: body.receipt_format || "STANDARD",
      created_at: new Date().toISOString(),
      printed_at: null,
    }

    return NextResponse.json(newReceipt, { status: 201 })
  } catch (error) {
    console.error("Error creating receipt:", error)
    return NextResponse.json({ error: "Failed to create receipt" }, { status: 500 })
  }
}
