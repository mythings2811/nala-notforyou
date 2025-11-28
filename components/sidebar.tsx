"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, Upload, Brain, Users, Settings, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

const navigationItems = [
  { href: "/", label: "Overview", icon: BarChart3 },
  { href: "/prediction", label: "Single Prediction", icon: BookOpen },
  { href: "/bulk", label: "Bulk Prediction", icon: Upload },
  { href: "/model-insights", label: "Model Insights", icon: Brain },
  { href: "/retention", label: "Retention Engine", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">Churn AI</h1>
        <p className="text-sm text-sidebar-foreground/70">Prediction Dashboard</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href || (pathname === "/" && item.href === "/")
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-border",
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/60 text-center">Version 1.0</p>
      </div>
    </aside>
  )
}
