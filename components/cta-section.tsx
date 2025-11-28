import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20 sm:py-32 bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground">Join thousands of users earning rewards right now</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/signup">Sign Up & Get +5 Credits</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/tools">Explore All Tools</Link>
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">No credit card required • Free forever • Cancel anytime</p>
      </div>
    </section>
  )
}
