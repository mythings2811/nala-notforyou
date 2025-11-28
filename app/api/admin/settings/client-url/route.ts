import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { clientUrl } = await request.json()

    // Validate URL format
    try {
      new URL(clientUrl)
    } catch {
      return NextResponse.json({ error: "Invalid URL format" }, { status: 400 })
    }

    // In production, validate domain ownership and store in database
    const clientUrlConfig = {
      url: clientUrl,
      connectedAt: new Date().toISOString(),
      apiKey: `api_${Math.random().toString(36).substr(2, 9)}`,
      webhookSecret: `whk_${Math.random().toString(36).substr(2, 9)}`,
    }

    // TODO: Store in Supabase
    console.log("[v0] Client URL configured:", clientUrlConfig)

    return NextResponse.json(
      {
        success: true,
        message: "Client site connected successfully",
        config: clientUrlConfig,
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to configure client URL" }, { status: 500 })
  }
}
