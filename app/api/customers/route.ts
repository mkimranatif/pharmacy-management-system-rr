import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const phone = request.nextUrl.searchParams.get("phone")
    const email = request.nextUrl.searchParams.get("email")

    const mockCustomers = [
      {
        id: "1",
        name: "John Doe",
        phone: "555-1234",
        email: "john@example.com",
        address: "123 Main St, New York, NY 10001",
      },
      {
        id: "2",
        name: "Sarah Johnson",
        phone: "555-5678",
        email: "sarah.j@example.com",
        address: "456 Oak Ave, Los Angeles, CA 90001",
      },
      {
        id: "3",
        name: "Michael Chen",
        phone: "555-9012",
        email: "m.chen@example.com",
        address: "789 Pine Rd, Chicago, IL 60601",
      },
      {
        id: "4",
        name: "Emily Williams",
        phone: "555-3456",
        email: "emily.w@example.com",
        address: "321 Elm St, Houston, TX 77001",
      },
      {
        id: "5",
        name: "David Martinez",
        phone: "555-7890",
        email: "d.martinez@example.com",
        address: "654 Maple Dr, Phoenix, AZ 85001",
      },
      {
        id: "6",
        name: "Jessica Brown",
        phone: "555-2345",
        email: "jessica.b@example.com",
        address: "987 Cedar Ln, Philadelphia, PA 19101",
      },
      {
        id: "7",
        name: "Robert Wilson",
        phone: "555-6789",
        email: "r.wilson@example.com",
        address: "147 Birch Way, San Antonio, TX 78201",
      },
      {
        id: "8",
        name: "Amanda Taylor",
        phone: "555-0123",
        email: "amanda.t@example.com",
        address: "258 Ash Ct, San Diego, CA 92101",
      },
      {
        id: "9",
        name: "Christopher Lee",
        phone: "555-4567",
        email: "c.lee@example.com",
        address: "369 Willow St, Dallas, TX 75201",
      },
      {
        id: "10",
        name: "Michelle Garcia",
        phone: "555-8901",
        email: "michelle.g@example.com",
        address: "741 Spruce Ave, San Jose, CA 95101",
      },
      {
        id: "11",
        name: "James Anderson",
        phone: "555-2346",
        email: "james.a@example.com",
        address: "852 Poplar Rd, Austin, TX 73301",
      },
      {
        id: "12",
        name: "Lauren White",
        phone: "555-6790",
        email: "lauren.w@example.com",
        address: "963 Oak Ct, Jacksonville, FL 32099",
      },
      {
        id: "13",
        name: "Daniel Harris",
        phone: "555-0124",
        email: "daniel.h@example.com",
        address: "159 Hickory Ln, Fort Worth, TX 76102",
      },
      {
        id: "14",
        name: "Nicole Clark",
        phone: "555-4568",
        email: "nicole.c@example.com",
        address: "357 Sycamore Dr, Columbus, OH 43085",
      },
      {
        id: "15",
        name: "Kevin Lewis",
        phone: "555-8902",
        email: "kevin.l@example.com",
        address: "789 Dogwood Way, Charlotte, NC 28202",
      },
    ]

    let customers = mockCustomers
    if (phone) {
      customers = customers.filter((c) => c.phone.includes(phone))
    }
    if (email) {
      customers = customers.filter((c) => c.email === email)
    }

    return NextResponse.json(customers)
  } catch (error) {
    console.error("Error fetching customers:", error)
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.name) {
      return NextResponse.json({ error: "Name required" }, { status: 400 })
    }

    const newCustomer = {
      id: Math.random().toString(36).substr(2, 9),
      name: body.name,
      phone: body.phone || "",
      email: body.email || "",
      address: body.address || "",
      created_at: new Date().toISOString(),
    }

    return NextResponse.json(newCustomer, { status: 201 })
  } catch (error) {
    console.error("Error creating customer:", error)
    return NextResponse.json({ error: "Failed to create customer" }, { status: 500 })
  }
}
