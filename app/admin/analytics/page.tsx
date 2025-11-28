"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

const revenueData = [
  { date: "Jan 1", revenue: 245, ads: 120, cpa: 85, affiliate: 40 },
  { date: "Jan 2", revenue: 389, ads: 180, cpa: 140, affiliate: 69 },
  { date: "Jan 3", revenue: 567, ads: 250, cpa: 200, affiliate: 117 },
  { date: "Jan 4", revenue: 892, ads: 410, cpa: 340, affiliate: 142 },
]

const toolUsageData = [
  { tool: "Image Resizer", uses: 12453 },
  { tool: "Color Converter", uses: 8234 },
  { tool: "JSON Formatter", uses: 6523 },
  { tool: "Base64 Encoder", uses: 5231 },
  { tool: "Unit Converter", uses: 4856 },
]

export default function AnalyticsPage() {
  return (
    <div className="p-6 md:p-12">
      <h1 className="text-4xl font-bold mb-8">Analytics</h1>

      {/* KPIs */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm mb-2">Total Revenue</p>
          <div className="text-3xl font-bold text-accent">$2,093</div>
          <p className="text-xs text-green-600 mt-2">+24% from last period</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm mb-2">Total Users</p>
          <div className="text-3xl font-bold">12,485</div>
          <p className="text-xs text-green-600 mt-2">+2.5% from last period</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm mb-2">Avg Credits/User</p>
          <div className="text-3xl font-bold">187</div>
          <p className="text-xs text-yellow-600 mt-2">Stable</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-muted-foreground text-sm mb-2">Active Sessions</p>
          <div className="text-3xl font-bold">1,234</div>
          <p className="text-xs text-green-600 mt-2">+15% concurrent</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-card border border-border rounded-xl p-8 mb-12">
        <h2 className="text-xl font-bold mb-6">Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="var(--color-accent)" name="Total" strokeWidth={2} />
            <Line type="monotone" dataKey="ads" stroke="var(--color-primary)" name="Ads" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tool Usage */}
      <div className="bg-card border border-border rounded-xl p-8">
        <h2 className="text-xl font-bold mb-6">Top Tools by Usage</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={toolUsageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="tool" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip />
            <Bar dataKey="uses" fill="var(--color-primary)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
