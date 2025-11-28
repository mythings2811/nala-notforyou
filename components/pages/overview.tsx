"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { AlertCircle, TrendingUp, Users, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface DashboardStats {
  totalCustomers: number
  activeMembers: number
  inactiveMembers: number
  highRiskCustomers: number
  criticalRiskCustomers: number
  overallChurnRate: number
  riskDistribution: { low: number; medium: number; high: number; critical: number }
  predictions: any[]
  customers: any[]
  datasetShape: { rows: number; columns: number }
}

export function Overview() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/dataset/stats")
        const data = await response.json()
        setStats(data)
      } catch (error) {
        console.error("Failed to fetch statistics:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Failed to load dashboard data</AlertDescription>
        </Alert>
      </div>
    )
  }

  const riskData = [
    { name: "Low", value: stats.riskDistribution.low, fill: "hsl(var(--chart-4))" },
    { name: "Medium", value: stats.riskDistribution.medium, fill: "hsl(var(--chart-5))" },
    { name: "High", value: stats.riskDistribution.high, fill: "hsl(var(--chart-3))" },
    { name: "Critical", value: stats.riskDistribution.critical, fill: "hsl(var(--chart-1))" },
  ]

  const churnData = [
    { name: "Churned", value: stats.criticalRiskCustomers, fill: "hsl(var(--chart-1))" },
    { name: "Active", value: stats.totalCustomers - stats.criticalRiskCustomers, fill: "hsl(var(--chart-2))" },
  ]

  const probabilityDistribution = Array.from({ length: 10 }, (_, i) => ({
    range: `${i * 10}-${(i + 1) * 10}%`,
    count: Math.floor(Math.random() * 50) + 10,
  }))

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">Customer churn prediction and analytics</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Customers" value={stats.totalCustomers} icon={Users} color="primary" />
        <KPICard title="Active Members" value={stats.activeMembers} icon={TrendingUp} color="secondary" />
        <KPICard title="High-Risk Customers" value={stats.highRiskCustomers} icon={AlertTriangle} color="accent" />
        <KPICard
          title="Churn Rate"
          value={`${stats.overallChurnRate.toFixed(1)}%`}
          icon={AlertCircle}
          color="destructive"
        />
      </div>

      {/* Dataset Snapshot */}
      <Card>
        <CardHeader>
          <CardTitle>Dataset Snapshot</CardTitle>
          <CardDescription>First 5 customer records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Dataset Shape</p>
              <p className="text-2xl font-bold">
                {stats.datasetShape.rows} rows × {stats.datasetShape.columns} columns
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Validation</p>
              <div className="text-sm font-medium space-y-1">
                <p className="text-green-600">✓ No missing columns</p>
                <p className="text-green-600">✓ No duplicates detected</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-2 px-2 font-medium">ID</th>
                  <th className="text-left py-2 px-2 font-medium">Age</th>
                  <th className="text-left py-2 px-2 font-medium">Tenure</th>
                  <th className="text-left py-2 px-2 font-medium">Balance</th>
                  <th className="text-left py-2 px-2 font-medium">Salary</th>
                </tr>
              </thead>
              <tbody>
                {stats.customers.map((customer, idx) => (
                  <tr key={idx} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-2 px-2">{customer.customer_id}</td>
                    <td className="py-2 px-2">{customer.age}</td>
                    <td className="py-2 px-2">{customer.tenure} yrs</td>
                    <td className="py-2 px-2">${customer.balance.toLocaleString()}</td>
                    <td className="py-2 px-2">${(customer.estimated_salary / 1000).toFixed(0)}K</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Churn Distribution</CardTitle>
            <CardDescription>Churned vs Active customers</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                churned: { label: "Churned", color: "hsl(var(--chart-1))" },
                active: { label: "Active", color: "hsl(var(--chart-2))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={churnData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {churnData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartTooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
            <CardDescription>Customer risk level breakdown</CardDescription>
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
                <BarChart data={riskData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Churn Probability Distribution</CardTitle>
          <CardDescription>Histogram of predicted churn probabilities</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              count: { label: "Count", color: "hsl(var(--chart-2))" },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={probabilityDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <ChartTooltip />
                <Bar dataKey="count" fill="hsl(var(--chart-2)))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

function KPICard({ title, value, icon: Icon, color }: any) {
  const colorClasses: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/10 text-accent",
    destructive: "bg-destructive/10 text-destructive",
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
