-- Create roles enum
CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'moderator', 'viewer', 'user');

-- Create permission types enum
CREATE TYPE permission_type AS ENUM (
  'manage_tools', 'manage_users', 'manage_submissions', 'manage_badges',
  'manage_rewards', 'manage_settings', 'manage_analytics', 'manage_api_keys',
  'view_audit_logs', 'grant_credits', 'block_users', 'approve_submissions'
);

-- Alter users table to add role and security fields
ALTER TABLE users ADD COLUMN IF NOT EXISTS role user_role DEFAULT 'user';
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login TIMESTAMPTZ;

-- Create admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY REFERENCES users(id),
  role user_role NOT NULL DEFAULT 'viewer',
  permissions permission_type[] DEFAULT ARRAY[]::permission_type[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create 2FA methods table for WebAuthn and TOTP
CREATE TABLE IF NOT EXISTS user_2fa_methods (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  method_type TEXT NOT NULL CHECK (method_type IN ('webauthn', 'totp')),
  credential_id TEXT,
  public_key TEXT,
  totp_secret TEXT,
  totp_backup_codes TEXT[],
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_used TIMESTAMPTZ
);

-- Create WebAuthn credentials table
CREATE TABLE IF NOT EXISTS webauthn_credentials (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  credential_id TEXT UNIQUE NOT NULL,
  public_key TEXT NOT NULL,
  counter INT DEFAULT 0,
  transports TEXT[],
  device_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_used TIMESTAMPTZ
);

-- Create admin sessions table for audit
CREATE TABLE IF NOT EXISTS admin_sessions (
  id TEXT PRIMARY KEY,
  admin_id TEXT REFERENCES admin_users(id),
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_activity TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- Create permission matrix table
CREATE TABLE IF NOT EXISTS role_permissions (
  id SERIAL PRIMARY KEY,
  role user_role NOT NULL,
  permission permission_type NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(role, permission)
);

-- Insert default permission mappings
INSERT INTO role_permissions (role, permission) VALUES
('super_admin', 'manage_tools'),
('super_admin', 'manage_users'),
('super_admin', 'manage_submissions'),
('super_admin', 'manage_badges'),
('super_admin', 'manage_rewards'),
('super_admin', 'manage_settings'),
('super_admin', 'manage_analytics'),
('super_admin', 'manage_api_keys'),
('super_admin', 'view_audit_logs'),
('super_admin', 'grant_credits'),
('super_admin', 'block_users'),
('super_admin', 'approve_submissions'),
('admin', 'manage_tools'),
('admin', 'manage_users'),
('admin', 'manage_submissions'),
('admin', 'approve_submissions'),
('admin', 'grant_credits'),
('admin', 'view_audit_logs'),
('moderator', 'manage_submissions'),
('moderator', 'approve_submissions'),
('moderator', 'view_audit_logs'),
('viewer', 'view_audit_logs');
