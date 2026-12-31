import { connection, type NextRequest, NextResponse } from "next/server"
import { createInitialBatches } from "@/lib/mock-catalog"
import { authorizeStaff } from "@/lib/api-auth"

const mockBatches = createInitialBatches()

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  await connection()
  try {
    const searchParams = request.nextUrl.searchParams
    const medicineId = searchParams.get("medicine_id")

    let batches = mockBatches

    if (medicineId) {
      batches = batches.filter((b) => b.medicine_id === Number.parseInt(medicineId))
    }

    return NextResponse.json(batches)
  } catch (error) {
    console.error("Error fetching batches:", error)
    return NextResponse.json({ error: "Failed to fetch batches" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const body = await request.json()

    if (!body.medicine_id || !body.batch_number || !body.quantity_in_stock || !body.expiry_date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newBatch = {
      id: Math.max(...mockBatches.map((b) => b.id), 0) + 1,
      medicine_id: body.medicine_id,
      batch_number: body.batch_number,
      quantity_in_stock: body.quantity_in_stock,
      expiry_date: body.expiry_date,
      date_received: body.date_received || new Date().toISOString().split("T")[0],
      supplier_name: body.supplier_name || "",
      created_at: new Date().toISOString(),
    }

    mockBatches.push(newBatch)
    return NextResponse.json(newBatch, { status: 201 })
  } catch (error) {
    console.error("Error creating batch:", error)
    return NextResponse.json({ error: "Failed to create batch" }, { status: 500 })
  }
}
