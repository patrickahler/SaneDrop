import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const adminIds = (process.env.ADMIN_USER_IDS || "").split(",")
  if (!adminIds.includes(user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  const admin = createAdminClient()

  const { data, error } = await admin
    .from("newsletter_sections")
    .insert({
      newsletter_id: body.newsletter_id,
      section_category: body.section_category,
      section_type: body.section_type,
      section_label: body.section_label || null,
      section_emoji: body.section_emoji || null,
      content_json: body.content_json,
      display_order: body.display_order || 0,
      ai_generated: false,
      approved: body.approved ?? false,
      approved_by: body.approved ? user.id : null,
      approved_at: body.approved ? new Date().toISOString() : null,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const adminIds = (process.env.ADMIN_USER_IDS || "").split(",")
  if (!adminIds.includes(user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  const admin = createAdminClient()

  const updateData: Record<string, unknown> = {}
  if (body.section_label !== undefined) updateData.section_label = body.section_label
  if (body.section_emoji !== undefined) updateData.section_emoji = body.section_emoji
  if (body.content_json !== undefined) updateData.content_json = body.content_json
  if (body.display_order !== undefined) updateData.display_order = body.display_order
  if (body.approved !== undefined) {
    updateData.approved = body.approved
    updateData.approved_by = body.approved ? user.id : null
    updateData.approved_at = body.approved ? new Date().toISOString() : null
  }

  const { data, error } = await admin
    .from("newsletter_sections")
    .update(updateData)
    .eq("id", body.id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function DELETE(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const adminIds = (process.env.ADMIN_USER_IDS || "").split(",")
  if (!adminIds.includes(user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

  const admin = createAdminClient()
  const { error } = await admin
    .from("newsletter_sections")
    .delete()
    .eq("id", id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
