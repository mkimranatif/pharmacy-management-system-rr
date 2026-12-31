import { connection, type NextRequest, NextResponse } from "next/server"

interface SaleItem {
  medicine_id: number
  batch_id?: number
  quantity_sold: number
  unit_price_at_sale: number
  line_total: number
}

interface Sale {
  id: number
  date: string
  user_id: number
  subtotal: number
  discount_amount: number
  tax_amount: number
  total_amount: number
  receipt_number: string
  payment_method: string
  items: SaleItem[]
  created_at: string
}

// Mock database - replace with real database
const mockSales: Sale[] = []

// GET - Fetch sales (with optional date filtering)
export async function GET(request: NextRequest) {
  await connection()
  try {
    const searchParams = request.nextUrl.searchParams
    const dateFilter = searchParams.get("date")

    let sales = mockSales

    if (dateFilter) {
      sales = sales.filter((s) => s.date === dateFilter)
    }

    return NextResponse.json(sales)
  } catch (error) {
    console.error("Error fetching sales:", error)
    return NextResponse.json({ error: "Failed to fetch sales" }, { status: 500 })
  }
}

// POST - Record a sale
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Invalid sale data" }, { status: 400 })
    }

    // Generate receipt number
    const receiptNumber = `RCP-${Date.now()}`

    const newSale = {
      id: mockSales.length + 1,
      date: new Date().toISOString().split("T")[0],
      user_id: body.user_id ?? 1,
      subtotal: body.subtotal,
      discount_amount: body.discount_amount || 0,
      tax_amount: body.tax_amount || 0,
      total_amount: body.total_amount,
      receipt_number: receiptNumber,
      payment_method: body.payment_method || "CASH",
      items: body.items, // Array of { medicine_id, batch_id, quantity_sold, unit_price_at_sale, line_total }
      created_at: new Date().toISOString(),
    }

    mockSales.push(newSale)

    return NextResponse.json(
      {
        id: newSale.id,
        receipt_number: receiptNumber,
        total_amount: newSale.total_amount,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating sale:", error)
    return NextResponse.json({ error: "Failed to create sale" }, { status: 500 })
  }
}
