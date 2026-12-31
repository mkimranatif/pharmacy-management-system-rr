import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    // Mock expiry alerts - replace with Supabase query
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)

    const mockAlerts = [
      {
        id: "1",
        medicine_name: "Amoxicillin 500mg",
        batch_number: "BATCH001",
        expiry_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        days_until_expiry: 10,
        quantity_in_stock: 25,
      },
      {
        id: "2",
        medicine_name: "Paracetamol 500mg",
        batch_number: "BATCH002",
        expiry_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        days_until_expiry: 5,
        quantity_in_stock: 50,
      },
    ]

    return NextResponse.json(mockAlerts)
  } catch (error) {
    console.error("Error fetching expiry alerts:", error)
    return NextResponse.json({ error: "Failed to fetch alerts" }, { status: 500 })
  }
}
