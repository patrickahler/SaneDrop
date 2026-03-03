// ============================================
// Brand
// ============================================
export const BRAND = {
  name: "SaneDrop",
  tagline: "Your daily dose of sanity.",
  domain: "sanedrop.com",
  fromEmail: "drop@sanedrop.com",
  colors: {
    teal: "#0D9488",
    tealLight: "#14B8A6",
    tealDark: "#0F766E",
    amber: "#D97706",
    amberLight: "#F59E0B",
  },
} as const

// ============================================
// Delivery Options
// ============================================
export const DELIVERY_TIMES = [
  { value: "early_bird", label: "Early bird (5-6 AM)" },
  { value: "morning", label: "Morning (7-8 AM)" },
  { value: "midday", label: "Midday (11 AM-12 PM)" },
  { value: "evening", label: "Evening (6-7 PM)" },
] as const

export const DELIVERY_TIME_HOURS: Record<string, number> = {
  early_bird: 5,
  morning: 7,
  midday: 11,
  evening: 18,
}

export const FREQUENCIES = [
  { value: "daily", label: "Daily" },
  { value: "weekdays", label: "Weekdays only (Mon-Fri)" },
  { value: "weekly", label: "Weekly digest (Sunday morning)" },
] as const

export const READING_LENGTHS = [
  { value: "2min", label: "2 min — just the essentials" },
  { value: "3min", label: "3 min — the sweet spot" },
  { value: "5min", label: "5 min — give me depth" },
] as const

// ============================================
// Life Roles (Step 2)
// ============================================
export const ROLE_TYPES = [
  { value: "parent", label: "Parent", emoji: "👨‍👦" },
  { value: "spouse", label: "Spouse/Partner", emoji: "💍" },
  { value: "health", label: "Health & Body", emoji: "🧠" },
  { value: "spiritual", label: "Spiritual / Faith", emoji: "✝️" },
  { value: "growth", label: "Personal Growth", emoji: "🌱" },
  { value: "hobbyist", label: "Hobbyist", emoji: "🎯" },
] as const

export const PARENTING_STYLES = [
  { value: "structured", label: "Structured & disciplined" },
  { value: "gentle", label: "Gentle & empathetic" },
  { value: "stoic", label: "Stoic & resilient" },
  { value: "faith_based", label: "Faith-based" },
] as const

export const RELATIONSHIP_FOCUS = [
  { value: "connection", label: "Deeper connection" },
  { value: "communication", label: "Better communication" },
  { value: "friction", label: "Reducing daily friction" },
  { value: "romance", label: "Romance & intentionality" },
  { value: "coparenting", label: "Co-parenting alignment" },
] as const

export const HEALTH_GOALS = [
  { value: "longevity", label: "Longevity & aging well" },
  { value: "weight", label: "Weight management" },
  { value: "strength", label: "Strength & muscle" },
  { value: "mobility", label: "Mobility & flexibility" },
  { value: "mental", label: "Mental health & stress" },
  { value: "energy", label: "Energy & sleep" },
  { value: "conditions", label: "Specific conditions" },
] as const

export const FITNESS_LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const

export const FAITH_TRADITIONS = [
  { value: "sda", label: "Seventh-day Adventist" },
  { value: "protestant", label: "Protestant" },
  { value: "catholic", label: "Catholic" },
  { value: "orthodox", label: "Orthodox" },
  { value: "jewish", label: "Jewish" },
  { value: "muslim", label: "Muslim" },
  { value: "buddhist", label: "Buddhist" },
  { value: "hindu", label: "Hindu" },
  { value: "secular", label: "Secular/Philosophical" },
  { value: "spiritual", label: "Spiritual but not religious" },
  { value: "other", label: "Other" },
] as const

export const SPIRITUAL_CONTENT_STYLES = [
  { value: "scripture_devotional", label: "Scripture + devotional" },
  { value: "philosophical", label: "Philosophical reflection" },
  { value: "mindfulness", label: "Mindfulness & presence" },
  { value: "motivational_spiritual", label: "Motivational with spiritual themes" },
] as const

export const GROWTH_FOCUS_AREAS = [
  { value: "discipline", label: "Discipline & follow-through" },
  { value: "focus", label: "Focus & deep work" },
  { value: "organization", label: "Organization & systems" },
  { value: "confidence", label: "Confidence & presence" },
  { value: "emotional", label: "Emotional regulation" },
  { value: "habits", label: "Habit formation" },
  { value: "decisions", label: "Decision-making" },
] as const

// ============================================
// Business (Step 3)
// ============================================
export const INDUSTRIES = [
  { value: "ecommerce", label: "E-commerce" },
  { value: "hospitality", label: "Hospitality & Hotels" },
  { value: "saas", label: "SaaS" },
  { value: "healthcare", label: "Healthcare" },
  { value: "real_estate", label: "Real Estate" },
  { value: "consulting", label: "Consulting" },
  { value: "agency", label: "Agency" },
  { value: "finance", label: "Finance" },
  { value: "fitness", label: "Fitness & Wellness" },
  { value: "food", label: "Food & Beverage" },
  { value: "education", label: "Education" },
  { value: "nonprofit", label: "Non-profit" },
  { value: "other", label: "Other" },
] as const

export const BUSINESS_TYPES = [
  { value: "dtc", label: "DTC" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "amazon_fba", label: "Amazon FBA" },
  { value: "b2b", label: "B2B Services" },
  { value: "hotels", label: "Hotels & Resorts" },
  { value: "agency", label: "Agency" },
  { value: "saas", label: "SaaS" },
  { value: "brick_mortar", label: "Brick & Mortar" },
  { value: "marketplace", label: "Marketplace" },
  { value: "creator", label: "Creator" },
  { value: "other", label: "Other" },
] as const

