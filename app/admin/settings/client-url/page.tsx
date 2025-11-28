"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertCircle, Loader } from "lucide-react"

export default function ClientUrlSettings() {
  const [clientUrl, setClientUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const [connectedUrl, setConnectedUrl] = useState("https://tools.example.com")

  const handleValidateAndConnect = async () => {
    if (!clientUrl.trim()) {
      setStatus("error")
      setMessage("Please enter a valid URL")
      return
    }

    setLoading(true)
    setStatus("idle")

    try {
      const response = await fetch("/api/admin/settings/client-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientUrl }),
      })

      const data = await response.json()

      if (!response.ok) {
        setStatus("error")
        setMessage(data.error || "Failed to connect client site")
        return
      }

      setStatus("success")
      setMessage("Client site connected successfully!")
      setConnectedUrl(clientUrl)
      setClientUrl("")

      // Store in local storage
      localStorage.setItem("client_url", clientUrl)
    } catch (err) {
      setStatus("error")
      setMessage("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Client Site Configuration</h1>
          <p className="text-slate-400 mt-1">Connect your client website to this admin panel</p>
        </div>

        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle className="text-white">Configure Client Website URL</CardTitle>
            <CardDescription>
              Enter your client website URL to establish a connection. The client site will use the same API and
              database.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Current Connection Status */}
            <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-slate-300">Currently Connected:</span>
              </div>
              <p className="text-white font-mono text-lg ml-8">{connectedUrl}</p>
            </div>

            {/* Input Section */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="clientUrl" className="text-slate-200 block mb-2">
                  Client Website URL
                </Label>
                <Input
                  id="clientUrl"
                  type="url"
                  placeholder="https://tools.yourdomain.com"
                  value={clientUrl}
                  onChange={(e) => setClientUrl(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleValidateAndConnect()
                  }}
                />
                <p className="text-xs text-slate-400 mt-2">Must be a valid URL with protocol (http:// or https://)</p>
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <Alert className="border-green-500/50 bg-green-500/10">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <AlertDescription className="text-green-400 ml-2">{message}</AlertDescription>
                </Alert>
              )}

              {status === "error" && (
                <Alert className="border-red-500/50 bg-red-500/10">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <AlertDescription className="text-red-400 ml-2">{message}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleValidateAndConnect}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                {loading ? (
                  <>
                    <Loader className="w-4 h-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  "Validate & Connect Client Site"
                )}
              </Button>
            </div>

            {/* Info Box */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <h4 className="text-blue-300 font-semibold mb-2">How it works:</h4>
              <ul className="text-blue-300/80 text-sm space-y-1">
                <li>✓ Enter your client website URL</li>
                <li>✓ System validates the domain</li>
                <li>✓ Client site automatically connects to shared API</li>
                <li>✓ All tools, users, and credits managed from this admin panel</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* API Configuration */}
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <CardTitle className="text-white">API Configuration</CardTitle>
            <CardDescription>Set up your third-party API keys</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="shrinkme" className="text-slate-200 block mb-2">
                ShrinkMe API Key
              </Label>
              <Input
                id="shrinkme"
                type="password"
                placeholder="Enter your ShrinkMe Bearer token"
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
              />
              <p className="text-xs text-slate-400 mt-2">Format: Plain text Bearer token from ShrinkMe dashboard</p>
            </div>

            <div>
              <Label htmlFor="adsense" className="text-slate-200 block mb-2">
                Google AdSense ID
              </Label>
              <Input
                id="adsense"
                type="text"
                placeholder="ca-pub-xxxxxxxxxxxxxxxx"
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
              />
            </div>

            <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white">Save API Keys</Button>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
