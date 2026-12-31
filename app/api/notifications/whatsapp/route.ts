import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber, message, type } = body

    if (!phoneNumber || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Mock WhatsApp sending - in production, integrate with Twilio WhatsApp or Meta Business API
    console.log(`[WhatsApp] Sending ${type || "notification"} to ${phoneNumber}: ${message}`)

    // Simulate successful send
    const whatsappId = `WA-${Date.now()}`

    return NextResponse.json(
      {
        success: true,
        whatsappId,
        phoneNumber,
        message,
        type: type || "notification",
        sentAt: new Date().toISOString(),
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error sending WhatsApp message:", error)
    return NextResponse.json({ error: "Failed to send WhatsApp message" }, { status: 500 })
  }
}
