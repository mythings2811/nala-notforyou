"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Share2, Heart } from "lucide-react"

interface ToolPageProps {
  params: { slug: string }
}

export default function ToolPage({ params }: ToolPageProps) {
  const [credits, setCredits] = useState(50)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [trialState, setTrialState] = useState({ count: 0, remaining: "free" })
  const [output, setOutput] = useState("")
  const [loading, setLoading] = useState(false)

  const toolCost = {
    "image-resizer": 10,
    "color-converter": 5,
    "json-formatter": 0,
    "base64-encoder": 5,
    "unit-converter": 0,
    "text-formatter": 5,
  }

  const cost = toolCost[params.slug as keyof typeof toolCost] || 10

  const getTotalCost = () => {
    if (trialState.count === 0) return 0 // First trial free
    if (trialState.count === 1) return 5 // Second trial costs 5
    return cost // Subsequent trials cost full amount
  }

  const handleRun = async () => {
    const totalCost = getTotalCost()

    if (isLoggedIn && credits < totalCost) {
      alert(`Insufficient credits. You need ${totalCost} credits but have ${credits}`)
      return
    }

    setLoading(true)
    try {
      // Simulate tool execution
      await new Promise((r) => setTimeout(r, 1000))

      if (isLoggedIn && totalCost > 0) {
        // Consume credits
        const newCredits = credits - totalCost
        setCredits(newCredits)
      }

      setTrialState((prev) => ({ ...prev, count: prev.count + 1 }))
      setOutput(`Result from ${params.slug} - executed at ${new Date().toLocaleTimeString()}`)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: window.location.href }),
      })
      const data = await response.json()
      if (navigator.share) {
        navigator.share({ url: data.shortUrl, title: "Check out this tool!" })
      } else {
        alert(`Share link: ${data.shortUrl}`)
      }
    } catch (error) {
      alert("Failed to share")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/tools" className="flex items-center gap-2 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back to Tools</span>
          </Link>
          <div className="flex items-center gap-3">
            {isLoggedIn && (
              <div className="text-sm font-semibold px-3 py-1 bg-primary/10 rounded-full">{credits} credits</div>
            )}
            <Button variant="ghost" onClick={() => setIsLoggedIn(!isLoggedIn)}>
              {isLoggedIn ? "Logout" : "Login"}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tool Info */}
        <div className="mb-12">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Image Resizer</h1>
              <p className="text-lg text-muted-foreground">Resize images in bulk without quality loss</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={handleShare}>
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Trial Info */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            {trialState.count === 0 && (
              <p className="text-sm text-muted-foreground">
                🎉 <strong>First trial free!</strong> No credits required.
              </p>
            )}
            {trialState.count === 1 && (
              <p className="text-sm text-muted-foreground">
                📊 Second trial costs <strong>5 credits</strong>
              </p>
            )}
            {trialState.count > 1 && (
              <p className="text-sm text-muted-foreground">
                💳 Additional trials cost <strong>{cost} credits</strong> each
              </p>
            )}
          </div>
        </div>

        {/* Tool Interface */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Area */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Input</h2>
            <div className="bg-card border border-border rounded-lg p-6 space-y-4 min-h-64">
              <div>
                <label className="block text-sm font-medium mb-2">Select Image</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors">
                  <p className="text-muted-foreground text-sm">Drag and drop or click to select</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Width (px)</label>
                  <input
                    type="number"
                    placeholder="800"
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Height (px)</label>
                  <input
                    type="number"
                    placeholder="600"
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Output Area */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Output</h2>
            <div className="bg-card border border-border rounded-lg p-6 space-y-4 min-h-64">
              {output ? (
                <div className="space-y-4">
                  <div className="bg-background rounded p-4 text-sm font-mono text-muted-foreground">{output}</div>
                  <Button className="w-full bg-secondary hover:bg-secondary/90">Download Result</Button>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                  Results will appear here
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-8 flex gap-4">
          <Button
            size="lg"
            onClick={handleRun}
            disabled={loading}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {loading ? "Processing..." : `Run Tool${getTotalCost() > 0 ? ` (-${getTotalCost()} credits)` : " (Free)"}`}
          </Button>
          {isLoggedIn && getTotalCost() > credits && (
            <Button variant="outline" size="lg" asChild>
              <Link href="/earn">Earn Credits</Link>
            </Button>
          )}
        </div>

        {/* Ad Placeholder */}
        <div className="mt-12 bg-card border border-border rounded-lg p-8 text-center">
          <p className="text-muted-foreground text-sm">Advertisement</p>
        </div>
      </div>
    </div>
  )
}
