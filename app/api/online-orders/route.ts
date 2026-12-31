import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function GET(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const orders = [
      {
        id: "1",
        orderNumber: "ORD-001",
        customerEmail: "john@example.com",
        customerPhone: "+1-555-0101",
        orderDate: "2024-01-15",
        status: "PENDING",
        shippingAddress: "123 Main St, City, State 12345",
        totalAmount: 1250.0,
        items: 3,
      },
    ]
    return NextResponse.json(orders)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const data = await request.json()
    return NextResponse.json({ message: "Order created", data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const data = await request.json()
    return NextResponse.json({ message: "Order updated", data })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
  }
}
