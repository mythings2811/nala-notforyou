-- Create monetization offers table
CREATE TABLE IF NOT EXISTS monetization_offers (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('cpa', 'affiliate', 'ad_network', 'sponsored')),
  description TEXT,
  advertiser_id TEXT,
  commission_rate FLOAT,
  payout_minimum INT,
  status TEXT DEFAULT 'active',
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create offer conversions tracking
CREATE TABLE IF NOT EXISTS offer_conversions (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  offer_id BIGINT REFERENCES monetization_offers(id),
  conversion_id TEXT UNIQUE,
  credits_earned INT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected', 'paid')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  verified_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ
);

-- Create CPA tracking
CREATE TABLE IF NOT EXISTS cpa_tracking (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  offer_id BIGINT REFERENCES monetization_offers(id),
  click_id TEXT UNIQUE,
  conversion_value INT,
  commission_earned INT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create rewards and redemption items
CREATE TABLE IF NOT EXISTS reward_items (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  cost_credits INT NOT NULL,
  rarity TEXT DEFAULT 'common' CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  category TEXT,
  inventory_count INT DEFAULT -1, -- -1 means unlimited
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user redemptions
CREATE TABLE IF NOT EXISTS user_redemptions (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  item_id BIGINT NOT NULL REFERENCES reward_items(id),
  quantity INT DEFAULT 1,
  redeemed_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'completed',
  delivery_method TEXT
);
