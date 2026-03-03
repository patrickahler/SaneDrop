// ============================================
// Types used for rendering emails and dashboard views
// ============================================

export interface DailyDropProps {
  subscriberName: string
  editionDate: string
  readingLength: string
  dayTagline: string
  sections: EmailSection[]
  referralUrl: string
  referralCount: number
  unsubscribeUrl: string
  preferencesUrl: string
  webVersionUrl: string
}

export type EmailSection =
  | SelfImprovementEmailSection
  | BusinessEmailSection
  | IndustryShiftEmailSection
  | NewsEmailSection
  | TalkingPointEmailSection
  | PollEmailSection

export interface SelfImprovementEmailSection {
  type: "self_improvement"
  roleType: string
  roleLabel: string
  roleEmoji: string
  heading: string
  body: string
  actionItem: string
}

export interface BusinessEmailSection {
  type: "business"
  businessName: string
  industry: string
  emoji: string
  heading: string
  body: string
}

export interface IndustryShiftEmailSection {
  type: "industry_shift"
  industries: string[]
  emoji: string
  heading: string
  body: string
}

export interface NewsEmailSection {
  type: "news"
  categoryName: string
  emoji: string
  headlines: Array<{
    text: string
    url?: string
  }>
}

export interface TalkingPointEmailSection {
  type: "talking_point"
  emoji: string
  quote: string
  application: string
}

export interface PollEmailSection {
  type: "poll"
  question: string
  options: Array<{
    label: string
    url: string
  }>
}

// ============================================
// Welcome email props
// ============================================

export interface WelcomeEmailProps {
  firstName: string
  deliveryTime: string
  frequency: string
  roles: string[]
  businesses: string[]
  newsCategories: string[]
  referralUrl: string
}

// ============================================
// Admin newsletter management
// ============================================

export interface NewsletterWithSections {
  id: string
  edition_date: string
  status: string
  subject_line: string | null
  day_tagline: string | null
  send_count: number
  sections: Array<{
    id: string
    section_category: string
    section_type: string
    section_label: string | null
    section_emoji: string | null
    content_json: Record<string, unknown>
    display_order: number
    approved: boolean
  }>
}

// ============================================
// Analytics
// ============================================

export interface SubscriberMetrics {
  total: number
  active: number
  paused: number
  churned: number
  newToday: number
  newThisWeek: number
  newThisMonth: number
}

export interface EmailMetrics {
  sentToday: number
  openRate7d: number
  openRate30d: number
  clickRate7d: number
  clickRate30d: number
  unsubRate: number
  referralConversions: number
}
