"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Star, Zap } from "lucide-react"
import { generateMockCustomers, generateMockPrediction } from "@/lib/mock-data"

export function RetentionEngine() {
  const [customerId, setCustomerId] = useState("")
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const generateRecommendations = async () => {
    if (!customerId) return

    setLoading(true)

    try {
      // Mock implementation - in production, fetch from API
      const customers = generateMockCustomers(100)
      const customer = customers.find((c) => c.customer_id === customerId) || customers[0]
      const prediction = generateMockPrediction(customer)

      const recs = [
        {
          priority: 5,
          title: "Assign Relationship Manager",
          reason: "High churn probability detected",
          action: "Assign a dedicated account manager for personalized support",
        },
        {
          priority: 4,
          title: "Special Offer - Fee Reduction",
          reason: "Customer has low balance",
          action: "Offer 50% reduction in monthly fees for next 3 months",
        },
        {
          priority: 4,
          title: "Product Upgrade",
          reason: "Customer is using minimal products",
          action: "Recommend premium tier with enhanced features",
        },
        {
          priority: 3,
          title: "Engagement Program",
          reason: "Low activity detected",
          action: "Invite to exclusive webinars and training sessions",
        },
        {
          priority: 3,
          title: "Complaint Resolution",
          reason: "Historical complaint pattern",
          action: "Conduct satisfaction survey and address concerns",
        },
      ]

      setRecommendations(recs.sort((a, b) => b.priority - a.priority))
    } catch (error) {
      console.error("Failed to generate recommendations:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Retention Engine</h1>
        <p className="text-muted-foreground mt-1">Generate personalized retention recommendations</p>
      </div>

      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Lookup</CardTitle>
          <CardDescription>Enter customer ID to get retention recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter customer ID (e.g., CUST000001)"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
            />
            <Button onClick={generateRecommendations} disabled={!customerId || loading}>
              {loading ? "Loading..." : "Generate"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-4">
          {recommendations.map((rec, idx) => (
            <Card key={idx} className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-lg">{rec.title}</h3>
                      <div className="flex gap-1">
                        {Array.from({ length: rec.priority }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 font-medium">{rec.reason}</p>
                    <p className="text-sm">{rec.action}</p>
                  </div>
                  <Zap className="w-6 h-6 text-accent ml-4 flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-secondary/10">
            <CardContent className="pt-6">
              <p className="text-sm font-medium mb-3">Recommended Next Steps:</p>
              <ul className="space-y-2 text-sm list-disc list-inside">
                <li>Prioritize top-priority recommendations first</li>
                <li>Schedule follow-up within 24 hours</li>
                <li>Monitor customer engagement after intervention</li>
                <li>Document all interactions for future reference</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
