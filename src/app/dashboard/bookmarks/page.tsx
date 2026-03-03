import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { formatDate } from "@/lib/utils"
import { Bookmark, Mail } from "lucide-react"

export const metadata = {
  title: "Bookmarks | SaneDrop",
}

export default async function BookmarksPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select(`
      id,
      created_at,
      tags,
      note,
      newsletter_id,
      section_id,
      newsletters (
        id,
        edition_date,
        subject_line,
        day_tagline
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bookmarks</h1>
        <p className="mt-1 text-gray-500">
          Your saved newsletter sections and editions.
        </p>
      </div>

      {!bookmarks || bookmarks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <Bookmark className="h-7 w-7 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            No bookmarks yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            When you bookmark a section from your newsletter, it will appear
            here for easy reference.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarks.map((bookmark) => {
            const newsletter = bookmark.newsletters as unknown as {
              id: string
              edition_date: string
              subject_line: string | null
              day_tagline: string | null
            } | null

            return (
              <div
                key={bookmark.id}
                className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-gray-300"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50">
                  <Mail className="h-5 w-5 text-teal-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">
                    {newsletter?.subject_line ||
                      (newsletter?.edition_date
                        ? formatDate(newsletter.edition_date)
                        : "Saved section")}
                  </p>
                  {newsletter?.day_tagline && (
                    <p className="mt-0.5 text-sm text-gray-500">
                      {newsletter.day_tagline}
                    </p>
                  )}
                  {bookmark.note && (
                    <p className="mt-1 text-sm italic text-gray-400">
                      &ldquo;{bookmark.note}&rdquo;
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-2">
                    <p className="text-xs text-gray-400">
                      Saved {formatDate(bookmark.created_at)}
                    </p>
                    {bookmark.tags && bookmark.tags.length > 0 && (
                      <div className="flex gap-1">
                        {bookmark.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
