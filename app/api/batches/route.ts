import { type NextRequest, NextResponse } from "next/server"

const mockBatches = [
  {
    id: 1,
    medicine_id: 1,
    batch_number: "BATCH-2025-001",
    quantity_in_stock: 100,
    expiry_date: "2026-12-31",
    date_received: "2025-01-15",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-15T00:00:00Z",
  },
  {
    id: 2,
    medicine_id: 2,
    batch_number: "BATCH-2025-002",
    quantity_in_stock: 250,
    expiry_date: "2026-06-30",
    date_received: "2025-01-20",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-20T00:00:00Z",
  },
  {
    id: 3,
    medicine_id: 3,
    batch_number: "BATCH-2025-003",
    quantity_in_stock: 75,
    expiry_date: "2027-03-15",
    date_received: "2025-01-10",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-10T00:00:00Z",
  },
  {
    id: 4,
    medicine_id: 4,
    batch_number: "BATCH-2025-004",
    quantity_in_stock: 120,
    expiry_date: "2026-09-20",
    date_received: "2025-01-18",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-18T00:00:00Z",
  },
  {
    id: 5,
    medicine_id: 5,
    batch_number: "BATCH-2025-005",
    quantity_in_stock: 180,
    expiry_date: "2026-11-10",
    date_received: "2025-01-22",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-22T00:00:00Z",
  },
  {
    id: 6,
    medicine_id: 6,
    batch_number: "BATCH-2025-006",
    quantity_in_stock: 95,
    expiry_date: "2026-08-15",
    date_received: "2025-01-12",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-12T00:00:00Z",
  },
  {
    id: 7,
    medicine_id: 7,
    batch_number: "BATCH-2025-007",
    quantity_in_stock: 60,
    expiry_date: "2026-05-30",
    date_received: "2025-01-25",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-25T00:00:00Z",
  },
  {
    id: 8,
    medicine_id: 8,
    batch_number: "BATCH-2025-008",
    quantity_in_stock: 110,
    expiry_date: "2026-10-12",
    date_received: "2025-01-17",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-17T00:00:00Z",
  },
  {
    id: 9,
    medicine_id: 9,
    batch_number: "BATCH-2025-009",
    quantity_in_stock: 300,
    expiry_date: "2027-01-20",
    date_received: "2025-01-14",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-14T00:00:00Z",
  },
  {
    id: 10,
    medicine_id: 10,
    batch_number: "BATCH-2025-010",
    quantity_in_stock: 150,
    expiry_date: "2026-12-05",
    date_received: "2025-01-21",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-21T00:00:00Z",
  },
  {
    id: 11,
    medicine_id: 11,
    batch_number: "BATCH-2025-011",
    quantity_in_stock: 90,
    expiry_date: "2026-07-22",
    date_received: "2025-01-19",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-19T00:00:00Z",
  },
  {
    id: 12,
    medicine_id: 12,
    batch_number: "BATCH-2025-012",
    quantity_in_stock: 70,
    expiry_date: "2026-11-15",
    date_received: "2025-01-16",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-16T00:00:00Z",
  },
  {
    id: 13,
    medicine_id: 13,
    batch_number: "BATCH-2025-013",
    quantity_in_stock: 140,
    expiry_date: "2026-09-08",
    date_received: "2025-01-23",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-23T00:00:00Z",
  },
  {
    id: 14,
    medicine_id: 14,
    batch_number: "BATCH-2025-014",
    quantity_in_stock: 200,
    expiry_date: "2026-06-18",
    date_received: "2025-01-11",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-11T00:00:00Z",
  },
  {
    id: 15,
    medicine_id: 15,
    batch_number: "BATCH-2025-015",
    quantity_in_stock: 55,
    expiry_date: "2026-10-25",
    date_received: "2025-01-24",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-24T00:00:00Z",
  },
  {
    id: 16,
    medicine_id: 16,
    batch_number: "BATCH-2025-016",
    quantity_in_stock: 125,
    expiry_date: "2026-08-30",
    date_received: "2025-01-20",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-20T00:00:00Z",
  },
  {
    id: 17,
    medicine_id: 17,
    batch_number: "BATCH-2025-017",
    quantity_in_stock: 85,
    expiry_date: "2026-12-12",
    date_received: "2025-01-18",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-18T00:00:00Z",
  },
  {
    id: 18,
    medicine_id: 18,
    batch_number: "BATCH-2025-018",
    quantity_in_stock: 65,
    expiry_date: "2026-07-10",
    date_received: "2025-01-22",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-22T00:00:00Z",
  },
  {
    id: 19,
    medicine_id: 19,
    batch_number: "BATCH-2025-019",
    quantity_in_stock: 105,
    expiry_date: "2026-09-28",
    date_received: "2025-01-15",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-15T00:00:00Z",
  },
  {
    id: 20,
    medicine_id: 20,
    batch_number: "BATCH-2025-020",
    quantity_in_stock: 130,
    expiry_date: "2026-11-08",
    date_received: "2025-01-19",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-19T00:00:00Z",
  },
  {
    id: 21,
    medicine_id: 21,
    batch_number: "BATCH-2025-021",
    quantity_in_stock: 80,
    expiry_date: "2026-06-25",
    date_received: "2025-01-17",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-17T00:00:00Z",
  },
  {
    id: 22,
    medicine_id: 22,
    batch_number: "BATCH-2025-022",
    quantity_in_stock: 45,
    expiry_date: "2026-10-14",
    date_received: "2025-01-21",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-21T00:00:00Z",
  },
  {
    id: 23,
    medicine_id: 23,
    batch_number: "BATCH-2025-023",
    quantity_in_stock: 115,
    expiry_date: "2026-08-05",
    date_received: "2025-01-16",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-16T00:00:00Z",
  },
  {
    id: 24,
    medicine_id: 24,
    batch_number: "BATCH-2025-024",
    quantity_in_stock: 160,
    expiry_date: "2026-12-20",
    date_received: "2025-01-20",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-20T00:00:00Z",
  },
  {
    id: 25,
    medicine_id: 25,
    batch_number: "BATCH-2025-025",
    quantity_in_stock: 210,
    expiry_date: "2026-07-17",
    date_received: "2025-01-14",
    supplier_name: "GlobalMed Suppliers",
    created_at: "2025-01-14T00:00:00Z",
  },
  {
    id: 26,
    medicine_id: 26,
    batch_number: "BATCH-2025-026",
    quantity_in_stock: 100,
    expiry_date: "2026-09-15",
    date_received: "2025-01-23",
    supplier_name: "Health Distributors Ltd",
    created_at: "2025-01-23T00:00:00Z",
  },
  {
    id: 27,
    medicine_id: 27,
    batch_number: "BATCH-2025-027",
    quantity_in_stock: 135,
    expiry_date: "2026-11-28",
    date_received: "2025-01-19",
    supplier_name: "PharmaCorp Supplies",
    created_at: "2025-01-19T00:00:00Z",
  },
]

export async function GET(request: NextRequest) {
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
