"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit2, Trash2, Lock, Unlock, BarChart3 } from "lucide-react"

const games = [
  {
    id: 1,
    name: "Quick Math",
    slug: "quick-math",
    reward_min: 2,
    reward_max: 5,
    locked: false,
    plays_24h: 4230,
    avg_duration: "2m 15s",
    credits_paid: 890,
  },
  {
    id: 2,
    name: "Word Jump",
    slug: "word-jump",
    reward_min: 2,
    reward_max: 3,
    locked: false,
    plays_24h: 3890,
    avg_duration: "3m 45s",
    credits_paid: 650,
  },
  {
    id: 3,
    name: "Memory Master",
    slug: "memory-master",
    reward_min: 3,
    reward_max: 5,
    locked: true,
    plays_24h: 1240,
    avg_duration: "4m 20s",
    credits_paid: 320,
  },
]

export default function GamesManagementPage() {
  const [selectedGame, setSelectedGame] = useState<(typeof games)[0] | null>(null)

  return (
    <div className="space-y-8 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Game Management</h1>
          <p className="text-muted-foreground mt-1">Manage mini-games, rewards, and analytics</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="w-4 h-4 mr-2" />
          Upload New Game
        </Button>
      </div>

      {/* Game Library Table */}
      <Card>
        <CardHeader>
          <CardTitle>Game Library</CardTitle>
          <CardDescription>All available games with reward configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-3 font-semibold">Game Name</th>
                  <th className="text-center py-3 font-semibold">Reward Range</th>
                  <th className="text-center py-3 font-semibold">Status</th>
                  <th className="text-center py-3 font-semibold">Plays (24h)</th>
                  <th className="text-right py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {games.map((game) => (
                  <tr key={game.id} className="border-b hover:bg-muted/50">
                    <td className="py-4 font-medium">{game.name}</td>
                    <td className="text-center py-4">
                      <Badge variant="outline">
                        {game.reward_min}-{game.reward_max} credits
                      </Badge>
                    </td>
                    <td className="text-center py-4">
                      <Badge variant={game.locked ? "secondary" : "default"}>
                        {game.locked ? "Locked" : "Available"}
                      </Badge>
                    </td>
                    <td className="text-center py-4">{game.plays_24h.toLocaleString()}</td>
                    <td className="text-right py-4 flex gap-2 justify-end">
                      <Button size="sm" variant="ghost">
                        <BarChart3 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        {game.locked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Game Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {games.map((game) => (
          <Card key={game.id}>
            <CardHeader>
              <CardTitle className="text-base">{game.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Plays (24h)</p>
                <p className="text-2xl font-bold">{game.plays_24h.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Duration</p>
                <p className="text-lg font-semibold">{game.avg_duration}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Credits Paid</p>
                <p className="text-lg font-semibold">{game.credits_paid}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
