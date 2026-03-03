import { createAdminClient } from "@/lib/supabase/admin"
import { formatShortDate } from "@/lib/utils"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Profile, UserRole, UserBusiness, UserNewsPref, EmailEvent, Referral } from "@/types/database"

const STATUS_COLORS: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  paused: "bg-yellow-100 text-yellow-700",
  churned: "bg-red-100 text-red-700",
  bounced: "bg-gray-100 text-gray-700",
  onboarding: "bg-blue-100 text-blue-700",
}

export default async function SubscriberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const admin = createAdminClient()

  // Fetch profile
  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single()

  if (profileError || !profile) {
    notFound()
  }

  const p = profile as Profile

  // Fetch related data in parallel
  const [rolesRes, businessesRes, newsPrefsRes, eventsRes, referralsRes] =
    await Promise.all([
      admin
        .from("user_roles")
        .select("*")
        .eq("user_id", id)
        .order("display_order"),
      admin
        .from("user_businesses")
        .select("*")
        .eq("user_id", id)
        .order("display_order"),
      admin
        .from("user_news_prefs")
        .select("*")
        .eq("user_id", id)
        .order("priority"),
      admin
        .from("email_events")
        .select("*")
        .eq("user_id", id)
        .order("created_at", { ascending: false })
        .limit(20),
      admin
        .from("referrals")
        .select("*")
        .or(`referrer_id.eq.${id},referred_id.eq.${id}`)
        .order("created_at", { ascending: false }),
    ])

  const roles = (rolesRes.data ?? []) as UserRole[]
  const businesses = (businessesRes.data ?? []) as UserBusiness[]
  const newsPrefs = (newsPrefsRes.data ?? []) as UserNewsPref[]
  const events = (eventsRes.data ?? []) as EmailEvent[]
  const referrals = (referralsRes.data ?? []) as Referral[]

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/admin/subscribers"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-teal-700 mb-2"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to subscribers
        </Link>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">
            {p.first_name || "Unnamed"}
          </h1>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              STATUS_COLORS[p.status] || "bg-gray-100 text-gray-700"
            }`}
          >
            {p.status}
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-700 capitalize">
            {p.plan}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">{p.email}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">Profile</h2>
          <dl className="space-y-2 text-sm">
            <Row label="Timezone" value={p.timezone} />
            <Row label="Delivery Time" value={p.delivery_time} />
            <Row label="Frequency" value={p.frequency} />
            <Row label="Reading Length" value={p.reading_length} />
            <Row label="Overall Tone" value={p.overall_tone} />
            <Row label="Motivation Style" value={p.motivation_style} />
            <Row label="Political Leaning" value={p.political_leaning || "—"} />
            <Row label="Referral Code" value={p.referral_code} />
            <Row label="Referred By" value={p.referred_by || "—"} />
            <Row label="Streak" value={`${p.streak_count} (best: ${p.longest_streak})`} />
            <Row label="Vacation Mode" value={p.vacation_mode ? "Yes" : "No"} />
            <Row label="Onboarding Step" value={String(p.onboarding_step)} />
            <Row label="Joined" value={formatShortDate(p.created_at)} />
            <Row
              label="Onboarding Completed"
              value={
                p.onboarding_completed_at
                  ? formatShortDate(p.onboarding_completed_at)
                  : "—"
              }
            />
          </dl>
        </div>

        {/* Roles */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">
            Roles ({roles.length})
          </h2>
          {roles.length === 0 ? (
            <p className="text-sm text-gray-400">No roles configured.</p>
          ) : (
            <div className="space-y-3">
              {roles.map((role) => (
                <div
                  key={role.id}
                  className="border border-gray-100 rounded p-3"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm capitalize">
                      {role.role_type}
                    </span>
                    {!role.active && (
                      <span className="text-xs text-gray-400">(inactive)</span>
                    )}
                  </div>
                  <pre className="text-xs text-gray-500 bg-gray-50 p-2 rounded overflow-x-auto">
                    {JSON.stringify(role.config, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Businesses */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">
            Businesses ({businesses.length})
          </h2>
          {businesses.length === 0 ? (
            <p className="text-sm text-gray-400">No businesses configured.</p>
          ) : (
            <div className="space-y-3">
              {businesses.map((biz) => (
                <div
                  key={biz.id}
                  className="border border-gray-100 rounded p-3"
                >
                  <p className="font-medium text-sm">{biz.business_name}</p>
                  <dl className="mt-1 space-y-1 text-xs text-gray-500">
                    <Row label="Industry" value={biz.industry} />
                    <Row label="Type" value={biz.business_type} />
                    <Row label="Stage" value={biz.stage} />
                    <Row label="Angle" value={biz.content_angle} />
                    <Row label="Tone" value={biz.coaching_tone} />
                    <Row
                      label="Challenges"
                      value={biz.challenges?.join(", ") || "—"}
                    />
                  </dl>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* News Prefs */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">
            News Preferences ({newsPrefs.length})
          </h2>
          {newsPrefs.length === 0 ? (
            <p className="text-sm text-gray-400">No news preferences set.</p>
          ) : (
            <div className="space-y-2">
              {newsPrefs.map((pref) => (
                <div
                  key={pref.id}
                  className="flex items-center justify-between border border-gray-100 rounded p-2"
                >
                  <span className="text-sm capitalize">{pref.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                      priority: {pref.priority}
                    </span>
                    {!pref.active && (
                      <span className="text-xs text-gray-400">(off)</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Email Events Timeline */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 lg:col-span-2">
          <h2 className="font-semibold text-gray-900 mb-3">
            Email Events (last 20)
          </h2>
          {events.length === 0 ? (
            <p className="text-sm text-gray-400">No email events yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-left">
                    <th className="px-3 py-2 font-medium text-gray-600">Type</th>
                    <th className="px-3 py-2 font-medium text-gray-600">Date</th>
                    <th className="px-3 py-2 font-medium text-gray-600">
                      Newsletter ID
                    </th>
                    <th className="px-3 py-2 font-medium text-gray-600">Link</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((evt) => (
                    <tr
                      key={evt.id}
                      className="border-b border-gray-50"
                    >
                      <td className="px-3 py-2">
                        <EventBadge type={evt.event_type} />
                      </td>
                      <td className="px-3 py-2 text-gray-500">
                        {formatShortDate(evt.created_at)}
                      </td>
                      <td className="px-3 py-2 text-gray-500 font-mono text-xs">
                        {evt.newsletter_id
                          ? evt.newsletter_id.slice(0, 8) + "..."
                          : "—"}
                      </td>
                      <td className="px-3 py-2 text-gray-500 text-xs truncate max-w-[200px]">
                        {evt.link_url || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Referrals */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 lg:col-span-2">
          <h2 className="font-semibold text-gray-900 mb-3">
            Referrals ({referrals.length})
          </h2>
          {referrals.length === 0 ? (
            <p className="text-sm text-gray-400">No referral history.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-left">
                    <th className="px-3 py-2 font-medium text-gray-600">
                      Direction
                    </th>
                    <th className="px-3 py-2 font-medium text-gray-600">
                      Other Party
                    </th>
                    <th className="px-3 py-2 font-medium text-gray-600">
                      Status
                    </th>
                    <th className="px-3 py-2 font-medium text-gray-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {referrals.map((ref) => (
                    <tr key={ref.id} className="border-b border-gray-50">
                      <td className="px-3 py-2">
                        {ref.referrer_id === id ? "Sent" : "Received"}
                      </td>
                      <td className="px-3 py-2 font-mono text-xs text-gray-500">
                        {ref.referrer_id === id
                          ? ref.referred_id.slice(0, 8) + "..."
                          : ref.referrer_id.slice(0, 8) + "..."}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            ref.status === "confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {ref.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-gray-500">
                        {formatShortDate(ref.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-gray-500">{label}</dt>
      <dd className="text-gray-900 text-right">{value}</dd>
    </div>
  )
}

function EventBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    sent: "bg-blue-100 text-blue-700",
    delivered: "bg-green-100 text-green-700",
    opened: "bg-teal-100 text-teal-700",
    clicked: "bg-purple-100 text-purple-700",
    bounced: "bg-red-100 text-red-700",
    complained: "bg-red-100 text-red-700",
    unsubscribed: "bg-gray-100 text-gray-700",
  }
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
        colors[type] || "bg-gray-100 text-gray-700"
      }`}
    >
      {type}
    </span>
  )
}
