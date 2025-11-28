import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    // In production:
    // const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    // Mock implementation
    const userId = `user_${Date.now()}`
    const token = `token_${Date.now()}`

    return NextResponse.json({
      success: true,
      user: {
        id: userId,
        email,
        credits: 50,
      },
      token,
    })
  } catch (error) {
    console.error("[v0] Signin error:", error)
    return NextResponse.json({ error: "Sign in failed" }, { status: 500 })
  }
}
