// Database type definitions and helpers
// In production, use Supabase client

export interface CreditTransaction {
  id: string
  userId: string
  type: "daily_grant" | "consumption" | "reward_ad" | "cpa" | "affiliate" | "admin_topup" | "signup_bonus"
  amount: number
  source: string
  meta?: Record<string, any>
  createdAt: Date
}

export interface Badge {
  id: number
  slug: string
  name: string
  description: string
  iconUrl: string
  rarity: "common" | "rare" | "epic" | "legendary"
  criteria: Record<string, any>
  reward: Record<string, any>
  seasonal: boolean
  createdAt: Date
}

export interface UserBadge {
  id: number
  userId: string
  badgeId: number
  awardedAt: Date
  revoked: boolean
}

export interface Submission {
  id: number
  userId: string
  slug: string
  title: string
  description: string
  zipUrl: string
  status: "pending" | "approved" | "rejected"
  createdAt: Date
  reviewedAt?: Date
  reviewer?: string
}

export interface Game {
  id: number
  slug: string
  name: string
  rewardMin: number
  rewardMax: number
  locked: boolean
}

export interface GamePlayHistory {
  id: number
  userId: string
  gameId: number
  score: number
  creditsEarned: number
  createdAt: Date
}

export interface WallpaperPack {
  id: number
  title: string
  description: string
  assets: string[]
  license: Record<string, any>
  createdAt: Date
}

export interface ShortLink {
  id: number
  userId: string
  originalUrl: string
  shortUrl: string
  provider: string
  clicks: number
  createdAt: Date
}

export interface AdminAuditLog {
  id: number
  adminId: string
  action: string
  target: string
  payload: Record<string, any>
  createdAt: Date
}

// Database operations (mock - will be replaced with Supabase)
export const db = {
  users: {
    create: async (email: string, displayName: string, refSource: string) => {
      // Create user
    },
    getById: async (userId: string) => {
      // Get user by ID
    },
    updateCredits: async (userId: string, amount: number) => {
      // Update credit balance
    },
  },
  transactions: {
    create: async (transaction: Omit<CreditTransaction, "id" | "createdAt">) => {
      // Create transaction
    },
    getByUser: async (userId: string, limit = 50) => {
      // Get user transactions
    },
  },
  badges: {
    list: async () => {
      // List all badges
    },
    award: async (userId: string, badgeId: number) => {
      // Award badge to user
    },
  },
}
