-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  ref_source TEXT,
  is_blocked BOOLEAN DEFAULT FALSE
);

-- Create credit balances
CREATE TABLE IF NOT EXISTS credit_balances (
  user_id TEXT PRIMARY KEY REFERENCES users(id),
  balance_int INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create credit transactions
CREATE TABLE IF NOT EXISTS credit_transactions (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  type TEXT,
  amount INT,
  source TEXT,
  meta JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user tool trials
CREATE TABLE IF NOT EXISTS user_tool_trials (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  tool_slug TEXT,
  trial_count INT DEFAULT 0,
  last_trial TIMESTAMPTZ
);

-- Create badges
CREATE TABLE IF NOT EXISTS badges (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE,
  name TEXT,
  description TEXT,
  icon_url TEXT,
  rarity TEXT,
  criteria JSONB,
  reward JSONB,
  seasonal BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user badges
CREATE TABLE IF NOT EXISTS user_badges (
  id SERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  badge_id INT REFERENCES badges(id),
  awarded_at TIMESTAMPTZ DEFAULT NOW(),
  revoked BOOLEAN DEFAULT FALSE
);

-- Create submissions
CREATE TABLE IF NOT EXISTS submissions (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  slug TEXT,
  title TEXT,
  description TEXT,
  zip_url TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ,
  reviewer TEXT
);

-- Create games
CREATE TABLE IF NOT EXISTS games (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE,
  name TEXT,
  reward_min INT DEFAULT 2,
  reward_max INT DEFAULT 3,
  locked BOOLEAN DEFAULT FALSE
);

-- Create game play history
CREATE TABLE IF NOT EXISTS game_play_history (
  id SERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  game_id INT REFERENCES games(id),
  score INT,
  credits_earned INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create wallpaper packs
CREATE TABLE IF NOT EXISTS wallpaper_packs (
  id SERIAL PRIMARY KEY,
  title TEXT,
  description TEXT,
  assets JSONB,
  license JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create redeems
CREATE TABLE IF NOT EXISTS redeems (
  id SERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  item_type TEXT,
  item_id INT,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create short links
CREATE TABLE IF NOT EXISTS short_links (
  id SERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  original_url TEXT,
  short_url TEXT,
  provider TEXT,
  clicks INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create admin audit logs
CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id SERIAL PRIMARY KEY,
  admin_id TEXT,
  action TEXT,
  target TEXT,
  payload JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create tool metadata
CREATE TABLE IF NOT EXISTS tool_metadata (
  slug TEXT PRIMARY KEY,
  title TEXT,
  description TEXT,
  category TEXT,
  tags TEXT[],
  author TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE
);
