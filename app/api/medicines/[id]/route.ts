import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

// Mock database
const mockMedicines = [
  {
    id: 1,
    sku: "AMOX-500",
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    description: "Penicillin-type antibiotic",
    cost_price: 0.5,
    selling_price: 2.5,
    reorder_level: 20,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 2,
    sku: "PARA-500",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    description: "Fever and pain reducer",
    cost_price: 0.2,
    selling_price: 1.0,
    reorder_level: 50,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 3,
    sku: "IBUPROFEN-400",
    name: "Ibuprofen 400mg",
    category: "Pain Relief",
    description: "Anti-inflammatory pain reliever",
    cost_price: 0.3,
    selling_price: 1.5,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
]

// GET - Fetch single medicine
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  const { id } = await params
  const medicine = mockMedicines.find((m) => m.id === Number.parseInt(id))

  if (!medicine) {
    return NextResponse.json({ error: "Medicine not found" }, { status: 404 })
  }

  return NextResponse.json(medicine)
}
