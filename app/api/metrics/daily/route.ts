import type { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Mock data for daily metrics
    const dailyMetrics = {
      today: {
        sales_count: 12,
        sales_amount: 4800.5,
        received_amount: 4200.5,
        purchases_count: 2,
        purchase_amount: 15000,
        paid_amount: 12000,
      },
      today_7_days: {
        sales_count: 87,
        sales_amount: 32450.75,
        purchases_count: 14,
        purchase_amount: 95000,
      },
      today_30_days: {
        sales_count: 320,
        sales_amount: 125600.5,
        purchases_count: 52,
        purchase_amount: 385000,
      },
    }

    return Response.json(dailyMetrics)
  } catch (error) {
    console.error("[v0] Error fetching daily metrics:", error)
    return Response.json({ error: "Failed to fetch metrics" }, { status: 500 })
  }
}
