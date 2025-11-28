"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

interface Reward {
  id: number
  title: string
  description: string
  cost: number
  type: "wallpaper" | "sticker" | "badge" | "tool_access"
  icon: string
  rarity: "common" | "rare" | "epic" | "legendary"
}

export default function RewardsPage() {
  const [credits, setCredits] = useState(245)

  const rewards: Reward[] = [
    {
      id: 1,
      title: "Purple Gradient Wallpaper Pack",
      description: "10 exclusive wallpapers",
      cost: 100,
      type: "wallpaper",
      icon: "🖼️",
      rarity: "common",
    },
    {
      id: 2,
      title: "Premium Tool Access",
      description: "Advanced image editor features",
      cost: 150,
      type: "tool_access",
      icon: "🎨",
      rarity: "rare",
    },
    {
      id: 3,
      title: "Sticker Pack - Emojis",
      description: "50 custom stickers",
      cost: 75,
      type: "sticker",
      icon: "🎭",
      rarity: "common",
    },
    {
      id: 4,
      title: "Legendary Profile Badge",
      description: "Show off your achievement",
      cost: 250,
      type: "badge",
      icon: "👑",
      rarity: "legendary",
    },
    {
      id: 5,
      title: "Dark Mode Wallpapers",
      description: "15 dark theme wallpapers",
      cost: 120,
      type: "wallpaper",
      icon: "🌙",
      rarity: "rare",
    },
    {
      id: 6,
      title: "Animated Stickers",
      description: "30 animated stickers",
      cost: 200,
      type: "sticker",
      icon: "✨",
      rarity: "epic",
    },
  ]

  const handleRedeem = (cost: number) => {
    if (credits >= cost) {
      setCredits((c) => c - cost)
      alert(`Reward redeemed! ${credits - cost} credits remaining`)
    } else {
      alert(`You need ${cost - credits} more credits`)
    }
  }

  const rarityColors = {
    common: "bg-muted text-muted-foreground",
    rare: "bg-primary/20 text-primary",
    epic: "bg-accent/20 text-accent",
    legendary: "bg-yellow-500/20 text-yellow-600",
  }

  return (
    <div className="p-6 md:p-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Rewards</h1>
          <p className="text-muted-foreground">Redeem your credits for exclusive items</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">Available Credits</p>
          <div className="text-3xl font-bold text-accent">{credits}</div>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {rewards.map((reward) => (
          <div key={reward.id} className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="text-5xl">{reward.icon}</div>
              <div className={`px-2 py-1 rounded text-xs font-bold capitalize ${rarityColors[reward.rarity]}`}>
                {reward.rarity}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-1">{reward.title}</h3>
              <p className="text-sm text-muted-foreground">{reward.description}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-1">
                <span className="text-lg font-bold text-accent">{reward.cost}</span>
                <span className="text-xs text-muted-foreground">credits</span>
              </div>
              <Button
                onClick={() => handleRedeem(reward.cost)}
                disabled={credits < reward.cost}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Redeem
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Redeem History */}
      <div className="bg-card border border-border rounded-xl p-8">
        <h3 className="text-xl font-bold mb-6">Recent Redemptions</h3>
        <div className="space-y-4">
          {[
            { title: "Purple Gradient Wallpaper Pack", date: "2 hours ago", cost: 100 },
            { title: "Sticker Pack - Emojis", date: "1 day ago", cost: 75 },
            { title: "Dark Mode Wallpapers", date: "3 days ago", cost: 120 },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.date}</p>
              </div>
              <p className="font-semibold text-accent">-{item.cost}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
