import { connection, type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  await connection()
  try {
    const format = request.nextUrl.searchParams.get("format") || "csv"

    // Mock medicines data
    const medicines = [
      {
        id: 1,
        sku: "AMOX-500",
        name: "Amoxicillin 500mg",
        category: "Antibiotics",
        cost_price: 0.5,
        selling_price: 2.5,
      },
    ]

    if (format === "csv") {
      const csv = [
        ["SKU", "Name", "Category", "Cost Price", "Selling Price"],
        ...medicines.map((m) => [m.sku, m.name, m.category, m.cost_price, m.selling_price]),
      ]
        .map((row) => row.join(","))
        .join("\n")

      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": "attachment; filename=medicines.csv",
        },
      })
    }

    if (format === "json") {
      return NextResponse.json(medicines)
    }

    return NextResponse.json({ error: "Invalid format" }, { status: 400 })
  } catch (error) {
    console.error("Error exporting medicines:", error)
    return NextResponse.json({ error: "Export failed" }, { status: 500 })
  }
}
