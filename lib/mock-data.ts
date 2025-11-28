// Mock data generator for development
import type { Customer, PredictionResult, ModelInsights } from "./types"

export function generateMockCustomers(count = 50): Customer[] {
  const genders = ["Male", "Female"]
  const customers: Customer[] = []

  for (let i = 0; i < count; i++) {
    customers.push({
      customer_id: `CUST${String(i + 1).padStart(6, "0")}`,
      age: Math.floor(Math.random() * 50) + 18,
      gender: genders[Math.floor(Math.random() * 2)],
      tenure: Math.floor(Math.random() * 10),
      balance: Math.floor(Math.random() * 250000),
      num_of_products: Math.floor(Math.random() * 4) + 1,
      has_credit_card: Math.random() > 0.3,
      is_active_member: Math.random() > 0.4,
      estimated_salary: Math.floor(Math.random() * 200000) + 30000,
    })
  }
  return customers
}

export function generateMockPrediction(customer: Customer): PredictionResult {
  const probability = Math.random()
  let risk_label: "Low" | "Medium" | "High" | "Critical"

  if (probability < 0.25) risk_label = "Low"
  else if (probability < 0.5) risk_label = "Medium"
  else if (probability < 0.75) risk_label = "High"
  else risk_label = "Critical"

  return {
    customer_id: customer.customer_id,
    churn_probability: probability,
    risk_label,
  }
}

export function generateMockModelInsights(): ModelInsights {
  return {
    model_type: "XGBoost",
    selected_features: [
      "age",
      "tenure",
      "balance",
      "num_of_products",
      "estimated_salary",
      "is_active_member",
      "has_credit_card",
    ],
    feature_importances: {
      age: 0.25,
      tenure: 0.22,
      balance: 0.18,
      num_of_products: 0.15,
      estimated_salary: 0.12,
      is_active_member: 0.05,
      has_credit_card: 0.03,
    },
    evaluation_results: {
      accuracy: 0.85,
      precision: 0.82,
      recall: 0.88,
      f1_score: 0.85,
      auc_roc: 0.91,
      confusion_matrix: [
        [850, 150],
        [120, 880],
      ],
    },
  }
}
