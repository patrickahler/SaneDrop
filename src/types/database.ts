// ============================================
// Database types matching Supabase schema
// ============================================

export interface Profile {
  id: string
  email: string
  first_name: string
  timezone: string
  delivery_time: string
  frequency: string
  reading_length: string
  overall_tone: string
  motivation_style: string
  political_leaning: string | null
  referral_code: string
  referred_by: string | null
  streak_count: number
  longest_streak: number
  status: "onboarding" | "active" | "paused" | "churned" | "bounced"
  plan: "free" | "premium"
  onboarding_step: number
  onboarding_completed_at: string | null
  vacation_mode: boolean
  created_at: string
  updated_at: string
}

export interface ProfileInsert {
  id: string
  email: string
  first_name?: string
  timezone?: string
  delivery_time?: string
  frequency?: string
  reading_length?: string
  overall_tone?: string
  motivation_style?: string
  political_leaning?: string | null
  referral_code?: string
  referred_by?: string | null
}

export interface ProfileUpdate {
  first_name?: string
  timezone?: string
  delivery_time?: string
  frequency?: string
  reading_length?: string
  overall_tone?: string
  motivation_style?: string
  political_leaning?: string | null
  status?: Profile["status"]
  plan?: Profile["plan"]
  onboarding_step?: number
  onboarding_completed_at?: string | null
  vacation_mode?: boolean
  streak_count?: number
  longest_streak?: number
}

// ============================================
// User Roles
// ============================================

