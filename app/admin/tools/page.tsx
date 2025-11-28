"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Upload, Edit2, Trash2, Reply as Deploy, Eye } from "lucide-react"

interface Tool {
  id: string
  slug: string
  title: string
  category: string
  status: "draft" | "published" | "archived" | "suspended"
  uses: number
  rating: number
  ratingCount: number
  author: string
  createdAt: string
  creditCost: number
  isFeatured: boolean
  isOpen: boolean
}

export default function ToolsManagementPage() {
  const [tools] = useState<Tool[]>([
    {
      id: "1",
      slug: "pdf-to-image",
      title: "PDF to Image",
      category: "PDF Tools",
      status: "published",
      uses: 15420,
      rating: 4.8,
      ratingCount: 234,
      author: "admin",
      createdAt: "2024-01-15",
      creditCost: 5,
      isFeatured: true,
      isOpen: true,
    },
    {
      id: "2",
      slug: "image-compressor",
      title: "Image Compressor",
      category: "Image Tools",
      status: "published",
      uses: 12890,
      rating: 4.6,
      ratingCount: 189,
      author: "contributor",
      createdAt: "2024-01-10",
      creditCost: 3,
      isFeatured: true,
      isOpen: true,
    },
    {
      id: "3",
      slug: "csv-to-json",
      title: "CSV to JSON",
      category: "Data Tools",
      status: "draft",
      uses: 0,
      rating: 0,
      ratingCount: 0,
      author: "new_contributor",
      createdAt: "2024-02-01",
      creditCost: 2,
      isFeatured: false,
      isOpen: false,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<Tool["status"] | "all">("all")

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.slug.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || tool.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tools Management</h1>
          <p className="text-muted-foreground mt-1">Upload, edit, deploy, and manage all platform tools</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Upload New Tool
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by title or slug..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={selectedStatus} onValueChange={(v) => setSelectedStatus(v as any)}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="published">Published</TabsTrigger>
                <TabsTrigger value="draft">Draft</TabsTrigger>
                <TabsTrigger value="archived">Archived</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Tools List */}
      <div className="grid gap-4">
        {filteredTools.map((tool) => (
          <Card key={tool.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{tool.title}</h3>
                    <Badge variant={tool.status === "published" ? "default" : "secondary"}>{tool.status}</Badge>
                    {tool.isFeatured && <Badge className="bg-yellow-600">Featured</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Slug: {tool.slug}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Category:</span> {tool.category}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Uses:</span> {tool.uses.toLocaleString()}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Credits:</span> {tool.creditCost}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Rating:</span> {tool.rating}/5 ({tool.ratingCount})
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span> {tool.isOpen ? "Open Source" : "Proprietary"}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  {tool.status === "draft" && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <Deploy className="w-4 h-4 mr-2" />
                      Deploy
                    </Button>
                  )}
                  <Button size="sm" variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tool Upload Card */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload New Tool
          </CardTitle>
          <CardDescription>Drag and drop or click to select tool file</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center">
            <p className="text-muted-foreground mb-4">Supported: ZIP files with HTML, CSS, JS</p>
            <Button variant="outline">
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
