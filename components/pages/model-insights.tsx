"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import type { ModelInsights as ModelInsightsType } from "@/lib/types"
import { Loader } from "lucide-react"

export function ModelInsights() {
  const [insights, setInsights] = useState<ModelInsightsType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch("/api/model/insights")
        const data = await response.json()
        setInsights(data)
      } catch (error) {
        console.error("Failed to fetch model insights:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchInsights()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const featureImportanceData = insights?.feature_importances
    ? Object.entries(insights.feature_importances).map(([name, value]) => ({
        name,
        importance: value,
      }))
    : []

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Model Insights</h1>
        <p className="text-muted-foreground mt-1">Model details and performance metrics</p>
      </div>

      {/* Model Details */}
      <Card>
        <CardHeader>
          <CardTitle>Model Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Model Type</p>
              <p className="text-xl font-bold">{insights?.model_type}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Selected Features</p>
              <p className="text-lg font-medium">{insights?.selected_features.length} features</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground mb-3 font-medium">Features Used</p>
            <div className="flex flex-wrap gap-2">
              {insights?.selected_features.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Importance */}
      {featureImportanceData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Feature Importance</CardTitle>
            <CardDescription>Relative importance of each feature in the model</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                importance: { label: "Importance", color: "hsl(var(--chart-1))" },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="importance" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      )}

      {/* Evaluation Results */}
      {insights?.evaluation_results && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <MetricCard label="Accuracy" value={`${(insights.evaluation_results.accuracy * 100).toFixed(1)}%`} />
            <MetricCard label="Precision" value={`${(insights.evaluation_results.precision * 100).toFixed(1)}%`} />
            <MetricCard label="Recall" value={`${(insights.evaluation_results.recall * 100).toFixed(1)}%`} />
            <MetricCard label="F1 Score" value={`${(insights.evaluation_results.f1_score * 100).toFixed(1)}%`} />
            <MetricCard label="AUC-ROC" value={`${(insights.evaluation_results.auc_roc * 100).toFixed(1)}%`} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Confusion Matrix</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left p-2 font-medium"></th>
                      <th className="text-left p-2 font-medium">Predicted Negative</th>
                      <th className="text-left p-2 font-medium">Predicted Positive</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border">
                      <td className="p-2 font-medium">Actual Negative</td>
                      <td className="p-2">{insights.evaluation_results.confusion_matrix[0][0]}</td>
                      <td className="p-2">{insights.evaluation_results.confusion_matrix[0][1]}</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-2 font-medium">Actual Positive</td>
                      <td className="p-2">{insights.evaluation_results.confusion_matrix[1][0]}</td>
                      <td className="p-2">{insights.evaluation_results.confusion_matrix[1][1]}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground mb-2">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  )
}
