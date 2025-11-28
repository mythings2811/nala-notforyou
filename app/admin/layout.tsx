"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: "📊" },
  { label: "Tools", href: "/admin/tools", icon: "🛠️" },
  { label: "Submissions", href: "/admin/submissions", icon: "📤" },
  { label: "Users", href: "/admin/users", icon: "👥" },
  { label: "Badges", href: "/admin/badges", icon: "🏅" },
  { label: "Games", href: "/admin/games", icon: "🎮" },
  { label: "Email", href: "/admin/email", icon: "📧" },
  { label: "Analytics", href: "/admin/analytics", icon: "📈" },
  { label: "Security", href: "/admin/security", icon: "🔒" },
  { label: "SEO", href: "/admin/seo", icon: "🔍" },
  { label: "Offers", href: "/admin/offers", icon: "🎁" },
  { label: "Audit Logs", href: "/admin/audit", icon: "📝" },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Security Notice */}
      <div className="bg-destructive/10 border-b border-destructive/20 px-4 py-3 text-sm text-destructive">
        ⚠️ Admin Panel - 2FA Required - All actions logged for security audit
      </div>

      {/* Mobile header */}
      <div className="sticky top-0 z-40 md:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="font-bold">
          Admin
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
          ☰
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform md:relative md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="p-6 space-y-8">
            <Link href="/admin" className="hidden md:block font-bold text-xl">
              ToolHub Admin
            </Link>

            <nav className="space-y-2">
              {adminNav.map((item) => (
                <Link key={item.href} href={item.href}>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-muted transition-colors flex items-center gap-3"
                  >
                    <span>{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                </Link>
              ))}
            </nav>

            <div className="border-t border-border pt-4 space-y-2">
              <Link href="/admin/settings">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <span className="mr-2">⚙️</span> Settings
                </Button>
              </Link>
              <Button variant="destructive" className="w-full">
                Sign Out
              </Button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
