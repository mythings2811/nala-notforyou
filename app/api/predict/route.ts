import { type NextRequest, NextResponse } from "next/server"
import type { Customer, ChaosFeaturesExplainability } from "@/lib/types"
import { generateMockPrediction } from "@/lib/mock-data"

export async function POST(request: NextRequest) {
  try {
    const customer: Customer = await request.json()

    // Validate required fields
    const requiredFields = [
      "age",
      "gender",
      "tenure",
      "balance",
      "num_of_products",
      "has_credit_card",
      "is_active_member",
      "estimated_salary",
    ]
    for (const field of requiredFields) {
      if (customer[field as keyof Customer] === undefined) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    // Generate prediction with mock data (replace with actual model in production)
    const prediction = generateMockPrediction(customer)

    // Generate chaos features for explainability
    const chaosFeaturesExplainability: ChaosFeaturesExplainability = {
      lyapunov_exponent: Math.random() * 2 - 1,
      chaotic_instability: Math.random(),
      recurrence_rate: Math.random() * 0.5,
      determinism: Math.random(),
      laminarity: Math.random(),
    }

    return NextResponse.json({
      ...prediction,
      chaosFeaturesExplainability,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to process prediction" }, { status: 500 })
  }
}
