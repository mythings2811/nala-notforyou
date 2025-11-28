import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()
    const authHeader = request.headers.get("authorization")
    const userId = authHeader?.replace("Bearer ", "")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!url) {
      return NextResponse.json({ error: "URL required" }, { status: 400 })
    }

    // In production:
    // const response = await fetch('https://api.shrinkme.io/shorten', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${process.env.SHRINKME_TOKEN}`
    //   },
    //   body: JSON.stringify({ url })
    // })

    const shortUrl = `thl.ink/${Math.random().toString(36).substr(2, 9)}`

    // In production: Save to DB
    // await db.shortLinks.create({ userId, originalUrl: url, shortUrl, provider: 'shrinkme' })

    return NextResponse.json({
      success: true,
      shortUrl,
      originalUrl: url,
      created: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Shorten error:", error)
    return NextResponse.json({ error: "Failed to shorten URL" }, { status: 500 })
  }
}
