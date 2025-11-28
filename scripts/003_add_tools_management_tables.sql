-- Create tools table (for uploaded/managed tools)
CREATE TABLE IF NOT EXISTS tools (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  tags TEXT[],
  icon_url TEXT,
  demo_url TEXT,
  github_url TEXT,
  documentation_url TEXT,
  author_id TEXT REFERENCES users(id),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived', 'suspended')),
  is_featured BOOLEAN DEFAULT FALSE,
  trial_credits INT DEFAULT 0,
  credits_per_use INT DEFAULT 5,
  is_premium BOOLEAN DEFAULT FALSE,
  download_count INT DEFAULT 0,
  rating FLOAT DEFAULT 0,
  rating_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- Create tool versions table for deployment tracking
CREATE TABLE IF NOT EXISTS tool_versions (
  id BIGSERIAL PRIMARY KEY,
  tool_id BIGINT REFERENCES tools(id),
  version TEXT NOT NULL,
  deployed_by TEXT REFERENCES admin_users(id),
  deployed_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'rollback', 'failed')),
  deployment_url TEXT,
  file_path TEXT,
  changelog TEXT
);

-- Create tool usage logs
CREATE TABLE IF NOT EXISTS tool_usage_logs (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  tool_id BIGINT REFERENCES tools(id),
  input_hash TEXT,
  output_hash TEXT,
  credits_used INT,
  execution_time_ms INT,
  status TEXT DEFAULT 'success',
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create tool analytics
CREATE TABLE IF NOT EXISTS tool_analytics (
  id BIGSERIAL PRIMARY KEY,
  tool_id BIGINT REFERENCES tools(id),
  date DATE,
  total_runs INT DEFAULT 0,
  unique_users INT DEFAULT 0,
  total_credits_consumed INT DEFAULT 0,
  avg_execution_time_ms INT DEFAULT 0,
  success_rate FLOAT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(tool_id, date)
);
