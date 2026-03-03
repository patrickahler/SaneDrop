import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  // Check admin access
  const adminIds = (process.env.ADMIN_USER_IDS || "").split(",")
  if (!adminIds.includes(user.id)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const admin = createAdminClient()
  const { data, error } = await admin
    .from("newsletters")
    .select("*, newsletter_sections(*)")
    .order("edition_date", { ascending: false })
    .limit(50)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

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
    .from("newsletters")
    .insert({
      edition_date: body.edition_date,
      subject_line: body.subject_line || null,
      day_tagline: body.day_tagline || null,
      status: body.status || "draft",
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

  const { data, error } = await admin
    .from("newsletters")
    .update({
      subject_line: body.subject_line,
      day_tagline: body.day_tagline,
      status: body.status,
      scheduled_at: body.scheduled_at,
    })
    .eq("id", body.id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
