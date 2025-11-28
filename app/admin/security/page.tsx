"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { Shield, LogOut, Smartphone, Key } from "lucide-react"

const activeSessions = [
  {
    id: 1,
    admin: "admin@example.com",
    device: "Chrome - Mac OS",
    ip: "192.168.1.100",
    lastActive: "2 minutes ago",
    location: "United States",
    twoFAMethod: "TOTP",
  },
  {
    id: 2,
    admin: "admin@example.com",
    device: "Safari - iPhone",
    ip: "203.45.67.89",
    lastActive: "1 hour ago",
    location: "United States",
    twoFAMethod: "WebAuthn",
  },
  {
    id: 3,
    admin: "moderator@example.com",
    device: "Firefox - Windows",
    ip: "156.78.90.12",
    lastActive: "12 hours ago",
    location: "Canada",
    twoFAMethod: "TOTP",
  },
]

const suspiciousIPs = [
  {
    ip: "203.145.67.89",
    attempts: 45,
    status: "blocked" as const,
    reason: "Failed login attempts",
  },
  {
    ip: "102.34.56.78",
    attempts: 23,
    status: "flagged" as const,
    reason: "Unusual access pattern",
  },
]

const accessLog = [
  { user: "admin@example.com", action: "Approved tool submission", time: "5 mins ago", severity: "info" },
  { user: "moderator@example.com", action: "Granted 100 credits to user_1234", time: "12 mins ago", severity: "info" },
  { user: "admin@example.com", action: "Deleted tool: 'Old PDF Tool'", time: "1 hour ago", severity: "warning" },
  { user: "admin@example.com", action: "Blocked user_suspicious", time: "2 hours ago", severity: "critical" },
]

const adminUsers = [
  {
    id: "1",
    email: "admin@example.com",
    role: "super_admin",
    twoFAEnabled: true,
    twoFAMethod: "TOTP",
    lastLogin: "2 mins ago",
    status: "active" as const,
  },
  {
    id: "2",
    email: "moderator@example.com",
    role: "moderator",
    twoFAEnabled: true,
    twoFAMethod: "WebAuthn",
    lastLogin: "12 hours ago",
    status: "active" as const,
  },
  {
    id: "3",
    email: "viewer@example.com",
    role: "viewer",
    twoFAEnabled: false,
    twoFAMethod: null,
    lastLogin: "3 days ago",
    status: "inactive" as const,
  },
]

export default function SecurityPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Security & Audit</h1>
        <p className="text-muted-foreground mt-1">Manage sessions, 2FA, IP security, and access logs</p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="2fa">2FA Management</TabsTrigger>
          <TabsTrigger value="ips">IP Security</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Security Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Active Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeSessions.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Blocked IPs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Failed Logins (24h)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">2FA Enabled</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2/3</div>
                <p className="text-xs text-muted-foreground mt-1">66.7%</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Security Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/admin/security/2fa-setup">Setup 2FA</Link>
              </Button>
              <Button variant="outline">Generate API Key</Button>
              <Button variant="outline">View Audit Logs</Button>
              <Button variant="destructive">Force Logout All</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Admin Sessions</CardTitle>
              <CardDescription>Currently logged-in administrators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeSessions.map((session) => (
                <div key={session.id} className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold">{session.admin}</p>
                    <div className="text-xs text-muted-foreground mt-2 space-y-1">
                      <div>{session.device}</div>
                      <div>
                        {session.ip} • {session.location}
                      </div>
                      <div>Last active: {session.lastActive}</div>
                      <div className="mt-2">
                        2FA: <Badge variant="outline">{session.twoFAMethod}</Badge>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="2fa" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Admin 2FA Status</CardTitle>
              <CardDescription>Two-factor authentication configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Admin Email</th>
                      <th className="px-4 py-3 text-left font-semibold">Role</th>
                      <th className="px-4 py-3 text-left font-semibold">2FA Status</th>
                      <th className="px-4 py-3 text-left font-semibold">Method</th>
                      <th className="px-4 py-3 text-left font-semibold">Last Login</th>
                      <th className="px-4 py-3 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminUsers.map((admin) => (
                      <tr key={admin.id} className="border-b hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium">{admin.email}</td>
                        <td className="px-4 py-3">
                          <Badge variant="secondary">{admin.role}</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={admin.twoFAEnabled ? "default" : "secondary"}>
                            {admin.twoFAEnabled ? "Enabled" : "Disabled"}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {admin.twoFAMethod ? (
                            <span className="flex items-center gap-2">
                              {admin.twoFAMethod === "TOTP" ? (
                                <Smartphone className="w-4 h-4" />
                              ) : (
                                <Key className="w-4 h-4" />
                              )}
                              {admin.twoFAMethod}
                            </span>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground text-sm">{admin.lastLogin}</td>
                        <td className="px-4 py-3 text-right">
                          <Button size="sm" variant="outline">
                            Reset 2FA
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Enforce 2FA</CardTitle>
              <CardDescription>Require 2FA for all admin accounts</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="font-medium">Mandatory 2FA</p>
                <p className="text-sm text-muted-foreground">All admins must enable 2FA to access the panel</p>
              </div>
              <input type="checkbox" className="w-5 h-5" defaultChecked />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ips" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Suspicious IPs & Blocking</CardTitle>
              <CardDescription>Manage IP-based security rules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suspiciousIPs.map((entry) => (
                  <div key={entry.ip} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-semibold font-mono">{entry.ip}</p>
                      <p className="text-sm text-muted-foreground mt-1">{entry.reason}</p>
                      <p className="text-xs text-muted-foreground">Failed attempts: {entry.attempts}</p>
                    </div>
                    <Badge variant={entry.status === "blocked" ? "destructive" : "secondary"}>{entry.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Audit Logs</CardTitle>
              <CardDescription>Complete history of admin actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {accessLog.map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{log.user}</p>
                      <p className="text-xs text-muted-foreground mt-1">{log.action}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          log.severity === "critical"
                            ? "destructive"
                            : log.severity === "warning"
                              ? "secondary"
                              : "default"
                        }
                      >
                        {log.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
