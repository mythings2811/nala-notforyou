import { Sidebar } from "@/components/sidebar"
import { ModelInsights } from "@/components/pages/model-insights"

export default function ModelInsightsPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64">
        <ModelInsights />
      </main>
    </div>
  )
}
