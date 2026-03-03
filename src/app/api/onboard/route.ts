import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { generateReferralCode } from "@/lib/utils"
import type { RoleEntry, BusinessEntry, NewsPreference } from "@/types/onboarding"

export async function POST(request: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { step, data } = body as { step: number; data: Record<string, unknown> }

  try {
    switch (step) {
      case 1: {
        // Basics — update profile
        const basics = data as {
          first_name: string
          timezone: string
          delivery_time: string
          frequency: string
          reading_length: string
        }
        const { error } = await supabase
          .from("profiles")
          .update({
            first_name: basics.first_name,
            timezone: basics.timezone,
            delivery_time: basics.delivery_time,
            frequency: basics.frequency,
            reading_length: basics.reading_length,
            onboarding_step: 2,
          })
          .eq("id", user.id)

        if (error) throw error
        break
      }

      case 2: {
        // Roles — upsert user_roles
        const { roles } = data as { roles: RoleEntry[] }

        // Delete roles not in the new list
        const activeTypes = roles.filter((r) => r.active).map((r) => r.role_type)
        if (activeTypes.length > 0) {
          await supabase
            .from("user_roles")
            .delete()
            .eq("user_id", user.id)
            .not("role_type", "in", `(${activeTypes.join(",")})`)
        } else {
          await supabase.from("user_roles").delete().eq("user_id", user.id)
        }

        // Upsert active roles
        for (let i = 0; i < roles.length; i++) {
          const role = roles[i]
          if (!role.active) continue
          await supabase.from("user_roles").upsert(
            {
              user_id: user.id,
              role_type: role.role_type,
              active: true,
              display_order: i,
              config: role.config,
            },
            { onConflict: "user_id,role_type" }
          )
        }

        await supabase
          .from("profiles")
          .update({ onboarding_step: 3 })
          .eq("id", user.id)
        break
      }

      case 3: {
        // Businesses — replace all
        const { businesses, content_angle, coaching_tone } = data as {
          businesses: BusinessEntry[]
          content_angle: string
          coaching_tone: string
        }

        // Delete existing businesses
        await supabase.from("user_businesses").delete().eq("user_id", user.id)

        // Insert new ones
        for (let i = 0; i < businesses.length; i++) {
          const biz = businesses[i]
          await supabase.from("user_businesses").insert({
            user_id: user.id,
            business_name: biz.business_name,
            user_role_title: biz.user_role_title || null,
            industry: biz.industry,
            business_type: biz.business_type,
            stage: biz.stage,
            challenges: biz.challenges,
            description: biz.description || null,
            content_angle,
            coaching_tone,
            display_order: i,
          })
        }

        await supabase
          .from("profiles")
          .update({ onboarding_step: 4 })
          .eq("id", user.id)
        break
      }

      case 4: {
        // News preferences
        const { news_preferences } = data as {
          news_preferences: NewsPreference[]
        }

        // Delete existing
        await supabase.from("user_news_prefs").delete().eq("user_id", user.id)

        // Insert active ones
        for (const pref of news_preferences) {
          if (!pref.active) continue
          await supabase.from("user_news_prefs").insert({
            user_id: user.id,
            category: pref.category,
            active: true,
            priority: pref.priority,
            sub_config: pref.sub_config,
          })
        }

        await supabase
          .from("profiles")
          .update({ onboarding_step: 5 })
          .eq("id", user.id)
        break
      }

      case 5: {
        // Tone & Style
        const style = data as {
          overall_tone: string
          motivation_style: string
          political_leaning?: string
          favorite_sources?: string[]
        }

        await supabase
          .from("profiles")
          .update({
            overall_tone: style.overall_tone,
            motivation_style: style.motivation_style,
            political_leaning: style.political_leaning || "none",
            onboarding_step: 6,
          })
          .eq("id", user.id)

        // Save favorite sources
        if (style.favorite_sources && style.favorite_sources.length > 0) {
          await supabase.from("user_sources").delete().eq("user_id", user.id)
          for (const source of style.favorite_sources) {
            if (!source.trim()) continue
            await supabase.from("user_sources").insert({
              user_id: user.id,
              source_type: "blog",
              source_identifier: source.trim(),
            })
          }
        }
        break
      }

      case 6: {
        // Complete onboarding
        const referralCode = generateReferralCode()

        await supabase
          .from("profiles")
          .update({
            status: "active",
            onboarding_completed_at: new Date().toISOString(),
            referral_code: referralCode,
            onboarding_step: 6,
          })
          .eq("id", user.id)

        // TODO: Send welcome email via Resend (Phase 1 — wire up in Step 6)

        return NextResponse.json({ success: true, referralCode })
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Onboard error:", error)
    return NextResponse.json(
      { error: "Failed to save onboarding data" },
      { status: 500 }
    )
  }
}

export async function GET() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Fetch all onboarding data
  const [profileRes, rolesRes, businessesRes, newsRes, sourcesRes] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase
        .from("user_roles")
        .select("*")
        .eq("user_id", user.id)
        .order("display_order"),
      supabase
        .from("user_businesses")
        .select("*")
        .eq("user_id", user.id)
        .order("display_order"),
      supabase
        .from("user_news_prefs")
        .select("*")
        .eq("user_id", user.id)
        .order("priority"),
      supabase
        .from("user_sources")
        .select("*")
        .eq("user_id", user.id),
    ])

  return NextResponse.json({
    profile: profileRes.data,
    roles: rolesRes.data || [],
    businesses: businessesRes.data || [],
    news_prefs: newsRes.data || [],
    sources: sourcesRes.data || [],
  })
}
