"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Tool {
  slug: string
  title: string
  description: string
  category: string
  icon: string
  featured: boolean
}

const tools: Tool[] = [
  {
    slug: "image-resizer",
    title: "Image Resizer",
    description: "Resize images in bulk without quality loss",
    category: "Image Tools",
    icon: "🖼️",
    featured: true,
  },
  {
    slug: "color-converter",
    title: "Color Converter",
    description: "Convert between HEX, RGB, HSL color formats",
    category: "Color Tools",
    icon: "🎨",
    featured: true,
  },
  {
    slug: "json-formatter",
    title: "JSON Formatter",
    description: "Format and validate JSON with syntax highlighting",
    category: "Dev Tools",
    icon: "{}",
    featured: false,
  },
  {
    slug: "base64-encoder",
    title: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings",
    category: "Dev Tools",
    icon: "🔐",
    featured: false,
  },
  {
    slug: "unit-converter",
    title: "Unit Converter",
    description: "Convert between different units of measurement",
    category: "Utilities",
    icon: "📏",
    featured: false,
  },
  {
    slug: "text-formatter",
    title: "Text Formatter",
    description: "Convert text case, remove duplicates, sort lines",
    category: "Text Tools",
    icon: "✏️",
    featured: false,
  },
]

const categories = ["All", "Image Tools", "Color Tools", "Dev Tools", "Text Tools", "Utilities"]

export default function ToolsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTools = tools.filter((tool) => {
    const matchCategory = selectedCategory === "All" || tool.category === selectedCategory
    const matchSearch =
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">T</div>
            <span className="hidden sm:inline">ToolHub</span>
          </Link>
          <div className="flex-1 max-w-md">
            <input
              type="search"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button asChild>
            <Link href="/profile">My Account</Link>
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Browse All Tools</h1>
          <p className="text-lg text-muted-foreground">100+ free tools to boost your productivity</p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tool Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool) => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`}>
                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary transition-all h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{tool.icon}</div>
                    {tool.featured && (
                      <div className="px-2 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold">Featured</div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{tool.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{tool.description}</p>
                  <div className="text-xs text-muted-foreground">{tool.category}</div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No tools found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
