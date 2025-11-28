"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Profile", href: "/profile", icon: "👤" },
  { label: "Earn Credits", href: "/earn", icon: "💰" },
  { label: "Games", href: "/games", icon: "🎮" },
  { label: "Rewards", href: "/rewards", icon: "🎁" },
  { label: "Leaderboard", href: "/leaderboard", icon: "🏆" },
  { label: "Settings", href: "/settings", icon: "⚙️" },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile header */}
      <div className="sticky top-0 z-40 md:hidden bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold">
          ToolHub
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
            <Link href="/" className="hidden md:block font-bold text-xl">
              ToolHub
            </Link>

            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-muted transition-colors flex items-center gap-3"
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                </Link>
              ))}
            </nav>

            <div className="border-t border-border pt-4">
              <Button variant="outline" className="w-full bg-transparent">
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
