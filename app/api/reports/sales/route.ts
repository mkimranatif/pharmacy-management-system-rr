import { connection, type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

// Mock database - replace with real database
const daysAgo = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().split("T")[0]
}

const mockSales = [
  {
    id: 1,
    date: daysAgo(0),
    user_id: 2,
    subtotal: 15.5,
    discount_amount: 1.5,
    tax_amount: 0,
    total_amount: 14.0,
    receipt_number: "RCP-1705779600000",
    payment_method: "CASH",
    items: [
      { medicine_id: 1, quantity_sold: 5, unit_price_at_sale: 2.5, line_total: 12.5 },
      { medicine_id: 2, quantity_sold: 3, unit_price_at_sale: 1.0, line_total: 3.0 },
    ],
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    date: daysAgo(0),
    user_id: 2,
    subtotal: 8.5,
    discount_amount: 0,
    tax_amount: 0,
    total_amount: 8.5,
    receipt_number: "RCP-1705783200000",
    payment_method: "CARD",
    items: [{ medicine_id: 3, quantity_sold: 6, unit_price_at_sale: 1.5, line_total: 9.0 }],
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    date: daysAgo(4),
    user_id: 1,
    subtotal: 12.0,
    discount_amount: 0,
    tax_amount: 0,
    total_amount: 12.0,
    receipt_number: "RCP-1705600000000",
    payment_method: "CASH",
    items: [{ medicine_id: 1, quantity_sold: 4, unit_price_at_sale: 2.5, line_total: 10.0 }],
    created_at: new Date().toISOString(),
  },
]

const mockMedicines = [
  {
    id: 1,
    sku: "AMOX-500",
    name: "Amoxicillin 500mg",
    cost_price: 0.5,
    selling_price: 2.5,
  },
  {
    id: 2,
    sku: "PARA-500",
    name: "Paracetamol 500mg",
    cost_price: 0.2,
    selling_price: 1.0,
  },
  {
    id: 3,
    sku: "IBUPROFEN-400",
    name: "Ibuprofen 400mg",
    cost_price: 0.3,
    selling_price: 1.5,
  },
]

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  await connection()
  try {
    const searchParams = request.nextUrl.searchParams
    const period = searchParams.get("period") || "today" // today, week, month
    const dateFilter = searchParams.get("date") // specific date

    let filteredSales = mockSales

    // Filter by period
    if (dateFilter) {
      filteredSales = filteredSales.filter((s) => s.date === dateFilter)
    } else if (period === "week") {
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      filteredSales = filteredSales.filter((s) => new Date(s.date) >= sevenDaysAgo)
    } else if (period === "month") {
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      filteredSales = filteredSales.filter((s) => new Date(s.date) >= thirtyDaysAgo)
    } else {
      // today
      const today = new Date().toISOString().split("T")[0]
      filteredSales = filteredSales.filter((s) => s.date === today)
    }

    // Calculate totals
    const totalSales = filteredSales.length
    const totalRevenue = filteredSales.reduce((sum, s) => sum + s.total_amount, 0)
    const totalCost = filteredSales.reduce((sum, s) => {
      return (
        sum +
        s.items.reduce((itemSum, item) => {
          const medicine = mockMedicines.find((m) => m.id === item.medicine_id)
          return itemSum + (medicine ? medicine.cost_price * item.quantity_sold : 0)
        }, 0)
      )
    }, 0)
    const totalProfit = totalRevenue - totalCost
    const profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : "0"

    // Calculate items sold
    const itemsSold = filteredSales.reduce(
      (sum, s) => sum + s.items.reduce((itemSum, item) => itemSum + item.quantity_sold, 0),
      0,
    )

    // Top selling medicines
    const medicineStats = new Map<number, { name: string; quantity: number; revenue: number; profit: number }>()

    filteredSales.forEach((sale) => {
      sale.items.forEach((item) => {
        const medicine = mockMedicines.find((m) => m.id === item.medicine_id)
        if (!medicine) return

        const existingStats = medicineStats.get(item.medicine_id) || {
          name: medicine.name,
          quantity: 0,
          revenue: 0,
          profit: 0,
        }

        medicineStats.set(item.medicine_id, {
          name: existingStats.name,
          quantity: existingStats.quantity + item.quantity_sold,
          revenue: existingStats.revenue + item.line_total,
          profit: existingStats.profit + (item.line_total - medicine.cost_price * item.quantity_sold),
        })
      })
    })

    const topSelling = Array.from(medicineStats.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10)

    return NextResponse.json({
      period,
      summary: {
        total_sales: totalSales,
        total_items_sold: itemsSold,
        total_revenue: Number.parseFloat(totalRevenue.toFixed(2)),
        total_cost: Number.parseFloat(totalCost.toFixed(2)),
        total_profit: Number.parseFloat(totalProfit.toFixed(2)),
        profit_margin: Number.parseFloat(profitMargin),
      },
      top_selling: topSelling,
      sales: filteredSales,
    })
  } catch (error) {
    console.error("Error generating sales report:", error)
    return NextResponse.json({ error: "Failed to generate report" }, { status: 500 })
  }
}
