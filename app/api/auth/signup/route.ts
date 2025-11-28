import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, refSource } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 })
    }

    // In production, use Supabase Auth:
    // const { data, error } = await supabase.auth.signUp({
    //   email,
    //   password,
    //   options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback` }
    // })

    // Mock implementation
    const userId = `user_${Date.now()}`
    const token = `token_${Date.now()}`

    // Award signup bonus
    const signupBonus = 5
    // In production: await db.transactions.create({ userId, type: 'signup_bonus', amount: signupBonus, ... })

    return NextResponse.json({
      success: true,
      user: {
        id: userId,
        email,
        credits: 50 + signupBonus,
        refSource,
      },
      token,
    })
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Signup failed" }, { status: 500 })
  }
}
