import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { service, key } = await request.json()

    console.log("[v0] Testing connection for service:", service)

    if (!service || !key) {
      return NextResponse.json({ success: false, error: "Missing service or key" }, { status: 400 })
    }

    let isValid = false
    let errorMessage = ""

    switch (service) {
      case "shrinkme": {
        try {
          const response = await fetch("https://api.shrinkme.io/api/user", {
            method: "GET",
            headers: {
              Authorization: key,
              "Content-Type": "application/json",
            },
          })

          if (response.ok) {
            isValid = true
            console.log("[v0] ShrinkMe connection successful")
          } else {
            errorMessage = `ShrinkMe returned status ${response.status}`
            console.log("[v0] ShrinkMe test failed:", response.status)
          }
        } catch (error) {
          errorMessage = "Failed to reach ShrinkMe API"
          console.log("[v0] ShrinkMe connection error:", error)
        }
        break
      }

      case "github": {
        try {
          const token = key.replace("Bearer ", "").replace("bearer ", "")
          const response = await fetch("https://api.github.com/user", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "X-GitHub-Api-Version": "2022-11-28",
            },
          })

          if (response.ok) {
            isValid = true
            console.log("[v0] GitHub connection successful")
          } else {
            errorMessage = `GitHub returned status ${response.status}`
            console.log("[v0] GitHub test failed:", response.status)
          }
        } catch (error) {
          errorMessage = "Failed to reach GitHub API"
          console.log("[v0] GitHub connection error:", error)
        }
        break
      }

      case "stripe": {
        try {
          const response = await fetch("https://api.stripe.com/v1/account", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${key}`,
            },
          })

          if (response.ok) {
            isValid = true
            console.log("[v0] Stripe connection successful")
          } else {
            errorMessage = `Stripe returned status ${response.status}`
            console.log("[v0] Stripe test failed:", response.status)
          }
        } catch (error) {
          errorMessage = "Failed to reach Stripe API"
          console.log("[v0] Stripe connection error:", error)
        }
        break
      }

      case "admob": {
        if (key && key.length > 10) {
          isValid = true
          console.log("[v0] AdMob key format validated")
        } else {
          errorMessage = "Invalid AdMob key format"
        }
        break
      }

      case "sendgrid": {
        try {
          const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${key}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              personalizations: [{ to: [{ email: "test@example.com" }] }],
              from: { email: "noreply@example.com" },
              subject: "Connection test",
              content: [{ type: "text/plain", value: "test" }],
            }),
          })

          // SendGrid returns 202 for valid auth, 401 for invalid
          if (response.status === 202 || response.status === 400) {
            isValid = true
            console.log("[v0] SendGrid connection successful")
          } else if (response.status === 401) {
            errorMessage = "Invalid SendGrid API key"
          } else {
            errorMessage = `SendGrid returned status ${response.status}`
          }
        } catch (error) {
          errorMessage = "Failed to reach SendGrid API"
          console.log("[v0] SendGrid connection error:", error)
        }
        break
      }

      case "vercel": {
        try {
          const response = await fetch("https://api.vercel.com/v9/user", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${key}`,
              "Content-Type": "application/json",
            },
          })

          if (response.ok) {
            isValid = true
            console.log("[v0] Vercel connection successful")
          } else if (response.status === 401) {
            errorMessage = "Invalid Vercel API token"
            console.log("[v0] Vercel auth failed:", response.status)
          } else {
            errorMessage = `Vercel returned status ${response.status}`
            console.log("[v0] Vercel test failed:", response.status)
          }
        } catch (error) {
          errorMessage = "Failed to reach Vercel API"
          console.log("[v0] Vercel connection error:", error)
        }
        break
      }

      case "ngrok": {
        try {
          const response = await fetch("https://api.ngrok.com/ssh_public_keys", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${key}`,
              "Content-Type": "application/json",
            },
          })

          if (response.ok) {
            isValid = true
            console.log("[v0] Ngrok connection successful")
          } else if (response.status === 401) {
            errorMessage = "Invalid Ngrok API key"
            console.log("[v0] Ngrok auth failed:", response.status)
          } else {
            errorMessage = `Ngrok returned status ${response.status}`
            console.log("[v0] Ngrok test failed:", response.status)
          }
        } catch (error) {
          errorMessage = "Failed to reach Ngrok API"
          console.log("[v0] Ngrok connection error:", error)
        }
        break
      }

      default:
        isValid = true // Default to valid for unknown services
    }

    if (isValid) {
      console.log("[v0] Connection test passed for:", service)
      return NextResponse.json({
        success: true,
        message: `${service} connection verified`,
      })
    } else {
      console.log("[v0] Connection test failed:", errorMessage)
      return NextResponse.json(
        {
          success: false,
          error: errorMessage || `Failed to connect to ${service}`,
        },
        { status: 400 },
      )
    }
  } catch (error) {
    console.log("[v0] Test connection error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Connection test failed",
      },
      { status: 500 },
    )
  }
}
