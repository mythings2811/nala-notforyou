import { NextResponse } from "next/server"
import { generateMockModelInsights } from "@/lib/mock-data"

export async function GET() {
  try {
    const insights = generateMockModelInsights()
    return NextResponse.json(insights)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch model insights" }, { status: 500 })
  }
}