export interface UserRole {
  id: string
  user_id: string
  role_type: "parent" | "spouse" | "health" | "spiritual" | "growth" | "hobbyist"
  active: boolean
  display_order: number
  config: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface UserRoleInsert {
  user_id: string
  role_type: UserRole["role_type"]
  active?: boolean
  display_order?: number
  config?: Record<string, unknown>
}

// Role config shapes
export interface ParentConfig {
  children: Array<{ name: string; birthdate?: string; age?: number }>
  style: string
}

export interface SpouseConfig {
  partner_name?: string
  focus: string[]
}

export interface HealthConfig {
  goals: string[]
  concerns?: string
  fitness_level: string
}

export interface SpiritualConfig {
  tradition: string
  content_style: string
}

export interface GrowthConfig {
  focus: string[]
}

export interface HobbyistConfig {
  hobbies: string
}

// ============================================
// User Businesses
// ============================================

export interface UserBusiness {
  id: string
  user_id: string
  business_name: string
  user_role_title: string | null
  industry: string
  business_type: string
  stage: string
  challenges: string[]
  description: string | null
  content_angle: string
  coaching_tone: string
  active: boolean
  display_order: number
  created_at: string
  updated_at: string
}

export interface UserBusinessInsert {
  user_id: string
  business_name: string
  user_role_title?: string | null
  industry: string
  business_type: string
  stage: string
  challenges?: string[]
  description?: string | null
  content_angle?: string
  coaching_tone?: string
  display_order?: number
}

// ============================================
// User News Preferences
// ============================================

export interface UserNewsPref {
  id: string
  user_id: string
  category: string
  active: boolean
  priority: number
  sub_config: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface UserNewsPrefInsert {
  user_id: string
  category: string
  active?: boolean
  priority?: number
  sub_config?: Record<string, unknown>
}

// ============================================
// User Sources
// ============================================

export interface UserSource {
  id: string
  user_id: string
  source_type: "twitter" | "podcast" | "youtube" | "rss" | "blog" | "author"
  source_identifier: string
  active: boolean
  created_at: string
}

export interface UserSourceInsert {
  user_id: string
  source_type: UserSource["source_type"]
  source_identifier: string
}

// ============================================
// Newsletters
// ============================================

export interface Newsletter {
  id: string
  edition_date: string
  status: "draft" | "pending_review" | "approved" | "scheduled" | "sending" | "sent" | "failed"
  subject_line: string | null
  subject_line_b: string | null
  day_tagline: string | null
  send_count: number
  created_at: string
  scheduled_at: string | null
  sent_at: string | null
}

export interface NewsletterInsert {
  edition_date: string
  status?: Newsletter["status"]
  subject_line?: string | null
  subject_line_b?: string | null
  day_tagline?: string | null
}

// ============================================
// Newsletter Sections
// ============================================

export interface NewsletterSection {
  id: string
  newsletter_id: string
  section_category: "self_improvement" | "business" | "news" | "talking_point" | "poll"
  section_type: string
  section_label: string | null
  section_emoji: string | null
  content_json: Record<string, unknown>
  display_order: number
  ai_generated: boolean
  ai_model: string | null
  ai_confidence: number | null
  approved: boolean
  approved_by: string | null
  approved_at: string | null
  created_at: string
  updated_at: string
}

export interface NewsletterSectionInsert {
  newsletter_id: string
  section_category: NewsletterSection["section_category"]
  section_type: string
  section_label?: string | null
  section_emoji?: string | null
  content_json: Record<string, unknown>
  display_order?: number
  ai_generated?: boolean
  ai_model?: string | null
  ai_confidence?: number | null
  approved?: boolean
}

// Section content shapes
export interface SelfImprovementContent {
  heading: string
  body: string
  action_item: string
}

export interface BusinessContent {
  heading: string
  body: string
  strategic_lens: string
}

export interface NewsContent {
  headlines: Array<{ text: string; url?: string }>
}

export interface TalkingPointContent {
  quote: string
  application: string
}

export interface PollContent {
  question: string
  options: string[]
}

// ============================================
// Email Events
// ============================================

export interface EmailEvent {
  id: string
  user_id: string
  newsletter_id: string | null
  event_type: "sent" | "delivered" | "opened" | "clicked" | "bounced" | "complained" | "unsubscribed"
  section_id: string | null
  link_url: string | null
  resend_event_id: string | null
  metadata: Record<string, unknown>
  created_at: string
}

export interface EmailEventInsert {
  user_id: string
  newsletter_id?: string | null
  event_type: EmailEvent["event_type"]
  section_id?: string | null
  link_url?: string | null
  resend_event_id?: string | null
  metadata?: Record<string, unknown>
}

// ============================================
// Poll Responses
// ============================================

export interface PollResponse {
  id: string
  user_id: string
  newsletter_id: string
  question: string
  response: string
  created_at: string
}

// ============================================
// Referrals
// ============================================

export interface Referral {
  id: string
  referrer_id: string
  referred_id: string
  status: "pending" | "confirmed"
  reward_tier_reached: number | null
  created_at: string
  confirmed_at: string | null
}

// ============================================
// Bookmarks
// ============================================

export interface Bookmark {
  id: string
  user_id: string
  newsletter_id: string
  section_id: string | null
  tags: string[]
  note: string | null
  created_at: string
}

// ============================================
// Feedback
// ============================================

export interface Feedback {
  id: string
  user_id: string
  newsletter_id: string | null
  section_id: string | null
  rating: "up" | "down" | null
  more_or_less: "more" | "less" | "same" | null
  comment: string | null
  created_at: string
}

// ============================================
// Content Sources (admin)
// ============================================

export interface ContentSource {
  id: string
  name: string
  source_type: "rss" | "twitter" | "reddit" | "news_api" | "podcast" | "youtube"
  source_url: string | null
  source_config: Record<string, unknown>
  topic_tags: string[]
  quality_score: number
  active: boolean
  last_fetched_at: string | null
  created_at: string
}

// ============================================
// Curated Content
// ============================================

export interface CuratedContent {
  id: string
  source_id: string | null
  title: string | null
  summary: string | null
  full_text: string | null
  original_url: string | null
  topic_tags: string[]
  ai_relevance_score: number | null
  used_in_newsletter_id: string | null
  fetched_date: string
  created_at: string
}
