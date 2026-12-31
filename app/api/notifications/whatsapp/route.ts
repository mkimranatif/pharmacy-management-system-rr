import { type NextRequest, NextResponse } from "next/server"
import { authorizeStaff } from "@/lib/api-auth"

const PHONE_PATTERN = /^\+?[0-9\s\-()]{7,20}$/
const MAX_MESSAGE_LENGTH = 500

export async function POST(request: NextRequest) {
  const access = await authorizeStaff(request)
  if (!access.ok) return access.response

  try {
    const body = await request.json()
    const phoneNumber = typeof body.phoneNumber === "string" ? body.phoneNumber.trim() : ""
    const message = typeof body.message === "string" ? body.message.trim() : ""
    const type = typeof body.type === "string" && body.type.trim() ? body.type.trim().slice(0, 40) : "notification"

    if (!phoneNumber || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!PHONE_PATTERN.test(phoneNumber)) {
      return NextResponse.json({ error: "Invalid phone number" }, { status: 400 })
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer` },
        { status: 400 },
      )
    }

    // Mock WhatsApp sending - in production, integrate with Twilio WhatsApp or Meta Business API
    console.log(`[WhatsApp] Sending ${type} requested by user ${access.session.userId}`)

    const whatsappId = `WA-${Date.now()}`

    return NextResponse.json(
      {
        success: true,
        whatsappId,
        phoneNumber,
        type,
        sentAt: new Date().toISOString(),
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error sending WhatsApp message:", error)
    return NextResponse.json({ error: "Failed to send WhatsApp message" }, { status: 500 })
  }
}
