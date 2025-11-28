import { type NextRequest, NextResponse } from "next/server"
import type { PredictionResult } from "@/lib/types"
import { generateMockPrediction } from "@/lib/mock-data"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const text = await file.text()
    const lines = text.split("\n")
    const headers = lines[0].split(",")

    const predictions: PredictionResult[] = []

    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === "") continue

      const values = lines[i].split(",")
      const customer: any = {}

      headers.forEach((header, index) => {
        const value = values[index]?.trim()
        if (header === "customer_id") {
          customer[header] = value
        } else if (value !== undefined) {
          customer[header] = isNaN(Number(value)) ? value : Number(value)
        }
      })

      if (customer.age !== undefined) {
        const prediction = generateMockPrediction(customer)
        predictions.push(prediction)
      }
    }

    // Sort by highest risk
    predictions.sort((a, b) => b.churn_probability - a.churn_probability)

    return NextResponse.json({ predictions })
  } catch (error) {
    return NextResponse.json({ error: "Failed to process bulk predictions" }, { status: 500 })
  }
}
