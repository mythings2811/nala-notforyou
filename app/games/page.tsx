"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Game {
  id: number
  title: string
  icon: string
  minReward: number
  maxReward: number
  locked: boolean
  played: number
  bestScore: number
}

export default function GamesPage() {
  const [credits, setCredits] = useState(245)

  const games: Game[] = [
    { id: 1, title: "Tap Master", icon: "👆", minReward: 2, maxReward: 5, locked: false, played: 12, bestScore: 850 },
    { id: 2, title: "Quick Math", icon: "🧮", minReward: 2, maxReward: 8, locked: false, played: 8, bestScore: 125 },
    { id: 3, title: "Memory Game", icon: "🧠", minReward: 2, maxReward: 6, locked: false, played: 15, bestScore: 3200 },
    { id: 4, title: "Flappy Bird", icon: "🐦", minReward: 3, maxReward: 10, locked: true, played: 0, bestScore: 0 },
    {
      id: 5,
      title: "Clicker Frenzy",
      icon: "⚡",
      minReward: 2,
      maxReward: 5,
      locked: false,
      played: 20,
      bestScore: 5000,
    },
    { id: 6, title: "Word Puzzle", icon: "📖", minReward: 3, maxReward: 7, locked: false, played: 6, bestScore: 420 },
  ]

  return (
    <div className="p-6 md:p-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Games</h1>
          <p className="text-muted-foreground">Play games and earn credits</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">Current Balance</p>
          <div className="text-3xl font-bold text-accent">{credits}</div>
        </div>
      </div>

      {/* Leaderboard CTA */}
      <div className="mb-8 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-6 flex items-center justify-between">
        <div>
          <p className="font-semibold">Join the Leaderboard</p>
          <p className="text-sm text-muted-foreground">Play games and compete with others</p>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90">
          <Link href="/leaderboard">View Leaderboard</Link>
        </Button>
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <div
            key={game.id}
            className={`bg-card border ${game.locked ? "border-muted opacity-60" : "border-border"} rounded-xl p-6 space-y-4`}
          >
            <div className="flex items-start justify-between">
              <div className="text-5xl">{game.icon}</div>
              {game.locked && (
                <div className="px-2 py-1 bg-muted text-muted-foreground text-xs font-bold rounded">LOCKED</div>
              )}
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">{game.title}</h3>
              <p className="text-sm text-muted-foreground">
                Earn {game.minReward}-{game.maxReward} credits
              </p>
            </div>

            {!game.locked && game.played > 0 && (
              <div className="bg-background rounded-lg p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Times Played</span>
                  <span className="font-semibold">{game.played}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Best Score</span>
                  <span className="font-semibold">{game.bestScore}</span>
                </div>
              </div>
            )}

            <Button disabled={game.locked} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              {game.locked ? "Unlock Game" : "Play Now"}
            </Button>
          </div>
        ))}
      </div>

      {/* Daily Challenge */}
      <div className="mt-12 bg-gradient-to-r from-accent/20 via-primary/20 to-secondary/20 border border-accent/30 rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4">Daily Challenge</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Today's Goal</p>
            <p className="text-xl font-bold">Play 5 games</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Reward</p>
            <p className="text-xl font-bold text-accent">+50 Credits</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">Progress</p>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-accent" style={{ width: "60%" }} />
            </div>
            <p className="text-xs text-muted-foreground mt-1">3/5 completed</p>
          </div>
        </div>
      </div>
    </div>
  )
}
