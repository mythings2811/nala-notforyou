"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit2, Trash2 } from "lucide-react"

interface RewardItem {
  id: number
  name: string
  description: string
  icon: string
  costCredits: number
  rarity: "common" | "rare" | "epic" | "legendary"
  inventory: number
  redeemed: number
  active: boolean
}

export default function RewardsPage() {
  const [rewards] = useState<RewardItem[]>([
    {
      id: 1,
      name: "Premium Theme",
      description: "Unlock premium UI themes",
      icon: "🎨",
      costCredits: 500,
      rarity: "rare",
      inventory: 999,
      redeemed: 45,
      active: true,
    },
    {
      id: 2,
      name: "VIP Badge",
      description: "Display VIP badge on profile",
      icon: "👑",
      costCredits: 1000,
      rarity: "epic",
      inventory: 100,
      redeemed: 12,
      active: true,
    },
    {
      id: 3,
      name: "Exclusive Wallpaper Pack",
      description: "10 premium wallpapers",
      icon: "📦",
      costCredits: 300,
      rarity: "common",
      inventory: 50,
      redeemed: 28,
      active: true,
    },
  ])

  const rarityColors: Record<RewardItem["rarity"], string> = {
    common: "bg-slate-500",
    rare: "bg-blue-500",
    epic: "bg-purple-500",
    legendary: "bg-yellow-500",
  }

  const totalRedeemed = rewards.reduce((sum, r) => sum + r.redeemed, 0)
  const totalValue = rewards.reduce((sum, r) => sum + r.redeemed * r.costCredits, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Rewards Management</h1>
          <p className="text-muted-foreground mt-1">Create and manage redeemable rewards</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Reward
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Redemptions</p>
            <p className="text-2xl font-bold mt-1">{totalRedeemed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Credits Redeemed</p>
            <p className="text-2xl font-bold mt-1">{totalValue.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Active Rewards</p>
            <p className="text-2xl font-bold mt-1">{rewards.filter((r) => r.active).length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rewards.map((reward) => (
          <Card key={reward.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`${rarityColors[reward.rarity]} w-14 h-14 rounded-lg flex items-center justify-center text-2xl`}
                >
                  {reward.icon}
                </div>
                <div className="flex gap-2">
                  <Badge variant={reward.active ? "default" : "secondary"}>
                    {reward.active ? "Active" : "Inactive"}
                  </Badge>
                  <Badge variant="secondary">{reward.rarity}</Badge>
                </div>
              </div>

              <h3 className="font-semibold text-lg mb-1">{reward.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{reward.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="p-2 bg-muted rounded">
                  <p className="text-xs text-muted-foreground">Cost</p>
                  <p className="font-semibold">{reward.costCredits} credits</p>
                </div>
                <div className="p-2 bg-muted rounded">
                  <p className="text-xs text-muted-foreground">Inventory</p>
                  <p className="font-semibold">{reward.inventory === 999 ? "Unlimited" : reward.inventory}</p>
                </div>
                <div className="p-2 bg-muted rounded">
                  <p className="text-xs text-muted-foreground">Redeemed</p>
                  <p className="font-semibold">{reward.redeemed}</p>
                </div>
                <div className="p-2 bg-muted rounded">
                  <p className="text-xs text-muted-foreground">Value</p>
                  <p className="font-semibold">{(reward.redeemed * reward.costCredits).toLocaleString()}</p>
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
    </div>
  )
}
