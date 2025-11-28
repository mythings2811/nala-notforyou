import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Get auth token from header
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // In production: verify token with Supabase and get user
    // const { data: { user }, error } = await supabase.auth.getUser(token)

    const userId = "mock_user"
    const balance = 50

    return NextResponse.json({
      userId,
      balance,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Get balance error:", error)
    return NextResponse.json({ error: "Failed to get balance" }, { status: 500 })
  }
}
