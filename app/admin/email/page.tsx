"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Send, Mail, Settings, Plus } from "lucide-react"

const emailTemplates = [
  {
    name: "Reward Granted",
    subject: "You earned {credits} credits!",
    recipients: "User",
    uses: 2840,
    openRate: "42%",
  },
  {
    name: "Badge Unlocked",
    subject: "New badge: {badge_name}!",
    recipients: "User",
    uses: 1250,
    openRate: "38%",
  },
  {
    name: "Submission Approved",
    subject: "Your tool is now live!",
    recipients: "Contributor",
    uses: 185,
    openRate: "72%",
  },
  {
    name: "Weekly Newsletter",
    subject: "Your weekly rewards summary",
    recipients: "All Users",
    uses: 12540,
    openRate: "28%",
  },
]

export default function EmailManagementPage() {
  const [showComposer, setShowComposer] = useState(false)

  return (
    <div className="space-y-8 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Email Management</h1>
          <p className="text-muted-foreground mt-1">Templates, campaigns, and automation</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="w-4 h-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Email Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Email Templates</CardTitle>
          <CardDescription>Auto-send templates for user events</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {emailTemplates.map((template) => (
            <div
              key={template.name}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
            >
              <div className="flex-1">
                <p className="font-semibold">{template.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{template.subject}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline">{template.recipients}</Badge>
                  <span className="text-xs text-muted-foreground">Used {template.uses}x</span>
                  <span className="text-xs text-green-500">Open: {template.openRate}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Email Composer */}
      {showComposer && (
        <Card>
          <CardHeader>
            <CardTitle>Send Broadcast Email</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Subject</label>
              <input type="text" className="w-full mt-2 px-3 py-2 border rounded-md bg-background" />
            </div>
            <div>
              <label className="text-sm font-medium">Audience Segment</label>
              <select className="w-full mt-2 px-3 py-2 border rounded-md bg-background">
                <option>All Users</option>
                <option>Streak &gt; 3 days</option>
                <option>Recent PDF tool users</option>
                <option>No activity (7+ days)</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea className="w-full mt-2 px-3 py-2 border rounded-md bg-background h-32" />
            </div>
            <div className="flex gap-2">
              <Button className="bg-accent hover:bg-accent/90">
                <Send className="w-4 h-4 mr-2" />
                Send Now
              </Button>
              <Button variant="outline" onClick={() => setShowComposer(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {!showComposer && (
        <Button variant="outline" onClick={() => setShowComposer(true)} className="w-full">
          <Mail className="w-4 h-4 mr-2" />
          Compose Broadcast Email
        </Button>
      )}

      {/* Campaign History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Campaigns</CardTitle>
          <CardDescription>Email campaigns sent in the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">No campaigns sent yet</div>
        </CardContent>
      </Card>
    </div>
  )
}
