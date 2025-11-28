import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                Free Tools <span className="text-primary">+ Earn Rewards</span>
              </h1>
              <p className="text-lg text-muted-foreground text-balance">
                Access hundreds of powerful tools, earn credits daily, unlock exclusive rewards, and join our
                leaderboard. All completely free.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                  ✓
                </div>
                <span>100+ free tools with no ads</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                  ✓
                </div>
                <span>Earn credits by using tools and watching ads</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                  ✓
                </div>
                <span>Unlock wallpapers, stickers, and premium access</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/signup">Get +5 Bonus Credits</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/tools">Browse Tools</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl blur-2xl opacity-30 -z-10" />
            <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">TODAY'S REWARDS</p>
                <div className="text-3xl font-bold">+45 Credits</div>
                <p className="text-sm text-muted-foreground">Earned from 3 tools</p>
              </div>
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-sm font-semibold text-muted-foreground">AVAILABLE REWARDS</p>
                <div className="flex gap-2">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-xl">
                    ★
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-xl">
                    ✨
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-xl">
                    🎮
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
