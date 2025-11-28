export function Features() {
  const features = [
    {
      title: "100+ Free Tools",
      description: "Image resizing, format conversion, text tools, SEO checkers, and much more.",
      icon: "⚙️",
    },
    {
      title: "Earn While You Use",
      description: "Get credits for using tools, watching ads, completing offers, and winning games.",
      icon: "💰",
    },
    {
      title: "Exclusive Rewards",
      description: "Unlock wallpapers, stickers, premium tool access, and special badges.",
      icon: "🎁",
    },
    {
      title: "Leaderboards",
      description: "Compete with others, earn badges, and showcase your achievements.",
      icon: "🏆",
    },
    {
      title: "Contributor Program",
      description: "Submit your own tools and earn exclusive rewards and recognition.",
      icon: "👨‍💻",
    },
    {
      title: "No Sign-Up Barrier",
      description: "Use many tools instantly. Optional account for rewards and progress tracking.",
      icon: "🚀",
    },
  ]

  return (
    <section id="tools" className="py-20 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold">Why Use ToolHub?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The perfect combination of utility, rewards, and community
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-background border border-border rounded-xl p-8 hover:shadow-lg transition-all">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
