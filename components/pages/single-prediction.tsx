"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, TrendingDown } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Customer, PredictionResult, ChaosFeaturesExplainability } from "@/lib/types"

export function SinglePrediction() {
  const [formData, setFormData] = useState<Partial<Customer>>({})
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [chaos, setChoas] = useState<ChaosFeaturesExplainability | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? (value === "" ? "" : Number(value)) : value,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_id: formData.customer_id || `CUST${Date.now()}`,
          age: formData.age || 0,
          gender: formData.gender || "Male",
          tenure: formData.tenure || 0,
          balance: formData.balance || 0,
          num_of_products: formData.num_of_products || 1,
          has_credit_card: formData.has_credit_card || false,
          is_active_member: formData.is_active_member || false,
          estimated_salary: formData.estimated_salary || 0,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Prediction failed")
      } else {
        setPrediction(data)
        setChoas(data.chaosFeaturesExplainability)
      }
    } catch (err) {
      setError("Failed to process prediction")
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (label: string) => {
    switch (label) {
      case "Low":
        return "text-green-600 bg-green-50"
      case "Medium":
        return "text-yellow-600 bg-yellow-50"
      case "High":
        return "text-orange-600 bg-orange-50"
      case "Critical":
        return "text-red-600 bg-red-50"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Single Customer Prediction</h1>
        <p className="text-muted-foreground mt-1">Enter customer details to predict churn risk</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
            <CardDescription>Fill in customer details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Customer ID (optional)</label>
                <Input
                  name="customer_id"
                  placeholder="Auto-generated"
                  value={formData.customer_id || ""}
                  onChange={handleInputChange}
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Age</label>
                <Input
                  type="number"
                  name="age"
                  placeholder="18"
                  min="18"
                  max="100"
                  value={formData.age || ""}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Gender</label>
                <select
                  name="gender"
                  value={formData.gender || ""}
                  onChange={handleInputChange}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md"
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Tenure (years)</label>
                <Input
                  type="number"
                  name="tenure"
                  placeholder="0"
                  min="0"
                  max="50"
                  value={formData.tenure || ""}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Balance</label>
                <Input
                  type="number"
                  name="balance"
                  placeholder="0"
                  min="0"
                  value={formData.balance || ""}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Number of Products</label>
                <Input
                  type="number"
                  name="num_of_products"
                  placeholder="1"
                  min="1"
                  max="4"
                  value={formData.num_of_products || ""}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Estimated Salary</label>
                <Input
                  type="number"
                  name="estimated_salary"
                  placeholder="50000"
                  min="0"
                  value={formData.estimated_salary || ""}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="has_credit_card"
                    checked={formData.has_credit_card || false}
                    onChange={handleInputChange}
                    className="rounded"
                  />
                  <span className="text-sm font-medium">Has Credit Card</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="is_active_member"
                    checked={formData.is_active_member || false}
                    onChange={handleInputChange}
                    className="rounded"
                  />
                  <span className="text-sm font-medium">Active Member</span>
                </label>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Processing..." : "Predict Churn"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          {prediction && (
            <>
              {/* Prediction Result */}
              <Card>
                <CardHeader>
                  <CardTitle>Prediction Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Churn Probability</p>
                        <div className="flex items-end gap-2">
                          <p className="text-4xl font-bold">{(prediction.churn_probability * 100).toFixed(1)}%</p>
                        </div>
                        <div className="mt-3 w-full bg-border rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              prediction.churn_probability > 0.75
                                ? "bg-red-500"
                                : prediction.churn_probability > 0.5
                                  ? "bg-orange-500"
                                  : prediction.churn_probability > 0.25
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                            }`}
                            style={{ width: `${prediction.churn_probability * 100}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Risk Level</p>
                        <p
                          className={`text-2xl font-bold px-3 py-2 rounded-lg ${getRiskColor(prediction.risk_label)} inline-block`}
                        >
                          {prediction.risk_label}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Profile */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <ProfileRow label="Customer ID" value={prediction.customer_id} />
                    <ProfileRow label="Age" value={`${formData.age} years`} />
                    <ProfileRow label="Gender" value={formData.gender} />
                    <ProfileRow label="Tenure" value={`${formData.tenure} years`} />
                    <ProfileRow label="Balance" value={`$${(formData.balance || 0).toLocaleString()}`} />
                    <ProfileRow label="Products" value={formData.num_of_products || "0"} />
                    <ProfileRow label="Credit Card" value={formData.has_credit_card ? "Yes" : "No"} />
                    <ProfileRow label="Active Member" value={formData.is_active_member ? "Yes" : "No"} />
                  </div>
                </CardContent>
              </Card>

              {/* Chaos Explainability */}
              {chaos && (
                <Card>
                  <CardHeader>
                    <CardTitle>Chaos-Based Explainability</CardTitle>
                    <CardDescription>Advanced feature analysis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <ProfileRow label="Lyapunov Exponent" value={chaos.lyapunov_exponent?.toFixed(4) || "N/A"} />
                      <ProfileRow label="Chaotic Instability" value={chaos.chaotic_instability?.toFixed(4) || "N/A"} />
                      <ProfileRow label="Recurrence Rate" value={chaos.recurrence_rate?.toFixed(4) || "N/A"} />
                      <ProfileRow label="Determinism" value={chaos.determinism?.toFixed(4) || "N/A"} />
                      <ProfileRow label="Laminarity" value={chaos.laminarity?.toFixed(4) || "N/A"} />
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {!prediction && (
            <Card>
              <CardContent className="pt-8 text-center">
                <TrendingDown className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Fill in the form and submit to see predictions</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function ProfileRow({ label, value }: { label: string; value: any }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border/50">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}
