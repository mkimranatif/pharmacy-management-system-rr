import { type NextRequest, NextResponse } from "next/server"

// Mock database
const mockMedicines = [
  {
    id: 1,
    sku: "AMOX-500",
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    cost_price: 0.5,
    selling_price: 2.5,
    reorder_level: 20,
  },
  {
    id: 2,
    sku: "PARA-500",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    cost_price: 0.2,
    selling_price: 1.0,
    reorder_level: 50,
  },
  {
    id: 3,
    sku: "IBUPROFEN-400",
    name: "Ibuprofen 400mg",
    category: "Pain Relief",
    cost_price: 0.3,
    selling_price: 1.5,
    reorder_level: 30,
  },
]

const mockBatches = [
  {
    id: 1,
    medicine_id: 1,
    batch_number: "BATCH-2025-001",
    quantity_in_stock: 100,
    expiry_date: "2026-12-31",
    date_received: "2025-01-15",
    supplier_name: "PharmaCorp Supplies",
  },
  {
    id: 2,
    medicine_id: 2,
    batch_number: "BATCH-2025-002",
    quantity_in_stock: 250,
    expiry_date: "2026-06-30",
    date_received: "2025-01-20",
    supplier_name: "Health Distributors Ltd",
  },
  {
    id: 3,
    medicine_id: 3,
    batch_number: "BATCH-2025-003",
    quantity_in_stock: 75,
    expiry_date: "2027-03-15",
    date_received: "2025-01-10",
    supplier_name: "PharmaCorp Supplies",
  },
]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q")?.toLowerCase()

    if (!query || query.length < 1) {
      return NextResponse.json([])
    }

    const results = mockMedicines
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
