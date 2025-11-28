import { type NextRequest, NextResponse } from "next/server"

// Mock admin credentials - replace with real Supabase auth
const ADMIN_CREDENTIALS = {
  email: "admin@example.com",
  password: "password123",
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate credentials
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      // In production, use Supabase Auth or similar
      const token = Buffer.from(JSON.stringify({ email, iat: Date.now() })).toString("base64")

      return NextResponse.json(
        {
          success: true,
          token,
          user: { email, role: "superadmin" },
        },
        { status: 200 },
      )
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
