import { connection, type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  await connection()
  try {
    const format = request.nextUrl.searchParams.get("format") || "csv"
    const period = request.nextUrl.searchParams.get("period") || "today"

    // Mock sales data
    const sales = [
      { receipt_number: "REC-001", date: "2025-12-25", total_amount: 50.0, payment_method: "CASH" },
      { receipt_number: "REC-002", date: "2025-12-25", total_amount: 75.5, payment_method: "CARD" },
    ]

    if (format === "csv") {
      const csv = [
        ["Receipt #", "Date", "Total", "Payment Method"],
        ...sales.map((s) => [s.receipt_number, s.date, s.total_amount, s.payment_method]),
      ]
        .map((row) => row.join(","))
        .join("\n")

      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename=sales_${period}.csv`,
        },
      })
    }

    return NextResponse.json(sales)
  } catch (error) {
    console.error("Error exporting sales:", error)
    return NextResponse.json({ error: "Export failed" }, { status: 500 })
  }
}
