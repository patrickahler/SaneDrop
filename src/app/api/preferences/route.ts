import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

interface RolePayload {
  role_type: string
  active: boolean
  config: Record<string, unknown>
}

interface BusinessPayload {
  id?: string
  business_name: string
  user_role_title?: string
  industry: string
  business_type: string
  stage: string
  challenges: string[]
  description?: string
}

interface NewsPrefPayload {
  category: string
  active: boolean
  priority: number
  sub_config: Record<string, unknown>
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const {
      basics,
      roles,
      businesses,
      content_angle,
      coaching_tone,
      news_preferences,
      style,
    } = body as {
      basics: {
        first_name: string
        timezone: string
        delivery_time: string
        frequency: string
        reading_length: string
        vacation_mode: boolean
      }
      roles: RolePayload[]
      businesses: BusinessPayload[]
      content_angle: string
      coaching_tone: string
      news_preferences: NewsPrefPayload[]
      style: {
        overall_tone: string
        motivation_style: string
        political_leaning: string
      }
    }

    // 1. Update profile basics + style
    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        first_name: basics.first_name,
        timezone: basics.timezone,
        delivery_time: basics.delivery_time,
        frequency: basics.frequency,
        reading_length: basics.reading_length,
        vacation_mode: basics.vacation_mode,
        overall_tone: style.overall_tone,
        motivation_style: style.motivation_style,
        political_leaning: style.political_leaning || "none",
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    if (profileError) throw profileError

    // 2. Update roles
    const activeRoleTypes = roles.filter((r) => r.active).map((r) => r.role_type)

    // Delete roles not in new list
    if (activeRoleTypes.length > 0) {
      await supabase
        .from("user_roles")
        .delete()
        .eq("user_id", user.id)
        .not("role_type", "in", `(${activeRoleTypes.join(",")})`)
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

    // 3. Update businesses
    await supabase.from("user_businesses").delete().eq("user_id", user.id)

    for (let i = 0; i < businesses.length; i++) {
      const biz = businesses[i]
      if (!biz.business_name.trim()) continue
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

    // 4. Update news preferences
    await supabase.from("user_news_prefs").delete().eq("user_id", user.id)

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

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Preferences update error:", error)
    return NextResponse.json(
      { error: "Failed to save preferences" },
      { status: 500 }
    )
  }
}
