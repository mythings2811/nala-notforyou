"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SettingsPage() {
  const [email, setEmail] = useState("alex@example.com")
  const [displayName, setDisplayName] = useState("Alex Johnson")
  const [twoFAEnabled, setTwoFAEnabled] = useState(false)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [adNotifications, setAdNotifications] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl">
            ToolHub
          </Link>
          <Button asChild variant="outline">
            <Link href="/profile">Back to Profile</Link>
          </Button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Settings</h1>

        {/* Account Settings */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Account</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button variant="outline">Verify</Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Change Password
              </Button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-4">Connected Accounts</label>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div>
                    <p className="font-medium">Google</p>
                    <p className="text-xs text-muted-foreground">Connected</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    Disconnect
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div>
                    <p className="font-medium">Apple</p>
                    <p className="text-xs text-muted-foreground">Not connected</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    Connect
                  </Button>
                </div>
              </div>
            </div>

            <Button className="w-full bg-accent hover:bg-accent/90">Save Changes</Button>
          </div>
        </div>

        {/* Security */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Security</h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">{twoFAEnabled ? "Enabled" : "Disabled"}</p>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={twoFAEnabled}
                  onChange={(e) => setTwoFAEnabled(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">Enable</span>
              </label>
            </div>

            <div>
              <p className="font-medium mb-4">Active Sessions</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div>
                    <p className="text-sm">Chrome on macOS</p>
                    <p className="text-xs text-muted-foreground">Last used 1 hour ago</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-destructive">
                    Sign Out
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div>
                    <p className="text-sm">Safari on iPhone</p>
                    <p className="text-xs text-muted-foreground">Last used 2 days ago</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-destructive">
                    Sign Out
                  </Button>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-3 bg-transparent">
                Sign Out All Sessions
              </Button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Notifications</h2>

          <div className="space-y-4">
            <label className="flex items-center gap-3 p-4 bg-background rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-4 h-4"
              />
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-xs text-muted-foreground">Receive updates about rewards and new features</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-4 bg-background rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={adNotifications}
                onChange={(e) => setAdNotifications(e.target.checked)}
                className="w-4 h-4"
              />
              <div>
                <p className="font-medium">Ad Notifications</p>
                <p className="text-xs text-muted-foreground">Get notified when new high-paying ads are available</p>
              </div>
            </label>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Privacy & Data</h2>

          <div className="space-y-4">
            <div>
              <p className="font-medium mb-2">Profile Visibility</p>
              <select className="w-full px-4 py-2 bg-background border border-border rounded-lg text-sm">
                <option>Public - Show on leaderboards</option>
                <option>Private - Hidden from others</option>
              </select>
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Download Your Data (GDPR)
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Request Data Deletion
              </Button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-destructive">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mb-4">These actions cannot be undone.</p>
          <Button variant="destructive" className="w-full">
            Delete Account Permanently
          </Button>
        </div>
      </div>
    </div>
  )
}
