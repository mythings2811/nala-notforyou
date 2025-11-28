// Authentication service with WebAuthn and TOTP support

import { generateSecret, verifyToken } from "speakeasy"
import QRCode from "qrcode"

export interface WebAuthnChallenge {
  challenge: string
  timeout: number
  rpId: string
  rpName: string
  userId: string
  userName: string
  userDisplayName: string
}

export interface WebAuthnCredential {
  id: string
  publicKey: string
  counter: number
  deviceName: string
  created: Date
  lastUsed: Date
}

export class AuthService {
  // TOTP Setup
  static generateTOTPSecret(email: string) {
    const secret = generateSecret({
      name: `NalaTools (${email})`,
      issuer: "NalaTools",
      length: 32,
    })
    return secret
  }

  static async generateQRCode(secret: string): Promise<string> {
    return await QRCode.toDataURL(secret.otpauth_url!)
  }

  static verifyTOTP(token: string, secret: string): boolean {
    return verifyToken({
      secret,
      encoding: "base32",
      token,
      window: 2, // Allow 2 time windows (30 seconds each way)
    })
  }

  static generateBackupCodes(count = 10): string[] {
    const codes: string[] = []
    for (let i = 0; i < count; i++) {
      const code = Math.random().toString(36).substring(2, 10).toUpperCase()
      codes.push(code)
    }
    return codes
  }

  // WebAuthn Setup
  static generateWebAuthnChallenge(userId: string, userName: string, userDisplayName: string): WebAuthnChallenge {
    const challenge = Buffer.from(Math.random().toString()).toString("base64")
    return {
      challenge,
      timeout: 60000,
      rpId: process.env.NEXT_PUBLIC_APP_URL || "localhost",
      rpName: "NalaTools Admin",
      userId,
      userName,
      userDisplayName,
    }
  }

  // Verify user has 2FA enabled
  static async checkUser2FAStatus(userId: string): Promise<boolean> {
    // Check if user has any 2FA method enabled
    // Implementation depends on database connection
    return false
  }
}
