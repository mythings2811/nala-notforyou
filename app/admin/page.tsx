"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminDashboard() {
  const stats = [
    { label: "Total Users", value: "12,485", change: "+2.5%", icon: "👥" },
    { label: "Tools Published", value: "147", change: "+8", icon: "🛠️" },
    { label: "Submissions Pending", value: "23", change: "", icon: "📤" },
    { label: "Monthly Revenue", value: "$4,230", change: "+15%", icon: "💰" },
  ]

  const recentSubmissions = [
    { title: "AI Image Generator", user: "john_dev", status: "pending", submitted: "2 hours ago" },
    { title: "PDF Merger Tool", user: "sarah_tech", status: "pending", submitted: "5 hours ago" },
    { title: "CSV to JSON", user: "mike_tools", status: "approved", submitted: "1 day ago" },
  ]

  return (
    <div className="p-6 md:p-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">System overview and key metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{stat.icon}</span>
              {stat.change && <span className="text-xs text-accent font-semibold">{stat.change}</span>}
            </div>
            <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Link href="/admin/tools" className="block">
          <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-4">🛠️</div>
            <h3 className="font-semibold mb-2">Manage Tools</h3>
            <p className="text-sm text-muted-foreground">Add, edit, or remove tools from the platform</p>
          </div>
        </Link>

        <Link href="/admin/submissions" className="block">
          <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-4">📤</div>
            <h3 className="font-semibold mb-2">Review Submissions</h3>
            <p className="text-sm text-muted-foreground">Approve or reject user-submitted tools</p>
          </div>
        </Link>

        <Link href="/admin/badges" className="block">
          <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer">
            <div className="text-4xl mb-4">🏅</div>
            <h3 className="font-semibold mb-2">Manage Badges</h3>
            <p className="text-sm text-muted-foreground">Create and manage reward badges</p>
          </div>
        </Link>
      </div>

      {/* Recent Submissions */}
      <div className="bg-card border border-border rounded-xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Pending Submissions</h3>
          <Button asChild variant="outline">
            <Link href="/admin/submissions">View All</Link>
          </Button>
        </div>

        <div className="space-y-4">
          {recentSubmissions.map((sub, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="font-semibold">{sub.title}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                  <span>By @{sub.user}</span>
                  <span>{sub.submitted}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`px-2 py-1 rounded text-xs font-bold ${sub.status === "pending" ? "bg-yellow-500/20 text-yellow-600" : "bg-green-500/20 text-green-600"}`}
                >
                  {sub.status}
                </div>
                {sub.status === "pending" && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Reject
                    </Button>
                    <Button size="sm" className="bg-accent hover:bg-accent/90">
                      Approve
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
