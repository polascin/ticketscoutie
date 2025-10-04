import { z } from "zod";

// User types
export interface MochaUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  created_at: string;
  last_signed_in_at: string;
  google_user_data?: {
    sub: string;
    name: string;
    given_name: string;
    family_name: string;
    picture: string;
    email: string;
    email_verified: boolean;
    locale: string;
  };
  role?: {
    role_name: string;
    permissions: string;
    description: string;
  };
}

// Match types
export interface Match {
  id: number;
  home_team_id: number;
  away_team_id: number;
  league_id: number;
  home_team_name: string;
  away_team_name: string;
  home_team_logo?: string;
  away_team_logo?: string;
  league_name: string;
  match_date: string;
  venue?: string;
  status: string;
  ticket_url?: string;
  official_platform?: string;
  is_high_demand: boolean;
  created_at: string;
  updated_at: string;
}

export interface Team {
  id: number;
  name: string;
  league_id: number;
  logo_url?: string;
  stadium?: string;
  city?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface League {
  id: number;
  name: string;
  country: string;
  logo_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Alert types
export interface Alert {
  id: number;
  user_id: string;
  team_id?: number;
  league_id?: number;
  price_threshold?: number;
  alert_type: string;
  is_active: boolean;
  last_notified_at?: string;
  created_at: string;
  updated_at: string;
  team_name?: string;
  team_logo?: string;
  league_name?: string;
}

export interface Notification {
  id: number;
  user_id: string;
  match_id: number;
  alert_type: string;
  message: string;
  price_threshold?: number;
  is_read: boolean;
  sent_at: string;
  created_at: string;
  updated_at: string;
  home_team_name?: string;
  away_team_name?: string;
  league_name?: string;
  match_date?: string;
  match_details?: {
    home_team: string;
    away_team: string;
    match_date: string;
    league: string;
  };
}

// User preferences
export interface UserPreferences {
  id: number;
  user_id: string;
  full_name?: string;
  email?: string;
  phone?: string;
  phone_verified: boolean;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  preferred_payment_method?: string;
  budget_limit?: number;
  auto_fill_enabled: boolean;
  auto_registration_enabled: boolean;
  auto_purchase_enabled: boolean;
  max_ticket_price?: number;
  preferred_seating_sections?: string;
  purchase_confirmation_required: boolean;
  current_plan: string;
  plan_expires_at?: string;
  trial_started_at?: string;
  trial_expires_at?: string;
  monthly_alert_count: number;
  monthly_alert_reset_date?: string;
  sms_notifications_enabled: boolean;
  email_notifications_enabled: boolean;
  advance_notification_hours: number;
  auto_purchase_max_price?: number;
  auto_purchase_preferred_sections?: string;
  auto_purchase_notification_method: string;
  created_at: string;
  updated_at: string;
}

// Price tracking
export interface PriceData {
  id: number;
  match_id: number;
  platform_name: string;
  price: number;
  currency: string;
  ticket_type: string;
  availability_status: string;
  last_checked_at: string;
  created_at: string;
  updated_at: string;
}

export interface PriceAlert {
  id: number;
  match_id: number;
  target_price: number;
  current_price?: number;
  platform_name: string;
  is_active: boolean;
  created_at: string;
  last_checked_at?: string;
  match_details?: {
    home_team: string;
    away_team: string;
    match_date: string;
    league: string;
  };
}

// Payment types
export interface PaymentRecord {
  id: number;
  user_id: string;
  plan_type: string;
  billing_cycle: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_reference?: string;
  payment_status: string;
  confirmed_by?: string;
  confirmed_at?: string;
  expires_at?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentNotification {
  id: number;
  payment_id: number;
  notification_type: string;
  recipient_email?: string;
  recipient_phone?: string;
  subject?: string;
  message: string;
  status: string;
  sent_at?: string;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

// Role types
export interface UserRole {
  id: number;
  name: string;
  description?: string;
  permissions: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserRoleAssignment {
  id: number;
  user_id: string;
  role_id: number;
  assigned_by?: string;
  assigned_at: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Filter types
export type MatchFilter = 'all' | 'high-demand' | 'today' | 'this-week' | 'this-month';
export type NotificationFilter = 'all' | 'unread' | 'availability' | 'price_drop' | 'high_demand' | 'system';
export type AlertFilter = 'all' | 'active' | 'inactive' | 'team' | 'league';

// Plan types
export type PlanType = 'free' | 'basic' | 'pro' | 'premium';
export type BillingCycle = 'monthly' | 'yearly';

// Validation schemas
export const CreateMatchSchema = z.object({
  home_team_id: z.number(),
  away_team_id: z.number(),
  league_id: z.number(),
  match_date: z.string(),
  venue: z.string().optional(),
  ticket_url: z.string().url().optional(),
  official_platform: z.string().optional(),
  is_high_demand: z.boolean().optional().default(false),
});

export const CreateAlertSchema = z.object({
  team_id: z.number().optional(),
  league_id: z.number().optional(),
  price_threshold: z.number().optional(),
  alert_type: z.enum(['availability', 'price_drop', 'high_demand']),
});

export const CreateUserPreferencesSchema = z.object({
  full_name: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  address_line1: z.string().optional(),
  address_line2: z.string().optional(),
  city: z.string().optional(),
  postal_code: z.string().optional(),
  country: z.string().optional(),
  preferred_payment_method: z.string().optional(),
  budget_limit: z.number().optional(),
  auto_fill_enabled: z.boolean().optional().default(true),
  auto_registration_enabled: z.boolean().optional().default(false),
  auto_purchase_enabled: z.boolean().optional().default(false),
  max_ticket_price: z.number().optional(),
  preferred_seating_sections: z.string().optional(),
  purchase_confirmation_required: z.boolean().optional().default(true),
});

// SEO and metadata types
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  robots?: string;
  alternateUrls?: Record<string, string>;
}

export interface StructuredData {
  "@context": string;
  "@type": string;
  [key: string]: any;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  results: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Analytics types
export interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  totalMatches: number;
  upcomingMatches: number;
  totalAlerts: number;
  activeAlerts: number;
  notifications: number;
  unreadNotifications: number;
  recentSignups: number;
  userGrowth: number;
  alertGrowth: number;
  matchGrowth: number;
}

export interface ChartDataPoint {
  date: string;
  users: number;
  alerts: number;
  matches: number;
}

// System monitoring types
export interface SystemMetrics {
  uptime: number;
  responseTime: number;
  dbConnections: number;
  activeUsers: number;
  apiCallsPerMinute: number;
  errorRate: number;
  storageUsed: number;
  storageTotal: number;
  lastUpdated: string;
}

export interface ServiceStatus {
  name: string;
  status: 'healthy' | 'warning' | 'error';
  responseTime: number;
  lastCheck: string;
  message: string;
}

// Notification types
export interface NotificationSettings {
  sms_notifications_enabled: boolean;
  phone: string;
  phone_verified: boolean;
  current_plan: string;
  notification_preferences: {
    availability_alerts: boolean;
    price_drop_alerts: boolean;
    high_demand_alerts: boolean;
    purchase_confirmations: boolean;
    system_notifications: boolean;
  };
}

// Form validation types
export interface FormErrors {
  [key: string]: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'agent';
  agentCode?: string;
  acceptTerms: boolean;
  acceptDisclaimer: boolean;
  acceptDataProcessing: boolean;
  acceptCookiePolicy: boolean;
}

// Email verification types
export interface EmailVerification {
  id: number;
  user_id: string;
  email: string;
  verification_token: string;
  is_verified: boolean;
  expires_at: string;
  verified_at?: string;
  created_at: string;
  updated_at: string;
}

// Phone verification types
export interface PhoneVerification {
  id: number;
  user_id: string;
  phone_number: string;
  verification_code: string;
  is_verified: boolean;
  expires_at: string;
  verified_at?: string;
  created_at: string;
  updated_at: string;
}

export type { MochaUser as User };
