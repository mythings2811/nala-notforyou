"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl">
            ToolHub
          </Link>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold mb-4">User Guide</h1>
        <p className="text-xl text-muted-foreground mb-12">Everything you need to know about ToolHub</p>

        {/* Table of Contents */}
        <div className="mb-12 bg-card border border-border rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6">Table of Contents</h2>
          <nav className="space-y-3">
            {[
              "Getting Started",
              "How Credits Work",
              "Trial Policy & Pricing",
              "Earning Credits",
              "Redeeming Rewards",
              "Contributor Program",
              "Leaderboards & Badges",
              "Security & Privacy",
              "FAQ",
              "Contact & Support",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="block text-primary hover:underline"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Sections */}
        <div className="space-y-12">
          <section id="getting-started">
            <h2 className="text-3xl font-bold mb-4">Getting Started</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>Welcome to ToolHub! Here's how to get started:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Sign up for a free account (takes 30 seconds)</li>
                <li>Verify your email address</li>
                <li>Claim your 5 bonus credits</li>
                <li>Start using tools immediately!</li>
              </ol>
            </div>
          </section>

          <section id="how-credits-work">
            <h2 className="text-3xl font-bold mb-4">How Credits Work</h2>
            <div className="bg-card border border-border rounded-xl p-8 space-y-4">
              <p className="text-muted-foreground">Credits are the currency of ToolHub. You can:</p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Earn</strong> credits by using tools, watching ads, playing games, and completing offers
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Spend</strong> credits to unlock advanced tool features
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Redeem</strong> credits for rewards like wallpapers, stickers, and badges
                  </span>
                </li>
              </ul>
            </div>
          </section>

          <section id="trial-policy-pricing">
            <h2 className="text-3xl font-bold mb-4">Trial Policy & Pricing</h2>
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-8">
                <h3 className="font-bold mb-4">Trial System</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between p-3 bg-background rounded">
                    <span>1st trial on any tool</span>
                    <span className="font-bold text-accent">FREE</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded">
                    <span>2nd trial on same tool</span>
                    <span className="font-bold text-accent">5 credits</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded">
                    <span>Subsequent trials</span>
                    <span className="font-bold text-accent">10 credits each</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                No permanent purchases needed - use earned credits to try tools as much as you like!
              </p>
            </div>
          </section>

          <section id="earning-credits">
            <h2 className="text-3xl font-bold mb-4">Ways to Earn Credits</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Watch Ads", earnings: "8-9 credits", desc: "30-60 second videos" },
                { title: "Mini Games", earnings: "2-10 credits", desc: "Quick gameplay sessions" },
                { title: "Offers", earnings: "12-40 credits", desc: "Sign up for services" },
                { title: "Affiliate", earnings: "40+ credits", desc: "Purchased subscriptions" },
                { title: "Referrals", earnings: "10 credits", desc: "Per friend signup" },
                { title: "Badges", earnings: "Variable", desc: "Achievement milestones" },
              ].map((item) => (
                <div key={item.title} className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <div className="text-accent font-bold mb-2">{item.earnings}</div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="contributor-program">
            <h2 className="text-3xl font-bold mb-4">Contributor Program</h2>
            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8 space-y-4">
              <p className="text-muted-foreground">Submit your own tools and earn exclusive rewards!</p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Get a Contributor Badge</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Unlimited free access to your tool</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Exclusive wallpaper & sticker packs</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Featured on leaderboard</span>
                </div>
              </div>
              <Button asChild className="bg-accent hover:bg-accent/90 mt-4">
                <Link href="/earn">Submit a Tool</Link>
              </Button>
            </div>
          </section>

          <section id="faq">
            <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: "Are there daily limits on earned credits?",
                  a: "No! There are no caps on earned credits. Earn as much as you want by using tools, watching ads, and playing games.",
                },
                {
                  q: "Can I combine different offers?",
                  a: "Yes! You can use different earning methods simultaneously. Most users combine ads, games, and offers for maximum earnings.",
                },
                {
                  q: "What happens if I break the rules?",
                  a: "We have fraud detection in place. Suspicious accounts are reviewed and may be temporarily restricted. Multiple violations result in permanent bans.",
                },
                {
                  q: "Can I refund a purchase?",
                  a: "Credits are non-refundable once spent. However, you can always earn more credits through our various earning methods.",
                },
              ].map((item, idx) => (
                <details key={idx} className="bg-card border border-border rounded-xl p-6 group">
                  <summary className="font-semibold cursor-pointer">{item.q}</summary>
                  <p className="mt-4 text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-6">Join thousands of users earning rewards</p>
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/signup">Sign Up Now</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
