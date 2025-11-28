"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ProfilePage() {
  const user = {
    name: "Alex Johnson",
    email: "alex@example.com",
    avatar: "👤",
    credits: 245,
    badges: 8,
    joined: "2 months ago",
    tools: 12,
    games: 45,
    rank: "#324",
  }

  const recentActivity = [
    { action: "Earned 25 credits", source: "Free trial completion", time: "2 hours ago" },
    { action: "Unlocked badge", source: "Power User Badge", time: "1 day ago" },
    { action: "Earned 9 credits", source: "Watched rewarded ad", time: "2 days ago" },
  ]

  const socialLinks = [
    { platform: "Twitter", handle: "@alexdev", icon: "𝕏" },
    { platform: "GitHub", handle: "alexdev", icon: "🐙" },
  ]

  return (
    <div className="p-6 md:p-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">My Profile</h1>
        <p className="text-muted-foreground">Manage your account and track your progress</p>
      </div>

      {/* Profile Card */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="md:col-span-1 bg-card border border-border rounded-xl p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">{user.avatar}</div>
            <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
            <p className="text-muted-foreground text-sm mb-4">{user.email}</p>
            <p className="text-xs text-muted-foreground mb-6">Member for {user.joined}</p>
            <Button asChild>
              <Link href="/settings">Edit Profile</Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-3xl font-bold text-accent mb-1">{user.credits}</div>
              <p className="text-sm text-muted-foreground">Credits Available</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-3xl font-bold text-primary mb-1">{user.badges}</div>
              <p className="text-sm text-muted-foreground">Badges Earned</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-3xl font-bold text-secondary mb-1">{user.tools}</div>
              <p className="text-sm text-muted-foreground">Tools Used</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-3xl font-bold text-chart-1 mb-1">{user.rank}</div>
              <p className="text-sm text-muted-foreground">Global Rank</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-6">
            <p className="font-semibold mb-2">Next Milestone</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">10 Badges (8/10)</span>
              <span className="text-sm font-semibold">80%</span>
            </div>
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: "80%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="mb-12 bg-card border border-border rounded-xl p-8">
        <h3 className="text-xl font-bold mb-6">Social Links</h3>
        <div className="space-y-3">
          {socialLinks.map((link) => (
            <div key={link.platform} className="flex items-center justify-between p-3 bg-background rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{link.icon}</span>
                <div>
                  <p className="font-medium">{link.platform}</p>
                  <p className="text-sm text-muted-foreground">@{link.handle}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </div>
          ))}
          <Button variant="outline" className="w-full bg-transparent">
            Add More Social Links
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-xl p-8">
        <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="font-medium">{activity.action}</p>
                <p className="text-sm text-muted-foreground">{activity.source}</p>
              </div>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
