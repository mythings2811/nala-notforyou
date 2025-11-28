"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { QrCode, Copy, Check, Smartphone, Key, Download, AlertCircle } from "lucide-react"

export default function TwoFASetupPage() {
  const [selectedMethod, setSelectedMethod] = useState<"totp" | "webauthn" | null>(null)
  const [totpSecret, setTotpSecret] = useState("JBSWY3DPEBLW64TMMQ======")
  const [totpCode, setTotpCode] = useState("")
  const [backupCodes, setBackupCodes] = useState([
    "ABCD-1234-5678",
    "EFGH-9012-3456",
    "IJKL-7890-1234",
    "MNOP-5678-9012",
    "QRST-3456-7890",
  ])
  const [copied, setCopied] = useState(false)
  const [verified, setVerified] = useState(false)

  const handleCopySecret = () => {
    navigator.clipboard.writeText(totpSecret)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleVerifyTOTP = () => {
    if (totpCode.length === 6) {
      setVerified(true)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Two-Factor Authentication Setup</h1>
        <p className="text-muted-foreground mt-1">Secure your admin account with 2FA</p>
      </div>

      {/* Method Selection */}
      {!selectedMethod ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* TOTP Card */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedMethod("totp")}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Smartphone className="w-10 h-10 text-purple-500" />
                <Badge>Recommended</Badge>
              </div>
              <h3 className="text-xl font-semibold mb-2">Authenticator App</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Use an app like Google Authenticator, Microsoft Authenticator, or Authy to generate codes
              </p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Works offline
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  No phone required
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Backup codes provided
                </li>
              </ul>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">Setup TOTP</Button>
            </CardContent>
          </Card>

          {/* WebAuthn Card */}
          <Card
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedMethod("webauthn")}
          >
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <Key className="w-10 h-10 text-blue-500" />
                <Badge variant="secondary">Advanced</Badge>
              </div>
              <h3 className="text-xl font-semibold mb-2">Security Key / Biometric</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Use a physical security key (YubiKey, etc) or biometric authentication
              </p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Most secure
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Phishing resistant
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  No codes needed
                </li>
              </ul>
              <Button className="w-full bg-transparent" variant="outline">
                Setup WebAuthn
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <>
          {/* TOTP Setup */}
          {selectedMethod === "totp" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Step 1: Scan QR Code</CardTitle>
                  <CardDescription>Use your authenticator app to scan this QR code</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white p-6 rounded-lg flex items-center justify-center">
                    <div className="w-48 h-48 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg flex items-center justify-center">
                      <QrCode className="w-20 h-20 text-slate-400" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground text-center">Can't scan? Enter this code manually:</p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 p-3 bg-muted rounded font-mono text-sm">{totpSecret}</code>
                    <Button size="sm" variant="outline" onClick={handleCopySecret}>
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Step 2: Verify Code</CardTitle>
                  <CardDescription>Enter the 6-digit code from your authenticator app</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="000000"
                    maxLength={6}
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                    className="text-center text-2xl tracking-widest font-mono"
                  />
                  <Button onClick={handleVerifyTOTP} disabled={totpCode.length !== 6} className="w-full">
                    Verify Code
                  </Button>
                </CardContent>
              </Card>

              {verified && (
                <Card className="border-green-500/50 bg-green-500/5">
                  <CardHeader>
                    <CardTitle className="text-green-600">Step 3: Save Backup Codes</CardTitle>
                    <CardDescription>
                      Keep these codes in a safe place. Use them to access your account if you lose your authenticator.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {backupCodes.map((code, idx) => (
                        <code key={idx} className="p-2 bg-muted rounded font-mono text-sm text-center">
                          {code}
                        </code>
                      ))}
                    </div>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download Backup Codes
                    </Button>
                    <Button className="w-full bg-green-600 hover:bg-green-700">Complete Setup</Button>
                  </CardContent>
                </Card>
              )}

              <Button variant="ghost" onClick={() => setSelectedMethod(null)} className="text-muted-foreground">
                Back to method selection
              </Button>
            </div>
          )}

          {/* WebAuthn Setup */}
          {selectedMethod === "webauthn" && (
            <Card>
              <CardHeader>
                <CardTitle>Register Security Key</CardTitle>
                <CardDescription>
                  Follow the prompts to register your security key or biometric authentication
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-8 rounded-lg text-center">
                  <Key className="w-16 h-16 mx-auto mb-4 text-blue-500 opacity-50" />
                  <p className="text-muted-foreground mb-4">Ready to register your security key</p>
                  <Button className="bg-blue-600 hover:bg-blue-700">Start Registration</Button>
                </div>
                <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm">
                    You'll need to have your security key (YubiKey, Titan, etc.) or a device with biometric support
                    ready.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
