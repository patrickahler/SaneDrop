import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { sendEmail } from "@/lib/resend/send"
import { resolveSubscriberEmail } from "@/lib/email/resolve"
import { DailyDrop } from "@/components/email/DailyDrop"
import { DELIVERY_TIME_HOURS } from "@/lib/constants"
import { createElement } from "react"

export async function GET(request: Request) {
  // Verify cron secret
  const authHeader = request.headers.get("authorization")
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const supabase = createAdminClient()
  const now = new Date()
  const today = now.toISOString().split("T")[0]

  try {
    // Find today's approved newsletter
    const { data: newsletter } = await supabase
      .from("newsletters")
      .select("*")
      .eq("edition_date", today)
      .in("status", ["approved", "scheduled"])
      .single()

    if (!newsletter) {
      return NextResponse.json({ message: "No approved newsletter for today", sent: 0 })
    }

    // Fetch newsletter sections
    const { data: sections } = await supabase
      .from("newsletter_sections")
      .select("*")
      .eq("newsletter_id", newsletter.id)
      .eq("approved", true)
      .order("display_order")

    if (!sections || sections.length === 0) {
      return NextResponse.json({ message: "No approved sections", sent: 0 })
    }

    // Find subscribers whose delivery time matches current UTC hour
    // We need to find subscribers where their local hour matches their delivery_time
    const { data: subscribers } = await supabase
      .from("profiles")
      .select("id, email, first_name, delivery_time, timezone, referral_code")
      .eq("status", "active")
      .eq("vacation_mode", false)

    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ message: "No active subscribers", sent: 0 })
    }

    // Filter subscribers whose local time matches their delivery preference
    const currentUtcHour = now.getUTCHours()
    const eligibleSubscribers = subscribers.filter((sub) => {
      const targetHour = DELIVERY_TIME_HOURS[sub.delivery_time] ?? 7
      try {
        // Get current hour in subscriber's timezone
        const localHour = parseInt(
          new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            hour12: false,
            timeZone: sub.timezone,
          }).format(now)
        )
        return localHour === targetHour
      } catch {
        // Invalid timezone — fall back to UTC comparison
        return currentUtcHour === targetHour
      }
    })

    if (eligibleSubscribers.length === 0) {
      return NextResponse.json({ message: "No subscribers due for delivery this hour", sent: 0 })
    }

    let sentCount = 0
    const errors: string[] = []

    for (const subscriber of eligibleSubscribers) {
      try {
        // Check if already sent today (prevent double-send)
        const { count } = await supabase
          .from("email_events")
          .select("*", { count: "exact", head: true })
          .eq("user_id", subscriber.id)
          .eq("newsletter_id", newsletter.id)
          .eq("event_type", "sent")

        if (count && count > 0) continue

        // Resolve subscriber-specific email content
        const emailProps = await resolveSubscriberEmail(
          subscriber.id,
          sections,
          now
        )

        if (!emailProps) continue

        // Send email
        const result = await sendEmail({
          to: subscriber.email,
          subject: newsletter.subject_line || `Your SaneDrop — ${newsletter.day_tagline || "Daily Digest"}`,
          template: createElement(DailyDrop, emailProps),
          tags: [
            { name: "newsletter_id", value: newsletter.id },
            { name: "user_id", value: subscriber.id },
          ],
        })

        // Log sent event
        await supabase.from("email_events").insert({
          user_id: subscriber.id,
          newsletter_id: newsletter.id,
          event_type: "sent",
          resend_event_id: result?.id || null,
        })

        sentCount++
      } catch (err) {
        errors.push(`${subscriber.email}: ${err instanceof Error ? err.message : "Unknown error"}`)
      }
    }

    // Update newsletter status and send count
    await supabase
      .from("newsletters")
      .update({
        status: "sent",
        send_count: (newsletter.send_count || 0) + sentCount,
        sent_at: new Date().toISOString(),
      })
      .eq("id", newsletter.id)

    return NextResponse.json({
      sent: sentCount,
      eligible: eligibleSubscribers.length,
      errors: errors.length > 0 ? errors : undefined,
    })
  } catch (error) {
    console.error("Cron send error:", error)
    return NextResponse.json(
      { error: "Send pipeline failed" },
      { status: 500 }
    )
  }
}
