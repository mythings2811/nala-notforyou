"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 border-b border-border backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">T</div>
            <span className="hidden sm:inline">ToolHub</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="#tools" className="hover:text-primary transition-colors">
              Tools
            </Link>
            <Link href="#rewards" className="hover:text-primary transition-colors">
              Rewards
            </Link>
            <Link href="/guide" className="hover:text-primary transition-colors">
              Guide
            </Link>
            <a href="#help" className="hover:text-primary transition-colors">
              Help
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/signup">Sign Up Free</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
