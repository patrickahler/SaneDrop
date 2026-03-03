import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("u")
  const question = searchParams.get("q")
  const answer = searchParams.get("a")

  if (!userId || !question || !answer) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  const supabase = createAdminClient()

  // Find the latest newsletter for this user
  const { data: latestEvent } = await supabase
    .from("email_events")
    .select("newsletter_id")
    .eq("user_id", userId)
    .eq("event_type", "sent")
    .order("created_at", { ascending: false })
    .limit(1)
    .single()

  if (latestEvent?.newsletter_id) {
    // Insert poll response (upsert — one per user per newsletter)
    await supabase.from("poll_responses").upsert(
      {
        user_id: userId,
        newsletter_id: latestEvent.newsletter_id,
        question: decodeURIComponent(question),
        response: decodeURIComponent(answer),
      },
      { onConflict: "user_id,newsletter_id" }
    )
  }

  // Redirect to a thank you or the dashboard
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  return NextResponse.redirect(`${appUrl}/dashboard?poll=thanks`)
}
