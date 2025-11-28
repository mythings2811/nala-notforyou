import { Sidebar } from "@/components/sidebar"
import { SinglePrediction } from "@/components/pages/single-prediction"

export default function PredictionPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64">
        <SinglePrediction />
      </main>
    </div>
  )
}
