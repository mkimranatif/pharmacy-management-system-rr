import { connection, type NextRequest, NextResponse } from "next/server"
import { medicineCatalog } from "@/lib/mock-catalog"
import { authorizeStaff } from "@/lib/api-auth"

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
  user_id: string
  subtotal: number
  discount_amount: number
  tax_amount: number
  total_amount: number
  receipt_number: string
  payment_method: string
  items: SaleItem[]
  created_at: string
}

const MAX_QUANTITY_PER_LINE = 1000

const roundCurrency = (value: number) => Math.round(value * 100) / 100

// Mock database - replace with real database
const mockSales: Sale[] = []

// GET - Fetch sales (Administrators only; sales history contains customer and revenue data)
export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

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

// POST - Record a sale. Prices and totals are always derived from the catalog on the server.
export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  try {
    const body = await request.json()

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Invalid sale data" }, { status: 400 })
    }

    const items: SaleItem[] = []
    let subtotal = 0

    for (const rawItem of body.items) {
      const medicineId = Number(rawItem?.medicine_id)
      const quantity = Number(rawItem?.quantity_sold)
      const medicine = medicineCatalog.find((m) => m.id === medicineId)

      if (!medicine) {
        return NextResponse.json({ error: "Unknown medicine in sale" }, { status: 400 })
      }

      if (!Number.isInteger(quantity) || quantity <= 0 || quantity > MAX_QUANTITY_PER_LINE) {
        return NextResponse.json({ error: "Invalid quantity" }, { status: 400 })
      }

      const rawBatchId = rawItem?.batch_id
      const batchId = rawBatchId === undefined || rawBatchId === null ? undefined : Number(rawBatchId)
      if (batchId !== undefined && (!Number.isInteger(batchId) || batchId <= 0)) {
        return NextResponse.json({ error: "Invalid batch" }, { status: 400 })
      }

      const unitPrice = medicine.selling_price
      const lineTotal = roundCurrency(unitPrice * quantity)
      subtotal = roundCurrency(subtotal + lineTotal)

      items.push({
        medicine_id: medicine.id,
        ...(batchId !== undefined ? { batch_id: batchId } : {}),
        quantity_sold: quantity,
        unit_price_at_sale: unitPrice,
        line_total: lineTotal,
      })
    }

    const discountAmount = Number(body.discount_amount ?? 0)
    const taxAmount = Number(body.tax_amount ?? 0)

    if (!Number.isFinite(discountAmount) || discountAmount < 0 || discountAmount > subtotal) {
      return NextResponse.json({ error: "Invalid discount" }, { status: 400 })
    }

    if (!Number.isFinite(taxAmount) || taxAmount < 0 || taxAmount > subtotal) {
      return NextResponse.json({ error: "Invalid tax amount" }, { status: 400 })
    }

    const totalAmount = roundCurrency(subtotal - discountAmount + taxAmount)
    const paymentMethod =
      typeof body.payment_method === "string" && body.payment_method.trim()
        ? body.payment_method.trim().slice(0, 30)
        : "CASH"

    const receiptNumber = `RCP-${Date.now()}`

    const newSale: Sale = {
      id: mockSales.length + 1,
      date: new Date().toISOString().split("T")[0],
      user_id: access.session.userId,
      subtotal,
      discount_amount: discountAmount,
      tax_amount: taxAmount,
      total_amount: totalAmount,
      receipt_number: receiptNumber,
      payment_method: paymentMethod,
      items,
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
