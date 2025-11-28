import { Sidebar } from "@/components/sidebar"
import { BulkPrediction } from "@/components/pages/bulk-prediction"

export default function BulkPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64">
        <BulkPrediction />
      </main>
    </div>
  )
}
