"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, CheckCircle, AlertCircle, Info } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function Settings() {
  const [datasetUploaded, setDatasetUploaded] = useState(false)
  const [modelLoaded, setModelLoaded] = useState(true)
  const [message, setMessage] = useState("")

  const handleDatasetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setDatasetUploaded(true)
      setMessage("Dataset uploaded successfully")
      setTimeout(() => setMessage(""), 3000)
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage dataset and model configuration</p>
      </div>

      {/* Dataset Management */}
      <Card>
        <CardHeader>
          <CardTitle>Dataset Management</CardTitle>
          <CardDescription>Upload and manage your customer dataset</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition">
            <input type="file" accept=".csv" onChange={handleDatasetUpload} className="hidden" id="dataset-input" />
            <label htmlFor="dataset-input" className="cursor-pointer">
              <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
              <p className="font-medium">Click to upload customer dataset</p>
              <p className="text-sm text-muted-foreground">CSV format, max 100MB</p>
            </label>
          </div>

          {datasetUploaded && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Current dataset: customers.csv (1,000 records)
              </AlertDescription>
            </Alert>
          )}

          {message && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">{message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Model Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Model File Management</CardTitle>
          <CardDescription>Upload your trained model files</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {modelLoaded && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Model Status: Loaded (trained_model.pkl, XGBoost)
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-3 pt-4 border-t border-border">
            <div>
              <p className="font-medium text-sm mb-2">Required Files</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• trained_model.pkl or .h5 - Your trained ML model</li>
                <li>• selected_features.pkl - Feature names used in training</li>
                <li>• chaos_config.pkl - Optional chaos feature configuration</li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <label className="text-sm font-medium block mb-2">Upload Model</label>
            <input type="file" accept=".pkl,.h5" className="w-full border border-input rounded p-2" />
            <Button className="mt-3 w-full">Upload Model File</Button>
          </div>
        </CardContent>
      </Card>

      {/* Deployment Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment Instructions</CardTitle>
          <CardDescription>How to deploy this dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Alert className="bg-blue-50 border-blue-200">
              <Info className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                This dashboard is built with Next.js and can be deployed on Vercel or any Node.js hosting platform.
              </AlertDescription>
            </Alert>

            <div className="space-y-3 pt-4 border-t border-border">
              <div>
                <p className="font-medium text-sm mb-2">Local Development</p>
                <div className="bg-muted p-3 rounded font-mono text-sm space-y-1">
                  <p>npm install</p>
                  <p>npm run dev</p>
                  <p>Open http://localhost:3000</p>
                </div>
              </div>

              <div>
                <p className="font-medium text-sm mb-2">Deploy on Vercel</p>
                <div className="bg-muted p-3 rounded font-mono text-sm space-y-1">
                  <p>vercel</p>
                  <p>Follow the CLI prompts</p>
                </div>
              </div>

              <div>
                <p className="font-medium text-sm mb-2">Public URL via Ngrok</p>
                <div className="bg-muted p-3 rounded font-mono text-sm space-y-1">
                  <p>npm run dev</p>
                  <p>ngrok http 3000</p>
                  <p>Share the public HTTPS URL</p>
                </div>
              </div>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                For production, set up proper authentication and environment variables
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>

      {/* System Info */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Framework</p>
              <p className="font-medium">Next.js 14</p>
            </div>
            <div>
              <p className="text-muted-foreground">Database</p>
              <p className="font-medium">In-Memory (Mock)</p>
            </div>
            <div>
              <p className="text-muted-foreground">Version</p>
              <p className="font-medium">1.0.0</p>
            </div>
            <div>
              <p className="text-muted-foreground">Last Updated</p>
              <p className="font-medium">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
