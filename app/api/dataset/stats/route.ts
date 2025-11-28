import { NextResponse } from "next/server"
import { generateMockCustomers, generateMockPrediction } from "@/lib/mock-data"

export async function GET() {
  try {
    const customers = generateMockCustomers(1000)

    // Calculate statistics
    const predictions = customers.map((c) => generateMockPrediction(c))

    const totalCustomers = customers.length
    const activeMembers = customers.filter((c) => c.is_active_member).length
    const inactiveMembers = totalCustomers - activeMembers

    const churnedCount = predictions.filter((p) => p.risk_label === "Critical").length
    const highRiskCount = predictions.filter((p) => p.risk_label === "High").length
    const mediumRiskCount = predictions.filter((p) => p.risk_label === "Medium").length
    const lowRiskCount = predictions.filter((p) => p.risk_label === "Low").length

    const overallChurnRate = ((churnedCount / totalCustomers) * 100).toFixed(2)

    return NextResponse.json({
      totalCustomers,
      activeMembers,
      inactiveMembers,
      highRiskCustomers: highRiskCount + churnedCount,
      criticalRiskCustomers: churnedCount,
      overallChurnRate: Number.parseFloat(overallChurnRate),
      riskDistribution: {
        low: lowRiskCount,
        medium: mediumRiskCount,
        high: highRiskCount,
        critical: churnedCount,
      },
      predictions,
      customers: customers.slice(0, 5),
      datasetShape: {
        rows: totalCustomers,
        columns: 8,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch dataset statistics" }, { status: 500 })
  }
}
