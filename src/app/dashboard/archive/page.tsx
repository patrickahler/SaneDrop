import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { formatDate } from "@/lib/utils"
import { Archive, Mail } from "lucide-react"

export const metadata = {
  title: "Archive | SaneDrop",
}

export default async function ArchivePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Fetch email events with their associated newsletter data
  const { data: emailEvents } = await supabase
    .from("email_events")
    .select(`
      id,
      created_at,
      newsletter_id,
      newsletters (
        id,
        edition_date,
        day_tagline,
        subject_line
      )
    `)
    .eq("user_id", user.id)
    .eq("event_type", "sent")
    .order("created_at", { ascending: false })

  // Deduplicate by newsletter_id so each edition appears once
  const seenNewsletters = new Set<string>()
  const editions = (emailEvents ?? []).filter((event) => {
    if (!event.newsletter_id) return false
    if (seenNewsletters.has(event.newsletter_id)) return false
    seenNewsletters.add(event.newsletter_id)
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Archive</h1>
        <p className="mt-1 text-gray-500">
          Browse your past SaneDrop editions.
        </p>
      </div>

      {editions.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <Archive className="h-7 w-7 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            No editions yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Your past newsletter editions will show up here once you start
            receiving your daily SaneDrop.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {editions.map((event) => {
            const newsletter = event.newsletters as unknown as {
              id: string
              edition_date: string
              day_tagline: string | null
              subject_line: string | null
            } | null

            return (
              <div
                key={event.id}
                className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-gray-300"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50">
                  <Mail className="h-5 w-5 text-teal-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">
                    {newsletter?.subject_line ||
                      formatDate(newsletter?.edition_date || event.created_at)}
                  </p>
                  {newsletter?.day_tagline && (
                    <p className="mt-0.5 text-sm text-gray-500">
                      {newsletter.day_tagline}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDate(newsletter?.edition_date || event.created_at)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