export const BUSINESS_STAGES = [
  { value: "pre_revenue", label: "Pre-revenue / Idea" },
  { value: "early", label: "Early ($0-500K)" },
  { value: "growth", label: "Growth ($500K-5M)" },
  { value: "scale", label: "Scale ($5M+)" },
] as const

export const BUSINESS_CHALLENGES = [
  { value: "revenue", label: "Revenue growth" },
  { value: "acquisition", label: "Customer acquisition" },
  { value: "retention", label: "Retention & LTV" },
  { value: "operations", label: "Operations & systems" },
  { value: "hiring", label: "Hiring & team" },
  { value: "cashflow", label: "Cash flow" },
  { value: "marketing", label: "Marketing & brand" },
  { value: "product", label: "Product development" },
  { value: "strategy", label: "Strategic direction" },
  { value: "tech", label: "Tech & automation" },
] as const

export const CONTENT_ANGLES = [
  { value: "strategic", label: "Strategic thinking" },
  { value: "tactical", label: "Tactical execution" },
  { value: "leadership", label: "Leadership & management" },
  { value: "sales", label: "Sales & revenue" },
  { value: "marketing", label: "Marketing & growth" },
  { value: "operations", label: "Operations & efficiency" },
] as const

export const COACHING_TONES = [
  { value: "coach_hard", label: "Coach me hard — direct and blunt" },
  { value: "strategic_advisor", label: "Strategic advisor — analytical and measured" },
  { value: "peer_brainstorm", label: "Peer brainstorm — collaborative and exploratory" },
] as const

// ============================================
// News Categories (Step 4)
// ============================================
export const NEWS_CATEGORIES = [
  { value: "financial", label: "Money & Markets", emoji: "💵" },
  { value: "world", label: "World News", emoji: "🌍" },
  { value: "national", label: "United States", emoji: "🇺🇸" },
  { value: "regional", label: "Regional / Local", emoji: "🌺" },
  { value: "industry", label: "Industry News", emoji: "🚀" },
  { value: "tech", label: "AI & Technology", emoji: "🤖" },
  { value: "science", label: "Science & Health", emoji: "🔬" },
] as const

export const FINANCIAL_FOCUS = [
  { value: "stocks", label: "Stocks & equities" },
  { value: "crypto", label: "Crypto" },
  { value: "real_estate", label: "Real estate" },
  { value: "macro", label: "Macro & economy" },
  { value: "all", label: "All of the above" },
] as const

export const WORLD_REGIONS = [
  { value: "asia_pacific", label: "Asia-Pacific" },
  { value: "europe", label: "Europe" },
  { value: "middle_east", label: "Middle East" },
  { value: "latin_america", label: "Latin America" },
  { value: "africa", label: "Africa" },
] as const

export const US_LENS = [
  { value: "business", label: "Business & economic impact" },
  { value: "policy", label: "Policy & regulation" },
  { value: "broad", label: "Broad coverage" },
] as const

export const TECH_FOCUS = [
  { value: "business_apps", label: "Business applications" },
  { value: "disruption", label: "Industry disruption" },
  { value: "technical", label: "Technical developments" },
  { value: "all", label: "All" },
] as const

// ============================================
// Tone & Style (Step 5)
// ============================================
export const OVERALL_TONES = [
  { value: "direct", label: "Direct and efficient — no hand-holding" },
  { value: "warm", label: "Warm and encouraging — supportive energy" },
  { value: "philosophical", label: "Philosophical and reflective — make me think" },
] as const

export const MOTIVATION_STYLES = [
  { value: "tough_love", label: "Tough love — push me" },
  { value: "encouraging", label: "Encouraging — build me up" },
  { value: "stoic", label: "Stoic — timeless principles" },
  { value: "faith_driven", label: "Faith-driven — align me with purpose" },
] as const

export const POLITICAL_PERSPECTIVES = [
  { value: "conservative", label: "Conservative" },
  { value: "liberal", label: "Liberal" },
  { value: "moderate", label: "Moderate" },
  { value: "none", label: "Keep politics out of my email" },
] as const

// ============================================
// Referral Tiers
// ============================================
export const REFERRAL_TIERS = [
  { count: 1, label: "Deep Drop", description: "Exclusive weekly deep-dive bonus edition" },
  { count: 3, label: "Custom Pillar", description: "Unlock a custom content section" },
  { count: 5, label: "SaneDrop Merch", description: "SaneDrop sticker pack" },
  { count: 10, label: "Premium Month", description: "1 month premium free" },
  { count: 25, label: "Lifetime Premium", description: "Lifetime premium access" },
] as const

// ============================================
// Newsletter Section Types
// ============================================
export const SECTION_CATEGORIES = [
  "self_improvement",
  "business",
  "news",
  "talking_point",
  "poll",
] as const

export const SECTION_TYPES = [
  "parent",
  "spouse",
  "health",
  "spiritual",
  "growth",
  "biz_specific",
  "industry_shift",
  "financial",
  "world",
  "national",
  "regional",
  "industry",
  "tech",
  "science",
  "catalyst",
  "poll",
] as const

// ============================================
// Profile Status
// ============================================
export const PROFILE_STATUSES = [
  "onboarding",
  "active",
  "paused",
  "churned",
  "bounced",
] as const

export const NEWSLETTER_STATUSES = [
  "draft",
  "pending_review",
  "approved",
  "scheduled",
  "sending",
  "sent",
  "failed",
] as const
