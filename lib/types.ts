export interface Customer {
  customer_id: string
  age: number
  gender: string
  tenure: number
  balance: number
  num_of_products: number
  has_credit_card: boolean
  is_active_member: boolean
  estimated_salary: number
}

export interface PredictionResult {
  customer_id: string
  churn_probability: number
  risk_label: "Low" | "Medium" | "High" | "Critical"
}

export interface ChaosFeaturesExplainability {
  lyapunov_exponent?: number
  chaotic_instability?: number
  recurrence_rate?: number
  determinism?: number
  laminarity?: number
}

export interface ChaosModel {
  lyapunov_exponent: number
  chaotic_instability: number
  recurrence_rate: number
  determinism: number
  laminarity: number
}

export interface ModelInsights {
  model_type: string
  selected_features: string[]
  feature_importances?: Record<string, number>
  evaluation_results?: {
    accuracy: number
    precision: number
    recall: number
    f1_score: number
    auc_roc: number
    confusion_matrix: number[][]
  }
}

export interface RetentionRecommendation {
  customer_id: string
  churn_probability: number
  risk_label: string
  priority_score: number
  recommendations: string[]
  reason: string
}
