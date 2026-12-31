import type { NextRequest } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const dailyMetrics = {
      totalMedicines: 27,
      totalRevenue: 4800.5,
      stockOutCount: 2,
      expiringCount: 3,
      todaysSales: 12,
      todaysPurchases: 2,
      purchaseAmount: 15000,
      paidAmount: 12000,
    }

    return Response.json(dailyMetrics)
  } catch (error) {
    console.error("[v0] Error fetching daily metrics:", error)
    return Response.json({ error: "Failed to fetch metrics" }, { status: 500 })
  }
}
