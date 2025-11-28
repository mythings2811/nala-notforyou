"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { AlertCircle, Users, Zap, DollarSign, Activity, Download, RefreshCw, ArrowUp, ArrowDown } from "lucide-react"

// Sample data
const revenueData = [
  { date: "Mon", adsense: 240, cpa: 140, affiliate: 100, shortener: 60 },
  { date: "Tue", adsense: 300, cpa: 180, affiliate: 120, shortener: 80 },
  { date: "Wed", adsense: 280, cpa: 160, affiliate: 110, shortener: 70 },
  { date: "Thu", adsense: 350, cpa: 200, affiliate: 140, shortener: 90 },
  { date: "Fri", adsense: 320, cpa: 190, affiliate: 130, shortener: 85 },
  { date: "Sat", adsense: 400, cpa: 220, affiliate: 150, shortener: 100 },
  { date: "Sun", adsense: 380, cpa: 210, affiliate: 140, shortener: 95 },
]

const toolCategoryData = [
  { name: "PDF Tools", value: 35, color: "#8b5cf6" },
  { name: "Image Tools", value: 28, color: "#3b82f6" },
  { name: "AI Tools", value: 22, color: "#ec4899" },
  { name: "Text Tools", value: 15, color: "#10b981" },
]

const topTools = [
  { name: "PDF to Image", runs: 15420, revenue: 2340, errors: 2 },
  { name: "Image Compressor", runs: 12890, revenue: 1890, errors: 5 },
  { name: "CSV to JSON", runs: 10240, revenue: 1540, errors: 1 },
  { name: "Markdown to HTML", runs: 8950, revenue: 1200, errors: 3 },
]

const creditsData = [
  { type: "Earned (24h)", value: 45230, change: "+12%" },
  { type: "Consumed (24h)", value: 32100, change: "+8%" },
  { type: "In Circulation", value: 285000, change: "+3%" },
]

const pendingItems = [
  { type: "Tool Submissions", count: 12, priority: "high" },
  { type: "CPA Offer Reviews", count: 5, priority: "medium" },
  { type: "Affiliate Confirmations", count: 3, priority: "medium" },
  { type: "Fraud Flags", count: 2, priority: "high" },
]

const recentAlerts = [
  { message: "Unusual credit spike detected for user_4829", severity: "warning", time: "5m ago" },
  { message: "5 failed CPA callbacks from CPAGrip", severity: "error", time: "12m ago" },
  { message: "PDF to Image tool slow load time (4.2s)", severity: "warning", time: "28m ago" },
  { message: "New contributor submitted 3 tools", severity: "info", time: "1h ago" },
]

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState("7d")
  const [selectedMetric, setSelectedMetric] = useState("revenue")

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Complete platform analytics and overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2">
        {["24h", "7d", "30d", "90d"].map((range) => (
          <Button
            key={range}
            variant={timeRange === range ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeRange(range)}
          >
            {range}
          </Button>
        ))}
      </div>

      {/* KPI Cards - Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Total Users
              </span>
              <ArrowUp className="w-4 h-4 text-green-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,485</div>
            <p className="text-xs text-muted-foreground mt-1">+2.5% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Daily Active Users
              </span>
              <ArrowUp className="w-4 h-4 text-green-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,240</div>
            <p className="text-xs text-muted-foreground mt-1">+8.3% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center justify-between">
              <span className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Today's Revenue
              </span>
              <ArrowUp className="w-4 h-4 text-green-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,840</div>
            <p className="text-xs text-muted-foreground mt-1">Ads: $940 | CPA: $650 | Other: $250</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Tool Runs (24h)
              </span>
              <ArrowDown className="w-4 h-4 text-red-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87,320</div>
            <p className="text-xs text-muted-foreground mt-1">-3.2% from yesterday</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue & Credits Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
            <CardDescription>Last 7 days by source</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="adsense" fill="#8b5cf6" />
                <Bar dataKey="cpa" fill="#3b82f6" />
                <Bar dataKey="affiliate" fill="#ec4899" />
                <Bar dataKey="shortener" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tools by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Tool Usage by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={toolCategoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                  {toolCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {toolCategoryData.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    {cat.name}
                  </span>
                  <span className="font-medium">{cat.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credits Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {creditsData.map((item) => (
          <Card key={item.type}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">{item.type}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value.toLocaleString()}</div>
              <p className="text-xs text-green-500 mt-1">{item.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Top Performing Tools */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Tools</CardTitle>
          <CardDescription>Based on runs, revenue, and error rate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-3 font-semibold">Tool Name</th>
                  <th className="text-right py-3 font-semibold">Runs</th>
                  <th className="text-right py-3 font-semibold">Revenue</th>
                  <th className="text-right py-3 font-semibold">Errors</th>
                  <th className="text-right py-3 font-semibold">Error Rate</th>
                </tr>
              </thead>
              <tbody>
                {topTools.map((tool) => (
                  <tr key={tool.name} className="border-b hover:bg-muted/50">
                    <td className="py-3 font-medium">{tool.name}</td>
                    <td className="text-right py-3">{tool.runs.toLocaleString()}</td>
                    <td className="text-right py-3 text-green-500">${tool.revenue.toLocaleString()}</td>
                    <td className="text-right py-3">{tool.errors}</td>
                    <td className="text-right py-3">{((tool.errors / (tool.runs / 1000)) * 100).toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pending Items & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Pending Items
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingItems.map((item) => (
              <div key={item.type} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="font-medium">{item.type}</span>
                <div className="flex items-center gap-2">
                  <Badge variant={item.priority === "high" ? "destructive" : "default"}>{item.count}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAlerts.map((alert, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                <div
                  className={`w-2 h-2 mt-2 rounded-full ${
                    alert.severity === "error"
                      ? "bg-red-500"
                      : alert.severity === "warning"
                        ? "bg-yellow-500"
                        : "bg-blue-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
