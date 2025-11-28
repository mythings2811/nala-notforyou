"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import { Upload, Download, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { PredictionResult } from "@/lib/types"

export function BulkPrediction() {
  const [file, setFile] = useState<File | null>(null)
  const [predictions, setPredictions] = useState<PredictionResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setError("")
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file")
      return
    }

    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/predict/bulk", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Upload failed")
      } else {
        setPredictions(data.predictions)
      }
    } catch (err) {
      setError("Failed to process file")
    } finally {
      setLoading(false)
    }
  }

  const downloadResults = () => {
    const csv = [
      ["customer_id", "churn_probability", "risk_label"].join(","),
      ...predictions.map((p) => [p.customer_id, p.churn_probability.toFixed(4), p.risk_label].join(",")),
    ].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `predictions_${Date.now()}.csv`
    a.click()
  }

  const riskDistribution = predictions.reduce(
    (acc, p) => {
      const label = p.risk_label.toLowerCase()
      acc[label] = (acc[label] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const riskChartData = Object.entries(riskDistribution).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }))

  const probabilityData = Array.from({ length: 10 }, (_, i) => {
    const count = predictions.filter((p) => p.churn_probability >= i / 10 && p.churn_probability < (i + 1) / 10).length
    return { range: `${i * 10}-${(i + 1) * 10}%`, count }
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Bulk CSV Prediction</h1>
        <p className="text-muted-foreground mt-1">Upload customer data for batch predictions</p>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Upload CSV File</CardTitle>
          <CardDescription>
            Upload a CSV with customer data (required columns: age, gender, tenure, balance, num_of_products,
            has_credit_card, is_active_member, estimated_salary)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition">
              <input type="file" accept=".csv" onChange={handleFileChange} className="hidden" id="csv-input" />
              <label htmlFor="csv-input" className="cursor-pointer">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="font-medium">{file ? file.name : "Click to upload or drag CSV file"}</p>
                <p className="text-sm text-muted-foreground">CSV files up to 10MB</p>
              </label>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button onClick={handleUpload} disabled={!file || loading} className="w-full">
              {loading ? "Processing..." : "Process Predictions"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {predictions.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Total Predictions</p>
                <p className="text-2xl font-bold">{predictions.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Avg. Churn Probability</p>
                <p className="text-2xl font-bold">
                  {((predictions.reduce((sum, p) => sum + p.churn_probability, 0) / predictions.length) * 100).toFixed(
                    1,
                  )}
                  %
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">High Risk Count</p>
                <p className="text-2xl font-bold">
                  {predictions.filter((p) => p.risk_label === "High" || p.risk_label === "Critical").length}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    low: { label: "Low", color: "hsl(var(--chart-4))" },
                    medium: { label: "Medium", color: "hsl(var(--chart-5))" },
                    high: { label: "High", color: "hsl(var(--chart-3))" },
                    critical: { label: "Critical", color: "hsl(var(--chart-1))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {riskChartData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Probability Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{ count: { label: "Count", color: "hsl(var(--chart-2))" } }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={probabilityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Top High-Risk Customers</span>
                <Button variant="outline" size="sm" onClick={downloadResults}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Results
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border">
                    <tr>
                      <th className="text-left py-2 px-2 font-medium">Customer ID</th>
                      <th className="text-left py-2 px-2 font-medium">Churn Probability</th>
                      <th className="text-left py-2 px-2 font-medium">Risk Label</th>
                    </tr>
                  </thead>
                  <tbody>
                    {predictions.slice(0, 10).map((pred, idx) => (
                      <tr key={idx} className="border-b border-border/50 hover:bg-muted/30">
                        <td className="py-2 px-2">{pred.customer_id}</td>
                        <td className="py-2 px-2">{(pred.churn_probability * 100).toFixed(1)}%</td>
                        <td className="py-2 px-2">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              pred.risk_label === "Critical"
                                ? "bg-red-50 text-red-700"
                                : pred.risk_label === "High"
                                  ? "bg-orange-50 text-orange-700"
                                  : pred.risk_label === "Medium"
                                    ? "bg-yellow-50 text-yellow-700"
                                    : "bg-green-50 text-green-700"
                            }`}
                          >
                            {pred.risk_label}
                          </span>
                        </td>
                      </tr>
                    ))}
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
