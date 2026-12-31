import { connection, type NextRequest, NextResponse } from "next/server"
import { createInitialBatches, medicineCatalog } from "@/lib/mock-catalog"
import { authorizeStaff } from "@/lib/api-auth"

const mockBatches = createInitialBatches()

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  await connection()
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q")?.toLowerCase()

    if (!query || query.length < 1) {
      return NextResponse.json([])
    }

    const results = medicineCatalog
      .filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.sku.toLowerCase().includes(query) ||
          m.category.toLowerCase().includes(query),
      )
      .map((m) => {
        const batches = mockBatches.filter((b) => b.medicine_id === m.id)
        const totalStock = batches.reduce((sum, b) => sum + b.quantity_in_stock, 0)

        return {
          ...m,
          batches,
          total_stock: totalStock,
        }
      })

    return NextResponse.json(results)
  } catch (error) {
    console.error("Error searching medicines:", error)
    return NextResponse.json({ error: "Failed to search medicines" }, { status: 500 })
  }
}
