"use client"

import { Button } from "@/components/ui/button"

interface AuditLog {
  id: number
  admin: string
  action: string
  target: string
  timestamp: string
  details: string
}

export default function AuditLogsPage() {
  const logs: AuditLog[] = [
    {
      id: 1,
      admin: "admin@example.com",
      action: "APPROVED_SUBMISSION",
      target: "csv-to-json",
      timestamp: "2024-01-15 10:30:45",
      details: "Tool deployed to production",
    },
    {
      id: 2,
      admin: "admin@example.com",
      action: "GRANTED_CREDITS",
      target: "user_12345",
      timestamp: "2024-01-15 09:15:22",
      details: "Awarded 250 credits for fraud review",
    },
    {
      id: 3,
      admin: "moderator@example.com",
      action: "BLOCKED_USER",
      target: "user_67890",
      timestamp: "2024-01-14 15:45:10",
      details: "Suspicious activity detected",
    },
    {
      id: 4,
      admin: "admin@example.com",
      action: "CREATED_BADGE",
      target: "power-user-badge",
      timestamp: "2024-01-14 11:20:33",
      details: "New milestone badge created",
    },
  ]

  return (
    <div className="p-6 md:p-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Audit Logs</h1>
        <p className="text-muted-foreground">Complete record of all admin actions for security and compliance</p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex gap-4">
        <input
          type="text"
          placeholder="Search by admin or action..."
          className="flex-1 px-4 py-2 bg-card border border-border rounded-lg text-sm"
        />
        <select className="px-4 py-2 bg-card border border-border rounded-lg text-sm">
          <option>All Actions</option>
          <option>Approved Submissions</option>
          <option>User Management</option>
          <option>Credits Granted</option>
        </select>
        <Button variant="outline">Export Logs</Button>
      </div>

      {/* Logs Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Timestamp</th>
                <th className="px-6 py-4 text-left font-semibold">Admin</th>
                <th className="px-6 py-4 text-left font-semibold">Action</th>
                <th className="px-6 py-4 text-left font-semibold">Target</th>
                <th className="px-6 py-4 text-left font-semibold">Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-border hover:bg-muted transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{log.timestamp}</td>
                  <td className="px-6 py-4">{log.admin}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded">{log.action}</span>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">{log.target}</td>
                  <td className="px-6 py-4 text-muted-foreground">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Showing 1-4 of 1,247 logs</p>
          <div className="flex gap-2">
            <Button variant="outline" disabled>
              Previous
            </Button>
            <Button variant="outline">Next</Button>
          </div>
        </div>
      </div>

      {/* Retention Notice */}
      <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-xl">
        <p className="text-sm text-muted-foreground">
          Audit logs are retained for 90 days for security and compliance purposes. Access to these logs is strictly
          controlled and all access is itself logged.
        </p>
      </div>
    </div>
  )
}
