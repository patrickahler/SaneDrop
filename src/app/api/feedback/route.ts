import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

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
    const { comment, newsletter_id, section_id, rating, more_or_less } = body as {
      comment?: string
      newsletter_id?: string
      section_id?: string
      rating?: "up" | "down"
      more_or_less?: "more" | "less" | "same"
    }

    if (!comment?.trim() && !rating) {
      return NextResponse.json(
        { error: "Comment or rating is required" },
        { status: 400 }
      )
    }

    const { error } = await supabase.from("feedback").insert({
      user_id: user.id,
      newsletter_id: newsletter_id || null,
      section_id: section_id || null,
      rating: rating || null,
      more_or_less: more_or_less || null,
      comment: comment?.trim() || null,
    })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Feedback submission error:", error)
    return NextResponse.json(
      { error: "Failed to submit feedback" },
      { status: 500 }
    )
  }
}
