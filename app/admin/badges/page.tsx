"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit2, Trash2, Trophy, Star, Zap, Crown } from "lucide-react"

interface BadgeItem {
  id: number
  slug: string
  name: string
  description: string
  icon: string
  rarity: "common" | "rare" | "epic" | "legendary"
  criteria: string
  awardCount: number
  seasonal: boolean
}

export default function BadgesPage() {
  const [badges] = useState<BadgeItem[]>([
    {
      id: 1,
      slug: "power-user",
      name: "Power User",
      description: "Used 100+ tools",
      icon: "⚡",
      rarity: "epic",
      criteria: "tool_runs >= 100",
      awardCount: 342,
      seasonal: false,
    },
    {
      id: 2,
      slug: "contributor",
      name: "Contributor",
      description: "Submitted a tool",
      icon: "🎁",
      rarity: "rare",
      criteria: "submission_approved",
      awardCount: 45,
      seasonal: false,
    },
    {
      id: 3,
      slug: "referral-master",
      name: "Referral Master",
      description: "Referred 10 users",
      icon: "🚀",
      rarity: "legendary",
      criteria: "referral_count >= 10",
      awardCount: 12,
      seasonal: false,
    },
  ])

  const rarityColors: Record<BadgeItem["rarity"], string> = {
    common: "bg-slate-500",
    rare: "bg-blue-500",
    epic: "bg-purple-500",
    legendary: "bg-yellow-500",
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Badges & Achievements</h1>
          <p className="text-muted-foreground mt-1">Create and manage user badges and achievements</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Create Badge
        </Button>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map((badge) => (
          <Card key={badge.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`${rarityColors[badge.rarity]} w-16 h-16 rounded-lg flex items-center justify-center text-3xl`}
                >
                  {badge.icon}
                </div>
                <Badge variant={badge.rarity === "legendary" ? "default" : "secondary"}>{badge.rarity}</Badge>
              </div>

              <h3 className="font-semibold text-lg mb-1">{badge.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{badge.description}</p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Awards Granted:</span>
                  <span className="font-semibold">{badge.awardCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Criteria:</span>
                  <span className="font-mono text-xs">{badge.criteria}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span>{badge.seasonal ? "Seasonal" : "Permanent"}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button size="sm" variant="destructive" className="flex-1">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Badge Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Badge Categories</CardTitle>
          <CardDescription>Distribution of badges by rarity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            {Object.entries(rarityColors).map(([rarity, color]) => (
              <div key={rarity} className="text-center">
                <div className={`${color} w-12 h-12 rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                  {rarity === "common" && <Star className="w-6 h-6 text-white" />}
                  {rarity === "rare" && <Trophy className="w-6 h-6 text-white" />}
                  {rarity === "epic" && <Crown className="w-6 h-6 text-white" />}
                  {rarity === "legendary" && <Zap className="w-6 h-6 text-white" />}
                </div>
                <p className="text-sm font-semibold capitalize">{rarity}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
