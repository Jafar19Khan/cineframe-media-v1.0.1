export interface Env {
  DB: D1Database;
  KV: KVNamespace;
  MEDIA: R2Bucket;
  ASSETS: Fetcher;
  SITE_URL: string;
  OWNER_PORTAL_PATH: string;
  TEAM_PORTAL_PATH: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  PREVIEW_SIGNING_SECRET?: string;
  SESSION_SIGNING_SECRET?: string;
  RESEND_API_KEY?: string;
  OFFICIAL_EMAIL?: string;
  RESEND_FROM_EMAIL?: string;
  SEED_OWNER_EMAIL?: string;
  SEED_OWNER_PASSWORD?: string;
  SEED_OWNER_NAME?: string;
  ADMIN_BOOTSTRAP_EMAIL?: string;
  ADMIN_BOOTSTRAP_PASSWORD?: string;
  ADMIN_BOOTSTRAP_SECRET?: string;
}

export type TeamRole =
  | 'Founder'
  | 'Core Leadership'
  | 'Tech & Engineering'
  | 'Creative & Production'
  | 'Data & BI';

export interface UserPermissions {
  can_manage_inquiries: boolean;
  can_manage_reels: boolean;
  can_manage_portfolio: boolean;
  can_manage_team: boolean;
  can_manage_seo: boolean;
  can_manage_users: boolean;
  can_manage_content: boolean;
  can_manage_projects: boolean;
  can_manage_certificates: boolean;
}

export type PermissionKey = keyof UserPermissions;

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: TeamRole;
  is_owner: number;
  totp_enabled: number;
  permissions: UserPermissions;
}

export interface SessionContext {
  user: AuthUser;
  sessionId: string;
  csrfToken: string;
}
