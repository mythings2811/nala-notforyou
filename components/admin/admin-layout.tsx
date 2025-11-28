"use client"

import type React from "react"

import { useState, useMemo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Settings,
  Users,
  Package,
  FileCheck,
  BarChart3,
  Lock,
  LogOut,
  Menu,
  X,
  Gift,
  Zap,
} from "lucide-react"
import { UserRole, Permission, hasPermission } from "@/lib/rbac"

interface AdminLayoutProps {
  children: React.ReactNode
  userRole?: UserRole
}

const allMenuItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard, permission: undefined },
  { href: "/admin/tools", label: "Tools", icon: Package, permission: Permission.MANAGE_TOOLS },
  { href: "/admin/submissions", label: "Submissions", icon: FileCheck, permission: Permission.MANAGE_SUBMISSIONS },
  { href: "/admin/users", label: "Users", icon: Users, permission: Permission.MANAGE_USERS },
  { href: "/admin/badges", label: "Badges", icon: Gift, permission: Permission.MANAGE_BADGES },
  { href: "/admin/rewards", label: "Rewards", icon: Zap, permission: Permission.MANAGE_REWARDS },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3, permission: Permission.MANAGE_ANALYTICS },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: Lock, permission: Permission.VIEW_AUDIT_LOGS },
  { href: "/admin/settings/api-keys", label: "API Keys", icon: Settings, permission: Permission.MANAGE_API_KEYS },
  { href: "/admin/settings/global", label: "Settings", icon: Settings, permission: Permission.MANAGE_SETTINGS },
]

export function AdminLayout({ children, userRole = UserRole.SUPER_ADMIN }: AdminLayoutProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const visibleMenuItems = useMemo(
    () => allMenuItems.filter((item) => !item.permission || hasPermission(userRole, item.permission)),
    [userRole],
  )

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    window.location.href = "/admin/login"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Warning Banner */}
      <div className="bg-red-950/50 border-b border-red-500/30 px-4 py-3">
        <p className="text-red-300 text-sm text-center">🔒 Secure Admin Panel - Keep credentials confidential</p>
      </div>

      <div className="flex h-[calc(100vh-56px)]">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "w-64" : "w-0"
          } bg-slate-800 border-r border-slate-700 overflow-hidden transition-all duration-300 flex flex-col`}
        >
          {/* Logo */}
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">ToolHub</h2>
                <p className="text-xs text-slate-400">{userRole}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {visibleMenuItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  pathname === href
                    ? "bg-purple-600/30 text-purple-300 border border-purple-500/50"
                    : "text-slate-300 hover:bg-slate-700/50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-slate-700">
            <Button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          <div className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-300 hover:text-white p-2">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-300">Admin User</p>
                <p className="text-xs text-slate-400">admin@example.com</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
