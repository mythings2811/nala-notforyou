"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Lock, Unlock, Gift } from "lucide-react"

interface User {
  id: string
  email: string
  name: string
  credits: number
  status: "active" | "suspended" | "banned"
  joinedAt: string
  lastActive: string
  totalSpent: number
  toolsUsed: number
  badges: number
  referralCount: number
}

export default function AdminUsersPage() {
  const [users] = useState<User[]>([
    {
      id: "user_1",
      email: "alex@example.com",
      name: "Alex Johnson",
      credits: 245,
      status: "active",
      joinedAt: "2024-01-01",
      lastActive: "2 hours ago",
      totalSpent: 1250,
      toolsUsed: 34,
      badges: 5,
      referralCount: 2,
    },
    {
      id: "user_2",
      email: "john@example.com",
      name: "John Dev",
      credits: 8450,
      status: "active",
      joinedAt: "2023-12-15",
      lastActive: "5 minutes ago",
      totalSpent: 5200,
      toolsUsed: 145,
      badges: 12,
      referralCount: 8,
    },
    {
      id: "user_3",
      email: "suspicious@example.com",
      name: "Suspicious User",
      credits: 0,
      status: "suspended",
      joinedAt: "2024-01-10",
      lastActive: "3 days ago",
      totalSpent: 0,
      toolsUsed: 2,
      badges: 0,
      referralCount: 0,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<User["status"] | "all">("all")
  const [showGrantModal, setShowGrantModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [creditAmount, setCreditAmount] = useState("")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const stats = [
    { label: "Total Users", value: "12,485", change: "+2.5%" },
    { label: "Active Today", value: "3,240", change: "+8.3%" },
    { label: "Suspended", value: "45", change: "-1.2%" },
    { label: "Avg Credits/User", value: "482", change: "+5.6%" },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage users, credits, and account status</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
              <p className="text-xs text-green-500 mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search & Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by email or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={selectedStatus} onValueChange={(v) => setSelectedStatus(v as any)}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="suspended">Suspended</TabsTrigger>
                <TabsTrigger value="banned">Banned</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">User</th>
                  <th className="px-6 py-4 text-left font-semibold">Credits</th>
                  <th className="px-6 py-4 text-left font-semibold">Status</th>
                  <th className="px-6 py-4 text-center font-semibold">Activity</th>
                  <th className="px-6 py-4 text-center font-semibold">Tools Used</th>
                  <th className="px-6 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-muted/50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{user.credits}</td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          user.status === "active"
                            ? "default"
                            : user.status === "suspended"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center text-xs text-muted-foreground">{user.lastActive}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm font-medium">{user.toolsUsed}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedUser(user)
                            setShowGrantModal(true)
                          }}
                        >
                          <Gift className="w-4 h-4 mr-1" />
                          Credits
                        </Button>
                        <Button size="sm" variant={user.status === "active" ? "destructive" : "default"}>
                          {user.status === "active" ? (
                            <>
                              <Lock className="w-4 h-4 mr-1" />
                              Suspend
                            </>
                          ) : (
                            <>
                              <Unlock className="w-4 h-4 mr-1" />
                              Unblock
                            </>
                          )}
                        </Button>
                      </div>
                    </td>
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
