"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, XCircle, Clock, Download, Code2, Eye } from "lucide-react"

interface Submission {
  id: number
  title: string
  slug: string
  user: string
  userEmail: string
  description: string
  status: "pending" | "approved" | "rejected"
  submitted: string
  downloadUrl: string
  codeUrl: string
  preview: string
}

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: 1,
      title: "AI Image Generator",
      slug: "ai-image-generator",
      user: "john_dev",
      userEmail: "john@example.com",
      description: "Generate AI images using Stable Diffusion API with advanced controls",
      status: "pending",
      submitted: "2 hours ago",
      downloadUrl: "/files/ai-image-generator.zip",
      codeUrl: "https://github.com/john_dev/ai-image-generator",
      preview: "iframe-placeholder",
    },
    {
      id: 2,
      title: "PDF Merger Tool",
      slug: "pdf-merger",
      user: "sarah_tech",
      userEmail: "sarah@example.com",
      description: "Merge multiple PDF files into one with compression options",
      status: "pending",
      submitted: "5 hours ago",
      downloadUrl: "/files/pdf-merger.zip",
      codeUrl: "https://github.com/sarah_tech/pdf-merger",
      preview: "iframe-placeholder",
    },
    {
      id: 3,
      title: "CSV to JSON",
      slug: "csv-to-json",
      user: "mike_tools",
      userEmail: "mike@example.com",
      description: "Convert CSV files to JSON format with mapping options",
      status: "approved",
      submitted: "1 day ago",
      downloadUrl: "/files/csv-to-json.zip",
      codeUrl: "https://github.com/mike_tools/csv-to-json",
      preview: "iframe-placeholder",
    },
  ])

  const [activeTab, setActiveTab] = useState("pending")
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(submissions[0])

  const handleApprove = (id: number) => {
    setSubmissions((prev) => prev.map((sub) => (sub.id === id ? { ...sub, status: "approved" as const } : sub)))
  }

  const handleReject = (id: number) => {
    setSubmissions((prev) => prev.map((sub) => (sub.id === id ? { ...sub, status: "rejected" as const } : sub)))
  }

  const pendingCount = submissions.filter((s) => s.status === "pending").length
  const approvedCount = submissions.filter((s) => s.status === "approved").length
  const rejectedCount = submissions.filter((s) => s.status === "rejected").length

  const filteredSubmissions = submissions.filter((s) => activeTab === "all" || s.status === activeTab)

  const checklist = [
    { label: "Tool runs without errors", checked: true },
    { label: "No malicious code detected", checked: true },
    { label: "UI/UX meets standards", checked: false },
    { label: "Documentation adequate", checked: true },
    { label: "Performance acceptable", checked: true },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Tool Submissions</h1>
        <p className="text-muted-foreground mt-1">Review, approve, and deploy user-submitted tools</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold mt-1">{pendingCount}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500 opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold mt-1">{approvedCount}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500 opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rejected</p>
                <p className="text-2xl font-bold mt-1">{rejectedCount}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500 opacity-20" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Submissions List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pending">Pending ({pendingCount})</TabsTrigger>
                <TabsTrigger value="approved">Approved ({approvedCount})</TabsTrigger>
                <TabsTrigger value="rejected">Rejected ({rejectedCount})</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-2 mt-4">
              {filteredSubmissions.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubmission(sub)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedSubmission?.id === sub.id
                      ? "bg-purple-600/20 border-purple-500 "
                      : "bg-muted border-transparent hover:bg-muted/70"
                  }`}
                >
                  <p className="font-semibold text-sm">{sub.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{sub.user}</p>
                  <p className="text-xs text-muted-foreground">{sub.submitted}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submission Details */}
        {selectedSubmission && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{selectedSubmission.title}</CardTitle>
                  <CardDescription className="mt-2">
                    Submitted by <span className="font-semibold text-foreground">@{selectedSubmission.user}</span> •{" "}
                    {selectedSubmission.submitted}
                  </CardDescription>
                </div>
                <Badge
                  variant={
                    selectedSubmission.status === "approved"
                      ? "default"
                      : selectedSubmission.status === "rejected"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {selectedSubmission.status}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Description */}
              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedSubmission.description}</p>
              </div>

              {/* User Info */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground">Submitted By</p>
                  <p className="font-semibold text-sm">{selectedSubmission.user}</p>
                  <p className="text-xs text-muted-foreground">{selectedSubmission.userEmail}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Tool Slug</p>
                  <p className="font-mono text-sm">{selectedSubmission.slug}</p>
                </div>
              </div>

              {/* Preview */}
              <div>
                <h4 className="font-semibold mb-3">Tool Preview</h4>
                <div className="h-48 bg-background border border-muted-foreground/25 rounded-lg flex items-center justify-center text-muted-foreground">
                  Preview would render here
                </div>
              </div>

              {/* Review Checklist */}
              <div>
                <h4 className="font-semibold mb-3">Review Checklist</h4>
                <div className="space-y-2 p-4 bg-muted rounded-lg">
                  {checklist.map((item, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={item.checked} readOnly className="w-4 h-4" />
                      <span className="text-sm">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              {selectedSubmission.status === "pending" && (
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    onClick={() => handleApprove(selectedSubmission.id)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Approve & Deploy
                  </Button>
                  <Button onClick={() => handleReject(selectedSubmission.id)} className="flex-1" variant="destructive">
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              )}

              {/* Download/View Buttons */}
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Code2 className="w-4 h-4 mr-2" />
                  View Code
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
