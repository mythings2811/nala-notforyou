import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { toolSlug, amount = 10 } = await request.json()
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Validate amount
    if (amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 })
    }

    // In production:
    // 1. Verify token and get user
    // 2. Check balance
    // 3. Atomically update balance and create transaction
    // 4. Track tool usage

    const userId = "mock_user"
    const newBalance = 40 // Simulated

    return NextResponse.json({
      success: true,
      consumed: amount,
      newBalance,
      transaction: {
        id: `txn_${Date.now()}`,
        type: "consumption",
        amount: -amount,
        source: toolSlug,
        createdAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("[v0] Consume credits error:", error)
    return NextResponse.json({ error: "Failed to consume credits" }, { status: 500 })
  }
}
