"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Save, RefreshCw } from "lucide-react"

export default function GlobalSettingsPage() {
  const [settings, setSettings] = useState({
    platformName: "ToolHub",
    platformUrl: "https://toolhub.example.com",
    supportEmail: "support@example.com",
    defaultCreditPrice: "0.10",
    maxTrialUsesPerTool: "1",
    trialCreditCost: "5",
    maintenanceMode: false,
    enableNewSignups: true,
    enableAds: true,
  })

  const handleSave = () => {
    alert("Settings saved successfully!")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Global Settings</h1>
        <p className="text-muted-foreground mt-1">Configure platform-wide settings</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="credits">Credits System</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Configuration</CardTitle>
              <CardDescription>Basic platform settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Platform Name</label>
                <Input
                  value={settings.platformName}
                  onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Platform URL</label>
                <Input
                  value={settings.platformUrl}
                  onChange={(e) => setSettings({ ...settings, platformUrl: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Support Email</label>
                <Input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="credits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Credits System</CardTitle>
              <CardDescription>Configure credit pricing and consumption</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Price per Credit ($)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={settings.defaultCreditPrice}
                  onChange={(e) => setSettings({ ...settings, defaultCreditPrice: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Max Trial Uses Per Tool</label>
                <Input
                  type="number"
                  value={settings.maxTrialUsesPerTool}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maxTrialUsesPerTool: e.target.value,
                    })
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Trial Credit Cost</label>
                <Input
                  type="number"
                  value={settings.trialCreditCost}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      trialCreditCost: e.target.value,
                    })
                  }
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Feature Flags</CardTitle>
              <CardDescription>Enable or disable platform features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded">
                <label className="font-medium">Maintenance Mode</label>
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maintenanceMode: e.target.checked,
                    })
                  }
                  className="w-5 h-5"
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded">
                <label className="font-medium">Enable New Signups</label>
                <input
                  type="checkbox"
                  checked={settings.enableNewSignups}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      enableNewSignups: e.target.checked,
                    })
                  }
                  className="w-5 h-5"
                />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded">
                <label className="font-medium">Enable Ads</label>
                <input
                  type="checkbox"
                  checked={settings.enableAds}
                  onChange={(e) => setSettings({ ...settings, enableAds: e.target.checked })}
                  className="w-5 h-5"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Branding</CardTitle>
              <CardDescription>Customize platform appearance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Logo, colors, and theme customization coming soon</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex gap-3">
        <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700">
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
        <Button variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  )
}
