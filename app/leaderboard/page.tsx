"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type LeaderboardTab = "tools" | "contributors" | "games"

interface LeaderboardEntry {
  rank: number
  user: string
  value: number
  badge?: string
  change?: number
}

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>("tools")

  const toolsLeaderboard: LeaderboardEntry[] = [
    { rank: 1, user: "TechMaster", value: 2847, badge: "👑", change: 0 },
    { rank: 2, user: "CodeWizard", value: 2634, badge: "🥈", change: 1 },
    { rank: 3, user: "ToolsCollector", value: 2521, badge: "🥉", change: -1 },
    { rank: 4, user: "PowerUser", value: 2340, change: 2 },
    { rank: 5, user: "DevHelper", value: 2156, change: -1 },
  ]

  const contributorsLeaderboard: LeaderboardEntry[] = [
    { rank: 1, user: "john_dev", value: 12, badge: "👑" },
    { rank: 2, user: "sarah_tools", value: 8, badge: "🥈" },
    { rank: 3, user: "mike_code", value: 7, badge: "🥉" },
  ]

  const gamesLeaderboard: LeaderboardEntry[] = [
    { rank: 1, user: "GamerPro", value: 42500, badge: "👑" },
    { rank: 2, user: "QuickClicker", value: 38200, badge: "🥈" },
    { rank: 3, user: "GameMaster", value: 35100, badge: "🥉" },
  ]

  const data = {
    tools: toolsLeaderboard,
    contributors: contributorsLeaderboard,
    games: gamesLeaderboard,
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl">
            ToolHub
          </Link>
          <Button asChild>
            <Link href="/profile">My Account</Link>
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Leaderboards</h1>
          <p className="text-lg text-muted-foreground">Compete and climb the ranks</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-2 border-b border-border">
          {["tools", "contributors", "games"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as LeaderboardTab)}
              className={`px-4 py-2 capitalize font-medium transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "tools" && "Top Tool Users"}
              {tab === "contributors" && "Top Contributors"}
              {tab === "games" && "Top Gamers"}
            </button>
          ))}
        </div>

        {/* Your Rank */}
        <div className="mb-8 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-6">
          <p className="text-sm text-muted-foreground mb-1">Your Rank</p>
          <div className="flex items-center gap-4">
            <div className="text-4xl font-bold">#324</div>
            <div>
              <p className="font-semibold">
                2,145 {activeTab === "contributors" ? "Tools" : activeTab === "games" ? "Points" : "Uses"}
              </p>
              <p className="text-sm text-muted-foreground">Top 5% of users</p>
            </div>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Rank</th>
                  <th className="px-6 py-4 text-left font-semibold">User</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    {activeTab === "tools" && "Tool Uses"}
                    {activeTab === "contributors" && "Tools Submitted"}
                    {activeTab === "games" && "High Score"}
                  </th>
                  <th className="px-6 py-4 text-right font-semibold">Change</th>
                </tr>
              </thead>
              <tbody>
                {data[activeTab].map((entry) => (
                  <tr key={entry.rank} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{entry.badge || "•"}</span>
                        <span className="font-bold text-lg">#{entry.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{entry.user}</td>
                    <td className="px-6 py-4 text-right font-bold">{entry.value.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right">
                      {entry.change !== undefined && (
                        <span
                          className={
                            entry.change > 0
                              ? "text-green-600"
                              : entry.change < 0
                                ? "text-red-600"
                                : "text-muted-foreground"
                          }
                        >
                          {entry.change > 0 ? "↑" : entry.change < 0 ? "↓" : "→"} {Math.abs(entry.change)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-xl">
          <p className="text-sm text-muted-foreground">
            Leaderboards update every hour. Rankings are based on verified activity. Suspicious patterns may be reviewed
            and accounts may be temporarily restricted.
          </p>
        </div>
      </div>
    </div>
  )
}
