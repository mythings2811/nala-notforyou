import { type NextRequest, NextResponse } from "next/server"

// In production, use Supabase to store encrypted keys
const apiKeyStore = new Map<string, any>()

export async function POST(request: NextRequest) {
  try {
    const auth = request.headers.get("authorization")
    if (!auth || !auth.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { name, service, fullKey } = await request.json()

    if (!name || !service || !fullKey) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const keyValidation = validateApiKey(service, fullKey)
    if (!keyValidation.valid) {
      return NextResponse.json({ error: keyValidation.error }, { status: 400 })
    }

    const connectionTest = await testServiceConnection(service, fullKey)
    if (!connectionTest.success) {
      return NextResponse.json({ error: `Connection test failed: ${connectionTest.error}` }, { status: 400 })
    }

    const id = `key_${Date.now()}`
    apiKeyStore.set(id, {
      id,
      name,
      service,
      encryptedKey: fullKey, // In production, encrypt with AES-256
      createdAt: new Date(),
      isConnected: true,
      testResult: connectionTest,
    })

    console.log(`[v0] Admin added API key for service: ${service}`)

    return NextResponse.json({
      id,
      name,
      service,
      keyPrefix: `${service.substring(0, 3).toUpperCase()}<${fullKey.substring(0, 8)}...>`,
      isConnected: true,
      createdAt: new Date().toISOString().split("T")[0],
    })
  } catch (error) {
    console.error("[v0] Error adding API key:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function validateApiKey(service: string, key: string): { valid: boolean; error?: string } {
  switch (service) {
    case "shrinkme":
      if (!key.startsWith("Bearer<") || !key.endsWith(">")) {
        return { valid: false, error: "ShrinkMe key must be in format: Bearer<api_key>" }
      }
      if (key.length < 20) {
        return { valid: false, error: "ShrinkMe key appears too short" }
      }
      return { valid: true }

    case "github":
      if (!key.startsWith("ghp_") && !key.startsWith("github_pat_")) {
        return { valid: false, error: "GitHub token must start with ghp_ or github_pat_" }
      }
      return { valid: true }

    case "stripe":
      if (!key.startsWith("sk_test_") && !key.startsWith("sk_live_")) {
        return { valid: false, error: "Stripe key must start with sk_test_ or sk_live_" }
      }
      return { valid: true }

    case "sendgrid":
      if (!key.startsWith("SG.")) {
        return { valid: false, error: "SendGrid key must start with SG." }
      }
      return { valid: true }

    default:
      return { valid: true }
  }
}

async function testServiceConnection(service: string, key: string): Promise<{ success: boolean; error?: string }> {
  try {
    switch (service) {
      case "shrinkme":
        // Test ShrinkMe connection
        const shrinkmeResponse = await fetch("https://api.shrinkme.io/status", {
          headers: { Authorization: key },
        })
        if (!shrinkmeResponse.ok) {
          return { success: false, error: "ShrinkMe API key validation failed" }
        }
        return { success: true }

      case "github":
        // Test GitHub connection
        const githubResponse = await fetch("https://api.github.com/user", {
          headers: { Authorization: `Bearer ${key}` },
        })
        if (!githubResponse.ok) {
          return { success: false, error: "GitHub token validation failed" }
        }
        return { success: true }

      case "stripe":
        // Test Stripe connection
        const stripeResponse = await fetch("https://api.stripe.com/v1/balance", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${key}`,
          },
        })
        if (!stripeResponse.ok) {
          return { success: false, error: "Stripe API key validation failed" }
        }
        return { success: true }

      default:
        // For other services, assume success
        return { success: true }
    }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Connection test failed" }
  }
}
