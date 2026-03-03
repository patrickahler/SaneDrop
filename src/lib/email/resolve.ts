import { createAdminClient } from "@/lib/supabase/admin"
import { getAppUrl, getDayTagline, getReadingTimeLabel } from "@/lib/utils"
import { ROLE_TYPES, NEWS_CATEGORIES, INDUSTRIES } from "@/lib/constants"
import type { DailyDropProps, EmailSection } from "@/types/newsletter"
import type { NewsletterSection } from "@/types/database"

/**
 * Resolves all subscriber-specific data and newsletter sections into
 * a fully hydrated DailyDropProps object ready for template rendering.
 *
 * This is the plug-in point where Phase 2 AI generation will replace
 * manual newsletter content with per-user generated content.
 */
export async function resolveSubscriberEmail(
  userId: string,
  newsletterSections: NewsletterSection[],
  editionDate: Date
): Promise<DailyDropProps | null> {
  const supabase = createAdminClient()

  // Fetch subscriber profile + preferences
  const [profileRes, rolesRes, businessesRes, newsPrefsRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).single(),
    supabase.from("user_roles").select("*").eq("user_id", userId).eq("active", true).order("display_order"),
    supabase.from("user_businesses").select("*").eq("user_id", userId).eq("active", true).order("display_order"),
    supabase.from("user_news_prefs").select("*").eq("user_id", userId).eq("active", true).order("priority"),
  ])

  const profile = profileRes.data
  if (!profile) return null

  const appUrl = getAppUrl()

  // Build sections array from newsletter content matched to subscriber's preferences
  const sections: EmailSection[] = []

  // Self-improvement sections — match subscriber's active roles
  const activeRoleTypes = (rolesRes.data || []).map((r) => r.role_type)
  const selfImprovementSections = newsletterSections.filter(
    (s) => s.section_category === "self_improvement" && activeRoleTypes.includes(s.section_type)
  )
  for (const section of selfImprovementSections) {
    const roleType = ROLE_TYPES.find((r) => r.value === section.section_type)
    const content = section.content_json as { heading: string; body: string; action_item: string }
    sections.push({
      type: "self_improvement",
      roleType: section.section_type,
      roleLabel: section.section_label || roleType?.label || section.section_type,
      roleEmoji: section.section_emoji || roleType?.emoji || "",
      heading: content.heading || "",
      body: content.body || "",
      actionItem: content.action_item || "",
    })
  }

  // Business sections — match subscriber's businesses by industry/type
  const businesses = businessesRes.data || []
  const businessSections = newsletterSections.filter(
    (s) => s.section_category === "business" && s.section_type === "biz_specific"
  )
  for (const biz of businesses) {
    // Find a section matching this business's industry
    const matchingSection = businessSections.find(
      (s) => {
        const meta = s.content_json as { target_industry?: string }
        return meta.target_industry === biz.industry
      }
    ) || businessSections[0] // fallback to first available

    if (matchingSection) {
      const content = matchingSection.content_json as { heading: string; body: string; strategic_lens: string }
      const industryLabel = INDUSTRIES.find((i) => i.value === biz.industry)?.label || biz.industry
      sections.push({
        type: "business",
        businessName: biz.business_name,
        industry: industryLabel,
        emoji: matchingSection.section_emoji || "💼",
        heading: content.heading || content.strategic_lens || "",
        body: content.body || "",
      })
    }
  }

  // Industry shift section
  const industryShift = newsletterSections.find(
    (s) => s.section_type === "industry_shift"
  )
  if (industryShift && businesses.length > 0) {
    const content = industryShift.content_json as { heading: string; body: string }
    sections.push({
      type: "industry_shift",
      industries: businesses.map((b) => INDUSTRIES.find((i) => i.value === b.industry)?.label || b.industry),
      emoji: industryShift.section_emoji || "🚀",
      heading: content.heading || "",
      body: content.body || "",
    })
  }

  // News sections — match subscriber's active news categories
  const activeNewsCategories = (newsPrefsRes.data || []).map((n) => n.category)
  const newsSections = newsletterSections.filter(
    (s) => s.section_category === "news" && activeNewsCategories.includes(s.section_type)
  )
  for (const section of newsSections) {
    const newsCategory = NEWS_CATEGORIES.find((n) => n.value === section.section_type)
    const content = section.content_json as { headlines: Array<{ text: string; url?: string }> }
    sections.push({
      type: "news",
      categoryName: section.section_label || newsCategory?.label || section.section_type,
      emoji: section.section_emoji || newsCategory?.emoji || "",
      headlines: content.headlines || [],
    })
  }

  // Talking point
  const talkingPoint = newsletterSections.find(
    (s) => s.section_category === "talking_point"
  )
  if (talkingPoint) {
    const content = talkingPoint.content_json as { quote: string; application: string }
    sections.push({
      type: "talking_point",
      emoji: talkingPoint.section_emoji || "🗣️",
      quote: content.quote || "",
      application: content.application || "",
    })
  }

  // Poll
  const poll = newsletterSections.find(
    (s) => s.section_category === "poll"
  )
  if (poll) {
    const content = poll.content_json as { question: string; options: string[] }
    sections.push({
      type: "poll",
      question: content.question || "",
      options: (content.options || []).map((opt, idx) => ({
        label: opt,
        url: `${appUrl}/api/poll?u=${userId}&q=${encodeURIComponent(content.question)}&a=${encodeURIComponent(opt)}&idx=${idx}`,
      })),
    })
  }

  return {
    subscriberName: profile.first_name || "there",
    editionDate: editionDate.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    readingLength: getReadingTimeLabel(profile.reading_length),
    dayTagline: getDayTagline(editionDate),
    sections,
    referralUrl: `${appUrl}/refer/${profile.referral_code}`,
    referralCount: 0, // will be computed from referrals table
    unsubscribeUrl: `${appUrl}/dashboard/preferences`,
    preferencesUrl: `${appUrl}/dashboard/preferences`,
    webVersionUrl: `${appUrl}/dashboard`,
  }
}
