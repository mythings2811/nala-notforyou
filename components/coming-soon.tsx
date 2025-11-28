import { Button } from "@/components/ui/button"

export function ComingSoon() {
  const upcoming = [
    { title: "Affiliate Program", description: "Earn commissions from your referrals" },
    { title: "Premium Subscriptions", description: "Ad-free experience and exclusive tools" },
    { title: "Paid Tools & APIs", description: "Advanced features for professionals" },
    { title: "Newsletter", description: "Daily deals, tips, and exclusive content" },
  ]

  return (
    <section id="rewards" className="py-20 sm:py-32 bg-gradient-to-b from-background to-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold">Coming Soon</h2>
          <p className="text-muted-foreground text-lg">Stay tuned for exciting new features</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {upcoming.map((item, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">Soon</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-primary/5 border border-primary/20 rounded-xl text-center">
          <p className="text-sm text-muted-foreground mb-4">Never miss a feature launch</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground"
            />
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Notify Me</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
