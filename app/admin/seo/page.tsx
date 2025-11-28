"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle } from "lucide-react"

const seoTools = [
  {
    slug: "pdf-to-image",
    title: "PDF to Image - Free Online Converter",
    metaDesc: "Convert PDF files to high-quality images. Fast, secure, no signup needed.",
    ctr: "3.2%",
    impressions: 24500,
    clicks: 784,
    avgPosition: 4.2,
    keywords: ["pdf to image", "convert pdf", "image converter"],
    issues: ["CTR below average", "Consider updating description"],
  },
  {
    slug: "image-compressor",
    title: "Image Compressor - Optimize Images Online",
    metaDesc: "Compress images without losing quality. Batch support.",
    ctr: "5.1%",
    impressions: 18900,
    clicks: 963,
    avgPosition: 2.8,
    keywords: ["image compressor", "compress image", "optimize image"],
    issues: [],
  },
]

export default function SEOManagementPage() {
  const [selectedTool, setSelectedTool] = useState<(typeof seoTools)[0] | null>(null)
  const [editMode, setEditMode] = useState(false)

  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold">SEO Management</h1>
        <p className="text-muted-foreground mt-1">Manage metadata, keywords, and SEO insights</p>
      </div>

      {/* SEO Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg CTR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.1%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Impressions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">43.4K</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Tools with Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      {/* Tools List */}
      <Card>
        <CardHeader>
          <CardTitle>Tools SEO Status</CardTitle>
          <CardDescription>Metadata and keyword optimization</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {seoTools.map((tool) => (
              <div
                key={tool.slug}
                className="p-4 border rounded-lg cursor-pointer hover:bg-muted/50"
                onClick={() => setSelectedTool(tool)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold">{tool.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{tool.metaDesc}</p>
                  </div>
                  {tool.issues.length > 0 && (
                    <Badge variant="destructive" className="ml-2">
                      {tool.issues.length} issue{tool.issues.length !== 1 ? "s" : ""}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-4 text-sm mt-3">
                  <span className="text-muted-foreground">
                    CTR: <span className="font-semibold text-foreground">{tool.ctr}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Position: <span className="font-semibold text-foreground">{tool.avgPosition}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Impressions:{" "}
                    <span className="font-semibold text-foreground">{tool.impressions.toLocaleString()}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Tool Editor */}
      {selectedTool && (
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Edit SEO: {selectedTool.title}</CardTitle>
            <Button variant={editMode ? "default" : "outline"} onClick={() => setEditMode(!editMode)}>
              {editMode ? "Save Changes" : "Edit"}
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedTool.issues.length > 0 && (
              <div className="p-4 border border-yellow-200 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                <div className="flex gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-yellow-900 dark:text-yellow-100">SEO Issues Found</p>
                    <ul className="text-sm text-yellow-800 dark:text-yellow-200 mt-2 space-y-1">
                      {selectedTool.issues.map((issue) => (
                        <li key={issue}>• {issue}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {editMode ? (
              <>
                <div>
                  <label className="text-sm font-medium">Meta Title</label>
                  <input
                    type="text"
                    defaultValue={selectedTool.title}
                    className="w-full mt-2 px-3 py-2 border rounded-md bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Meta Description</label>
                  <textarea
                    defaultValue={selectedTool.metaDesc}
                    className="w-full mt-2 px-3 py-2 border rounded-md bg-background h-20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Keywords</label>
                  <input
                    type="text"
                    defaultValue={selectedTool.keywords.join(", ")}
                    className="w-full mt-2 px-3 py-2 border rounded-md bg-background"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm text-muted-foreground">Meta Title</p>
                  <p className="font-semibold mt-1">{selectedTool.title}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Meta Description</p>
                  <p className="font-semibold mt-1">{selectedTool.metaDesc}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Keywords</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedTool.keywords.map((kw) => (
                      <Badge key={kw} variant="secondary">
                        {kw}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
