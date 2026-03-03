import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

interface ResendWebhookEvent {
  type: string
  data: {
    email_id: string
    to: string[]
    tags?: Array<{ name: string; value: string }>
    click?: { link: string }
  }
  created_at: string
}

export async function POST(request: Request) {
  // Verify webhook signature (Resend uses svix)
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET
  if (webhookSecret) {
    const svixId = request.headers.get("svix-id")
    const svixTimestamp = request.headers.get("svix-timestamp")
    const svixSignature = request.headers.get("svix-signature")

    if (!svixId || !svixTimestamp || !svixSignature) {
      return NextResponse.json({ error: "Missing webhook headers" }, { status: 401 })
    }
    // Note: Full svix verification would use the svix library.
    // For MVP, we check headers exist. Production should verify signatures.
  }

  const event: ResendWebhookEvent = await request.json()
  const supabase = createAdminClient()

  // Extract user_id and newsletter_id from tags
  const tags = event.data.tags || []
  const userId = tags.find((t) => t.name === "user_id")?.value
  const newsletterId = tags.find((t) => t.name === "newsletter_id")?.value

  if (!userId) {
    return NextResponse.json({ message: "No user_id tag, skipping" })
  }

  // Map Resend event types to our event types
  const eventTypeMap: Record<string, string> = {
    "email.sent": "sent",
    "email.delivered": "delivered",
    "email.opened": "opened",
    "email.clicked": "clicked",
    "email.bounced": "bounced",
    "email.complained": "complained",
  }

  const eventType = eventTypeMap[event.type]
  if (!eventType) {
    return NextResponse.json({ message: "Unhandled event type" })
  }

  try {
    // Deduplicate by resend_event_id
    const { count } = await supabase
      .from("email_events")
      .select("*", { count: "exact", head: true })
      .eq("resend_event_id", event.data.email_id)
      .eq("event_type", eventType)

    if (count && count > 0) {
      return NextResponse.json({ message: "Duplicate event, skipping" })
    }

    // Insert event
    await supabase.from("email_events").insert({
      user_id: userId,
      newsletter_id: newsletterId || null,
      event_type: eventType,
      link_url: event.data.click?.link || null,
      resend_event_id: event.data.email_id,
      metadata: { raw_type: event.type },
    })

    // Handle specific event types
    if (eventType === "opened") {
      // Update streak
      const { data: profile } = await supabase
        .from("profiles")
        .select("streak_count, longest_streak")
        .eq("id", userId)
        .single()

      if (profile) {
        const newStreak = (profile.streak_count || 0) + 1
        const longestStreak = Math.max(newStreak, profile.longest_streak || 0)

        await supabase
          .from("profiles")
          .update({
            streak_count: newStreak,
            longest_streak: longestStreak,
          })
          .eq("id", userId)
      }
    }

    if (eventType === "bounced") {
      await supabase
        .from("profiles")
        .update({ status: "bounced" })
        .eq("id", userId)
    }

    return NextResponse.json({ success: true, event_type: eventType })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    )
  }
}
