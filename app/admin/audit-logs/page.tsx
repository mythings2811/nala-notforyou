"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Search } from "lucide-react"

interface AuditLog {
  id: number
  timestamp: string
  admin: string
  action: string
  target: string
  targetType: "user" | "tool" | "submission" | "badge" | "reward" | "setting"
  severity: "info" | "warning" | "critical"
  details: string
  ipAddress: string
}

const auditLogs: AuditLog[] = [
  {
    id: 1,
    timestamp: "2024-02-01 14:30:45",
    admin: "admin@example.com",
    action: "Approved Submission",
    target: "ai-image-generator",
    targetType: "submission",
    severity: "info",
    details: "Approved tool submission from john_dev",
    ipAddress: "192.168.1.100",
  },
  {
    id: 2,
    timestamp: "2024-02-01 13:45:20",
    admin: "moderator@example.com",
    action: "Granted Credits",
    target: "user_1234",
    targetType: "user",
    severity: "info",
    details: "Granted 100 credits to user_1234",
    ipAddress: "203.45.67.89",
  },
  {
    id: 3,
    timestamp: "2024-02-01 12:15:10",
    admin: "admin@example.com",
    action: "Deleted Tool",
    target: "old-pdf-tool",
    targetType: "tool",
    severity: "warning",
    details: "Deleted tool due to security vulnerability",
    ipAddress: "192.168.1.100",
  },
  {
    id: 4,
    timestamp: "2024-02-01 11:00:00",
    admin: "admin@example.com",
    action: "Blocked User",
    target: "user_suspicious",
    targetType: "user",
    severity: "critical",
    details: "Blocked user for fraudulent activity",
    ipAddress: "192.168.1.100",
  },
]

export default function AuditLogsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSeverity, setSelectedSeverity] = useState<AuditLog["severity"] | "all">("all")
  const [selectedType, setSelectedType] = useState<AuditLog["targetType"] | "all">("all")

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.admin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.target.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = selectedSeverity === "all" || log.severity === selectedSeverity
    const matchesType = selectedType === "all" || log.targetType === selectedType
    return matchesSearch && matchesSeverity && matchesType
  })

  const getSeverityColor = (severity: AuditLog["severity"]) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 text-red-700"
      case "warning":
        return "bg-yellow-500/10 text-yellow-700"
      default:
        return "bg-blue-500/10 text-blue-700"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Audit Logs</h1>
          <p className="text-muted-foreground mt-1">Complete immutable history of all admin actions</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Logs</p>
            <p className="text-2xl font-bold mt-1">{auditLogs.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Critical Actions</p>
            <p className="text-2xl font-bold mt-1">{auditLogs.filter((l) => l.severity === "critical").length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Warnings</p>
            <p className="text-2xl font-bold mt-1">{auditLogs.filter((l) => l.severity === "warning").length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Active Admins</p>
            <p className="text-2xl font-bold mt-1">2</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search admin, action, or target..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={selectedSeverity} onValueChange={(v) => setSelectedSeverity(v as any)}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="info">Info</TabsTrigger>
                <TabsTrigger value="warning">Warning</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Timestamp</th>
                  <th className="px-4 py-3 text-left font-semibold">Admin</th>
                  <th className="px-4 py-3 text-left font-semibold">Action</th>
                  <th className="px-4 py-3 text-left font-semibold">Target</th>
                  <th className="px-4 py-3 text-left font-semibold">Severity</th>
                  <th className="px-4 py-3 text-left font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b hover:bg-muted/50">
                    <td className="px-4 py-3 text-xs font-mono">{log.timestamp}</td>
                    <td className="px-4 py-3 text-sm">{log.admin}</td>
                    <td className="px-4 py-3 font-medium">{log.action}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline">{log.target}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={getSeverityColor(log.severity)}>{log.severity}</Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
