import { connection, type NextRequest, NextResponse } from "next/server"
import { medicineCatalog } from "@/lib/mock-catalog"
import { authorizeStaff } from "@/lib/api-auth"

const now = new Date().toISOString()
const mockMedicines = medicineCatalog.map((medicine) => ({
  ...medicine,
  created_at: now,
  updated_at: now,
}))

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  await connection()
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")?.toLowerCase()

    let medicines = mockMedicines

    if (search) {
      medicines = medicines.filter(
        (m) =>
          m.name.toLowerCase().includes(search) ||
          m.sku.toLowerCase().includes(search) ||
          m.category.toLowerCase().includes(search),
      )
    }

    return NextResponse.json(medicines)
  } catch (error) {
    console.error("Error fetching medicines:", error)
    return NextResponse.json({ error: "Failed to fetch medicines" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const body = await request.json()

    if (!body.sku || !body.name || !body.selling_price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (mockMedicines.some((m) => m.sku === body.sku)) {
      return NextResponse.json({ error: "SKU already exists" }, { status: 409 })
    }

    const newMedicine = {
      id: Math.max(...mockMedicines.map((m) => m.id), 0) + 1,
      sku: body.sku,
      name: body.name,
      category: body.category || "Other",
      description: body.description || "",
      cost_price: body.cost_price || 0,
      selling_price: body.selling_price,
      reorder_level: body.reorder_level || 10,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    mockMedicines.push(newMedicine)
    return NextResponse.json(newMedicine, { status: 201 })
  } catch (error) {
    console.error("Error creating medicine:", error)
    return NextResponse.json({ error: "Failed to create medicine" }, { status: 500 })
  }
}
