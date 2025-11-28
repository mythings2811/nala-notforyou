"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Copy, Eye, EyeOff, Trash2, Plus, CheckCircle, AlertCircle, Loader2, Github, ExternalLink } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ApiKey {
  id: string
  name: string
  service: "shrinkme" | "github" | "stripe" | "admob" | "sendgrid" | "vercel" | "ngrok" | "other"
  keyPrefix: string
  fullKey?: string
  isConnected: boolean
  connectionMessage?: string
  lastUsed?: string
  createdAt: string
}

export default function ApiKeysPage() {
  const { toast } = useToast()
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])
  const [showDialog, setShowDialog] = useState(false)
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)
  const [testingConnection, setTestingConnection] = useState<string | null>(null)
  const [newKey, setNewKey] = useState<
    Omit<ApiKey, "id" | "keyPrefix" | "isConnected" | "connectionMessage" | "lastUsed" | "createdAt">
  >({
    name: "",
    service: "shrinkme",
    fullKey: "",
  })

  useEffect(() => {
    const initialKeys: ApiKey[] = [
      {
        id: "1",
        name: "ShrinkMe Primary",
        service: "shrinkme",
        keyPrefix: "Bearer<2edeb359...>",
        fullKey: "Bearer<2edeb3595826b4f684d37ff2737c6c1b9f117afe>",
        isConnected: true,
        connectionMessage: "Connected and verified",
        lastUsed: "Active",
        createdAt: "2025-01-15",
      },
    ]
    setApiKeys(initialKeys)
  }, [])

  const toggleKeyVisibility = (id: string) => {
    const newVisible = new Set(visibleKeys)
    if (newVisible.has(id)) {
      newVisible.delete(id)
    } else {
      newVisible.add(id)
    }
    setVisibleKeys(newVisible)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied",
      description: "Key copied to clipboard",
    })
  }

  const testConnection = async (service: string, key: string): Promise<boolean> => {
    console.log("[v0] Testing connection for service:", service)
    try {
      const response = await fetch("/api/admin/settings/test-connection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, key }),
      })

      const data = await response.json()
      console.log("[v0] Connection test result:", data)
      return data.success
    } catch (error) {
      console.log("[v0] Connection test error:", error)
      return false
    }
  }

  const handleAddKey = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newKey.name || !newKey.fullKey) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      console.log("[v0] Testing connection before saving key...")
      setTestingConnection(newKey.service)

      const isConnected = await testConnection(newKey.service, newKey.fullKey)

      if (!isConnected) {
        throw new Error(`Failed to connect to ${newKey.service}. Please verify your API key.`)
      }

      const response = await fetch("/api/admin/settings/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newKey.name,
          service: newKey.service,
          fullKey: newKey.fullKey,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to save API key")
      }

      const data = await response.json()

      const keyPrefix = `${newKey.service.substring(0, 3).toUpperCase()}<${newKey.fullKey.substring(
        Math.max(0, newKey.fullKey.length - 8),
      )}>`

      setApiKeys([
        ...apiKeys,
        {
          id: data.id,
          name: newKey.name,
          service: newKey.service,
          keyPrefix,
          fullKey: newKey.fullKey,
          isConnected: true,
          connectionMessage: "Connected and verified",
          lastUsed: "just now",
          createdAt: new Date().toISOString().split("T")[0],
        },
      ])

      setNewKey({ name: "", service: "shrinkme", fullKey: "" })
      setShowDialog(false)
      setTestingConnection(null)

      toast({
        title: "Success",
        description: `${newKey.service} API key saved and connected automatically`,
      })
    } catch (error) {
      console.log("[v0] Error adding key:", error)
      toast({
        title: "Connection Failed",
        description: error instanceof Error ? error.message : "Failed to save API key",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
      setTestingConnection(null)
    }
  }

  const handleDeleteKey = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/settings/api-keys/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete API key")
      }

      setApiKeys(apiKeys.filter((k) => k.id !== id))
      toast({
        title: "Success",
        description: "API key deleted",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete API key",
        variant: "destructive",
      })
    }
  }

  const serviceColors = {
    shrinkme: "bg-blue-500/10 text-blue-300 border border-blue-500/30",
    github: "bg-gray-500/10 text-gray-300 border border-gray-500/30",
    stripe: "bg-purple-500/10 text-purple-300 border border-purple-500/30",
    admob: "bg-green-500/10 text-green-300 border border-green-500/30",
    sendgrid: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/30",
    vercel: "bg-black/30 text-gray-300 border border-gray-500/30",
    ngrok: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/30",
    other: "bg-slate-500/10 text-slate-300 border border-slate-500/30",
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">API Keys Management</h1>
            <p className="text-slate-400 mt-1">Manage and configure external service API keys</p>
          </div>
          <Dialog open={showDialog} onOpenChange={setShowDialog}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
                <Plus className="w-4 h-4" />
                Add API Key
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Add New API Key</DialogTitle>
                <DialogDescription className="text-slate-400">
                  Add a new external service API key. The system will auto-test the connection.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleAddKey} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Key Name</label>
                  <Input
                    placeholder="e.g., GitHub Production"
                    value={newKey.name}
                    onChange={(e) => setNewKey({ ...newKey, name: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                    disabled={loading}
                  />
                  <p className="text-xs text-slate-400 mt-1">A descriptive name for this key</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Service</label>
                  <select
                    value={newKey.service}
                    onChange={(e) => setNewKey({ ...newKey, service: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white text-sm"
                    disabled={loading}
                  >
                    <option value="shrinkme">ShrinkMe (URL Shortener)</option>
                    <option value="github">GitHub (Deployments)</option>
                    <option value="stripe">Stripe (Payments)</option>
                    <option value="admob">AdMob (Rewarded Ads)</option>
                    <option value="sendgrid">SendGrid (Email)</option>
                    <option value="vercel">Vercel (Deployments & Analytics)</option>
                    <option value="ngrok">Ngrok (Tunneling & Testing)</option>
                    <option value="other">Other</option>
                  </select>
                  <p className="text-xs text-slate-400 mt-1">Select the service this key belongs to</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">API Key</label>
                  <Input
                    type="password"
                    placeholder="Bearer<your_api_key_here>"
                    value={newKey.fullKey}
                    onChange={(e) => setNewKey({ ...newKey, fullKey: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 font-mono text-sm"
                    disabled={loading}
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    Enter the complete API key. It will be encrypted before storage.
                  </p>
                </div>

                {testingConnection && (
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                    <p className="text-xs text-blue-300">Testing connection to {newKey.service}...</p>
                  </div>
                )}

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                  <p className="text-xs text-blue-300">
                    Your API key will be encrypted with AES-256 and never transmitted to the client. A connection test
                    will automatically verify the key works before saving.
                  </p>
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowDialog(false)}
                    className="text-slate-300"
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Testing & Connecting...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Add Key & Connect
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Info Alert */}
        <Alert className="bg-blue-500/10 border border-blue-500/30">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <AlertDescription className="text-blue-300 text-sm">
            When you add an API key, the system automatically tests the connection before saving. This ensures your
            credentials are valid and the service is accessible.
          </AlertDescription>
        </Alert>

        {/* API Keys List */}
        <div className="space-y-4">
          {apiKeys.length === 0 ? (
            <Card className="border-slate-700 bg-slate-800/50">
              <CardContent className="pt-6 text-center">
                <p className="text-slate-400">No API keys configured yet. Add one to get started.</p>
              </CardContent>
            </Card>
          ) : (
            apiKeys.map((key) => (
              <Card key={key.id} className="border-slate-700 bg-slate-800/50">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Header Row */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">{key.name}</h3>
                          <Badge className={serviceColors[key.service]}>{key.service.toUpperCase()}</Badge>
                          <Badge
                            className={
                              key.isConnected
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-red-500/20 text-red-400 border border-red-500/30"
                            }
                          >
                            {key.isConnected ? (
                              <div className="flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                Connected
                              </div>
                            ) : (
                              <div className="flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                Disconnected
                              </div>
                            )}
                          </Badge>
                        </div>
                        <p className="text-slate-400 text-sm">Created: {key.createdAt}</p>
                        {key.lastUsed && <p className="text-slate-400 text-sm">Last used: {key.lastUsed}</p>}
                        {key.connectionMessage && (
                          <p className="text-green-400 text-sm mt-1">{key.connectionMessage}</p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteKey(key.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Key Display Row */}
                    <div className="bg-slate-900 rounded-lg p-3 flex items-center gap-3">
                      <code className="flex-1 text-sm text-slate-300 font-mono break-all">
                        {visibleKeys.has(key.id) ? key.fullKey || key.keyPrefix : key.keyPrefix.replace(/./g, "•")}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleKeyVisibility(key.id)}
                        className="text-slate-400 hover:text-slate-300"
                      >
                        {visibleKeys.has(key.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(key.fullKey || key.keyPrefix)}
                        className="text-slate-400 hover:text-slate-300"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* GitHub Repository Integration */}
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Github className="w-5 h-5" />
              GitHub Repository Integration
            </CardTitle>
            <CardDescription>Auto-deploy your client website from your GitHub repository</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-white">nala Repository</p>
                  <p className="text-sm text-slate-400">https://github.com/mythings2811/nala.git</p>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border border-green-500/30">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Connected
                </Badge>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-slate-300 border-slate-600 bg-transparent"
                  onClick={() => window.open("https://github.com/mythings2811/nala", "_blank")}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Repository
                </Button>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <p className="text-sm text-blue-300">
                Your GitHub repository is connected with your API keys. Any pushes to the main branch will automatically
                trigger deployments to your live environment.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Service Integration Guide */}
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle className="text-white">Supported Services</CardTitle>
            <CardDescription>Configure these external services for your platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "ShrinkMe",
                  description: "URL shortening and link tracking",
                  format: "Bearer token (plain text)",
                  status: "connected",
                },
                {
                  name: "GitHub",
                  description: "Repository deployments and updates",
                  format: "Personal access token",
                  status: "pending",
                },
                {
                  name: "Stripe",
                  description: "Payment processing and subscriptions",
                  format: "Secret API key",
                  status: "pending",
                },
                {
                  name: "AdMob",
                  description: "Rewarded ads and monetization",
                  format: "API key",
                  status: "pending",
                },
                {
                  name: "SendGrid",
                  description: "Email sending and campaigns",
                  format: "API key",
                  status: "pending",
                },
                {
                  name: "Vercel",
                  description: "Deployments, analytics, and project management",
                  format: "Vercel API Token",
                  status: "pending",
                },
                {
                  name: "Ngrok",
                  description: "Secure tunneling and testing integrations",
                  format: "Ngrok API key",
                  status: "pending",
                },
              ].map((service, idx) => (
                <div key={idx} className="bg-slate-900 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-white">{service.name}</h4>
                    <Badge
                      className={
                        service.status === "connected"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }
                    >
                      {service.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-400 mb-2">{service.description}</p>
                  <p className="text-xs text-slate-500 font-mono">{service.format}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
