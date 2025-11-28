import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { type, provider, token, amount } = await request.json()
    const authHeader = request.headers.get("authorization")
    const userId = authHeader?.replace("Bearer ", "")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Credit mapping
    const creditMap: Record<string, number> = {
      ad_non_skippable: 8,
      ad_skippable: 9,
      cpa: 12,
      trial: 25,
      affiliate: 40,
      game: amount || 2,
    }

    const credits = creditMap[type] || 0

    if (credits === 0) {
      return NextResponse.json({ error: "Invalid reward type" }, { status: 400 })
    }

    // In production:
    // 1. Verify reward token with provider (if applicable)
    // 2. Check for fraud (rate limits, device fingerprinting, etc.)
    // 3. Update balance atomically
    // 4. Create transaction record

    const newBalance = 50 + credits // Simulated

    // Send reward email (in production)
    // await sendRewardEmail(userId, type, credits)

    return NextResponse.json({
      success: true,
      creditsAwarded: credits,
      newBalance,
      transaction: {
        id: `txn_${Date.now()}`,
        type: `reward_${type}`,
        amount: credits,
        source: provider,
        createdAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("[v0] Grant reward error:", error)
    return NextResponse.json({ error: "Failed to grant reward" }, { status: 500 })
  }
}
