"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SubmitToolPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
    zipFile: null as File | null,
  })

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, zipFile: file }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
      return
    }
    alert("Tool submitted! Our team will review it within 24 hours.")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl">
            ToolHub
          </Link>
          <Button asChild variant="outline">
            <Link href="/profile">Back</Link>
          </Button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Submit Your Tool</h1>
        <p className="text-lg text-muted-foreground mb-12">Share your creation and earn rewards</p>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {s}
                </div>
              </div>
            ))}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6 bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold">Basic Information</h2>

              <div>
                <label className="block text-sm font-medium mb-2">Tool Name</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., AI Image Generator"
                  required
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="What does your tool do?"
                  required
                  rows={4}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Select a category</option>
                  <option>Image Tools</option>
                  <option>Dev Tools</option>
                  <option>Text Tools</option>
                  <option>Color Tools</option>
                  <option>Utilities</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tags (comma separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="e.g., ai, image, generator"
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* Step 2: Upload */}
          {step === 2 && (
            <div className="space-y-6 bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold">Upload Your Tool</h2>

              <div className="bg-background border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-colors">
                <input
                  type="file"
                  accept=".zip"
                  onChange={handleFileChange}
                  required
                  className="hidden"
                  id="file-input"
                />
                <label htmlFor="file-input" className="cursor-pointer">
                  <p className="text-4xl mb-2">📦</p>
                  <p className="font-semibold mb-1">Drop your ZIP file here</p>
                  <p className="text-sm text-muted-foreground">or click to select</p>
                  {formData.zipFile && (
                    <p className="text-sm text-accent mt-2 font-semibold">{formData.zipFile.name}</p>
                  )}
                </label>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 space-y-2">
                <p className="font-semibold text-sm">Requirements:</p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Must include index.html as entry point</li>
                  <li>• Only HTML, CSS, and client-side JS allowed</li>
                  <li>• No server code or environment files</li>
                  <li>• Max 50MB compressed size</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-6 bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold">Review & Submit</h2>

              <div className="space-y-4 p-6 bg-background rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Tool Name</p>
                  <p className="font-semibold">{formData.title}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Description</p>
                  <p className="font-semibold">{formData.description}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-semibold">{formData.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">File</p>
                  <p className="font-semibold text-accent">{formData.zipFile?.name}</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-lg p-4">
                <p className="font-semibold mb-2">What happens next?</p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>✓ Our team reviews your tool (usually within 24 hours)</li>
                  <li>✓ If approved, you get a Contributor Badge</li>
                  <li>✓ You unlock unlimited free access to your tool</li>
                  <li>✓ Receive exclusive wallpapers and stickers</li>
                  <li>✓ Get featured on the leaderboard</li>
                </ul>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                Back
              </Button>
            )}
            <Button type="submit" className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
              {step === 3 ? "Submit Tool" : "Next"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
