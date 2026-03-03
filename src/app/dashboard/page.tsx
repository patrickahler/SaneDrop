import Link from "next/link"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getGreeting } from "@/lib/utils"
import {
  Settings,
  Users,
  Archive,
  Flame,
  Mail,
  TrendingUp,
} from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Fetch profile, email count, and referral count in parallel
  const [profileRes, emailCountRes, referralCountRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase
      .from("email_events")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("event_type", "sent"),
    supabase
      .from("referrals")
      .select("id", { count: "exact", head: true })
      .eq("referrer_id", user.id)
      .eq("status", "confirmed"),
  ])

  const profile = profileRes.data
  if (!profile) {
    redirect("/onboard")
  }

  const greeting = getGreeting()
  const totalEmails = emailCountRes.count ?? 0
  const referralCount = referralCountRes.count ?? 0
  const streakCount = profile.streak_count ?? 0

  const stats = [
    {
      label: "Emails received",
      value: totalEmails,
      icon: Mail,
    },
    {
      label: "Open streak",
      value: `${streakCount} day${streakCount !== 1 ? "s" : ""}`,
      icon: Flame,
    },
    {
      label: "Referrals",
      value: referralCount,
      icon: TrendingUp,
    },
  ]

  const actions = [
    {
      href: "/dashboard/preferences",
      label: "Preferences",
      description: "Customize your newsletter content and delivery",
      icon: Settings,
    },
    {
      href: "/dashboard/referrals",
      label: "Referrals",
      description: "Share SaneDrop and earn rewards",
      icon: Users,
    },
    {
      href: "/dashboard/archive",
      label: "Archive",
      description: "Browse your past newsletter editions",
      icon: Archive,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Good {greeting}, {profile.first_name || "there"}
        </h1>
        <p className="mt-1 text-gray-500">
          Here&apos;s your SaneDrop overview.
        </p>
      </div>

      {/* Streak highlight */}
      {streakCount > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-5 py-4">
          <Flame className="h-8 w-8 text-teal-600" />
          <div>
            <p className="font-semibold text-teal-700">
              {streakCount}-day streak!
            </p>
            <p className="text-sm text-teal-600">
              {streakCount >= 7
                ? "You're on fire. Keep that momentum going."
                : "Keep opening your drops to build your streak."}
            </p>
          </div>
        </div>
      )}

      {/* Quick stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50">
                <stat.icon className="h-5 w-5 text-gray-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Quick actions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-teal-300 hover:shadow-md"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 transition-colors group-hover:bg-teal-100">
                <action.icon className="h-5 w-5 text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-900">{action.label}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {action.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
