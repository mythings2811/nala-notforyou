import { Sidebar } from "@/components/sidebar"
import { RetentionEngine } from "@/components/pages/retention-engine"

export default function RetentionPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64">
        <RetentionEngine />
      </main>
    </div>
  )
}
