import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const { id } = await params
    const body = await request.json()

    // In production, update in Supabase
    console.log(`Updating medicine ${id}:`, body)

    return NextResponse.json({
      id,
      ...body,
      updated_at: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error updating medicine:", error)
    return NextResponse.json({ error: "Failed to update medicine" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const access = await authorizeStaff(request, { adminOnly: true })
  if (!access.ok) return access.response

  try {
    const { id } = await params

    // In production, delete from Supabase
    console.log(`Deleting medicine ${id}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting medicine:", error)
    return NextResponse.json({ error: "Failed to delete medicine" }, { status: 500 })
  }
}
