// Role-Based Access Control (RBAC) system

export enum UserRole {
  SUPER_ADMIN = "super_admin",
  ADMIN = "admin",
  MODERATOR = "moderator",
  VIEWER = "viewer",
  USER = "user",
}

export enum Permission {
  MANAGE_TOOLS = "manage_tools",
  MANAGE_USERS = "manage_users",
  MANAGE_SUBMISSIONS = "manage_submissions",
  MANAGE_BADGES = "manage_badges",
  MANAGE_REWARDS = "manage_rewards",
  MANAGE_SETTINGS = "manage_settings",
  MANAGE_ANALYTICS = "manage_analytics",
  MANAGE_API_KEYS = "manage_api_keys",
  VIEW_AUDIT_LOGS = "view_audit_logs",
  GRANT_CREDITS = "grant_credits",
  BLOCK_USERS = "block_users",
  APPROVE_SUBMISSIONS = "approve_submissions",
}

// Default permission matrix by role
export const rolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.SUPER_ADMIN]: Object.values(Permission),
  [UserRole.ADMIN]: [
    Permission.MANAGE_TOOLS,
    Permission.MANAGE_USERS,
    Permission.MANAGE_SUBMISSIONS,
    Permission.APPROVE_SUBMISSIONS,
    Permission.GRANT_CREDITS,
    Permission.VIEW_AUDIT_LOGS,
  ],
  [UserRole.MODERATOR]: [Permission.MANAGE_SUBMISSIONS, Permission.APPROVE_SUBMISSIONS, Permission.VIEW_AUDIT_LOGS],
  [UserRole.VIEWER]: [Permission.VIEW_AUDIT_LOGS],
  [UserRole.USER]: [],
}

// Helper functions
export function hasPermission(role: UserRole, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false
}

export function canManageTools(role: UserRole): boolean {
  return hasPermission(role, Permission.MANAGE_TOOLS)
}

export function canManageUsers(role: UserRole): boolean {
  return hasPermission(role, Permission.MANAGE_USERS)
}

export function canApproveSubmissions(role: UserRole): boolean {
  return hasPermission(role, Permission.APPROVE_SUBMISSIONS)
}

export function canManageSettings(role: UserRole): boolean {
  return hasPermission(role, Permission.MANAGE_SETTINGS)
}

export function canViewAnalytics(role: UserRole): boolean {
  return hasPermission(role, Permission.MANAGE_ANALYTICS)
}

export interface AdminUser {
  id: string
  email: string
  role: UserRole
  permissions: Permission[]
  lastLogin?: Date
  isBlocked: boolean
}

export function getAdminRoutes(role: UserRole): string[] {
  const routes: string[] = ["/admin/dashboard"]

  if (hasPermission(role, Permission.MANAGE_TOOLS)) {
    routes.push("/admin/tools")
  }
  if (hasPermission(role, Permission.MANAGE_USERS)) {
    routes.push("/admin/users")
  }
  if (hasPermission(role, Permission.MANAGE_SUBMISSIONS)) {
    routes.push("/admin/submissions")
  }
  if (hasPermission(role, Permission.MANAGE_BADGES)) {
    routes.push("/admin/badges")
  }
  if (hasPermission(role, Permission.MANAGE_REWARDS)) {
    routes.push("/admin/rewards")
  }
  if (hasPermission(role, Permission.MANAGE_ANALYTICS)) {
    routes.push("/admin/analytics")
  }
  if (hasPermission(role, Permission.MANAGE_SETTINGS)) {
    routes.push("/admin/settings")
  }
  if (hasPermission(role, Permission.VIEW_AUDIT_LOGS)) {
    routes.push("/admin/audit-logs")
  }

  return routes
}
