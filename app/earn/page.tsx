"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

type EarnTab = "ads" | "games" | "offers" | "affiliate" | "referral"

export default function EarnPage() {
  const [activeTab, setActiveTab] = useState<EarnTab>("ads")
  const [credits, setCredits] = useState(245)

  const tabs = [
    { id: "ads" as const, label: "Watch Ads", icon: "📺" },
    { id: "games" as const, label: "Mini Games", icon: "🎮" },
    { id: "offers" as const, label: "Offers", icon: "📝" },
    { id: "affiliate" as const, label: "Affiliate", icon: "🤝" },
    { id: "referral" as const, label: "Referrals", icon: "👥" },
  ]

  const handleEarnCredits = (amount: number) => {
    setCredits((c) => c + amount)
    alert(`You earned ${amount} credits!`)
  }

  return (
    <div className="p-6 md:p-12">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Earn Credits</h1>
          <p className="text-muted-foreground">Complete tasks and earn rewards</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">Current Balance</p>
          <div className="text-3xl font-bold text-accent">{credits}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-colors flex items-center gap-2 ${
              activeTab === tab.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {activeTab === "ads" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-xl p-6 mb-6">
              <p className="font-semibold mb-2">How it works</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Watch a short ad (30-60 seconds)</li>
                <li>• Earn 8-9 credits per ad</li>
                <li>• Unlimited daily - no caps!</li>
                <li>• Some ads require interaction</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-6">
                  <div className="mb-4">
                    <div className="w-full h-32 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                      Video Ad
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">+9 Credits</p>
                      <p className="text-xs text-muted-foreground">60 sec video</p>
                    </div>
                    <Button onClick={() => handleEarnCredits(9)} className="bg-accent hover:bg-accent/90">
                      Watch
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "games" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-xl p-6 mb-6">
              <p className="font-semibold mb-2">Play & Earn</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Play mini games and earn credits</li>
                <li>• 10 free games available</li>
                <li>• 10 premium games (unlock with progress)</li>
                <li>• Higher scores = more credits</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-6 text-center">
                  <div className="text-5xl mb-4">🎯</div>
                  <p className="font-semibold mb-2">Game {i + 1}</p>
                  <p className="text-xs text-muted-foreground mb-4">Earn 2-10 credits</p>
                  <Button onClick={() => handleEarnCredits(5)} className="w-full bg-secondary hover:bg-secondary/90">
                    Play Now
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "offers" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-xl p-6 mb-6">
              <p className="font-semibold mb-2">Complete Offers</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Sign up for services</li>
                <li>• High payouts (12-40+ credits)</li>
                <li>• Verification required</li>
              </ul>
            </div>

            <div className="space-y-3">
              {[
                { title: "Canva Pro Trial", reward: 25, description: "30-day free trial" },
                { title: "Audible Sign Up", reward: 25, description: "New members only" },
                { title: "Skillshare Free Month", reward: 12, description: "Premium access trial" },
              ].map((offer, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-6 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{offer.title}</p>
                    <p className="text-sm text-muted-foreground">{offer.description}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-accent">{offer.reward}</p>
                    <Button
                      onClick={() => handleEarnCredits(offer.reward)}
                      className="mt-2 bg-accent hover:bg-accent/90"
                    >
                      Get
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "affiliate" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-accent/20 to-secondary/20 border border-accent/30 rounded-xl p-6 mb-6">
              <p className="font-semibold mb-2">Affiliate Program Coming Soon</p>
              <p className="text-sm text-muted-foreground mb-4">
                Earn commissions when people purchase through your links
              </p>
              <Button className="bg-accent hover:bg-accent/90">Notify Me</Button>
            </div>
          </div>
        )}

        {activeTab === "referral" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-accent/20 to-secondary/20 border border-accent/30 rounded-xl p-6 mb-6">
              <p className="font-semibold mb-2">Referral Program</p>
              <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                <li>• Share your referral link</li>
                <li>• Earn 10 credits per friend signup</li>
                <li>• Friend gets 5 bonus credits</li>
              </ul>

              <div className="bg-background rounded-lg p-4 mb-4">
                <p className="text-xs text-muted-foreground mb-2">Your Referral Link</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value="https://thl.ink/ref-alex-123"
                    className="flex-1 px-3 py-2 bg-card border border-border rounded text-sm font-mono"
                  />
                  <Button variant="outline">Copy</Button>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">Friends Joined</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">30</div>
                  <p className="text-xs text-muted-foreground">Credits Earned</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
