import { createAdminClient } from "@/lib/supabase/admin"
import { Users, Mail, UserPlus, Share2, Pause, UserX } from "lucide-react"

interface StatCard {
  label: string
  value: number
  icon: React.ElementType
  color: string
}

export default async function AdminDashboard() {
  const admin = createAdminClient()

  // Total subscribers (non-onboarding)
  const { count: totalSubscribers } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .neq("status", "onboarding")

  // Active count
  const { count: activeCount } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("status", "active")

  // Paused count
  const { count: pausedCount } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("status", "paused")

  // Churned count
  const { count: churnedCount } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("status", "churned")

  // Today's sends
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)
  const { count: todaySends } = await admin
    .from("email_events")
    .select("*", { count: "exact", head: true })
    .eq("event_type", "sent")
    .gte("created_at", todayStart.toISOString())

  // New subscribers this week
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const { count: newThisWeek } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .neq("status", "onboarding")
    .gte("created_at", weekAgo.toISOString())

  // Referral conversions
  const { count: referralConversions } = await admin
    .from("referrals")
    .select("*", { count: "exact", head: true })
    .eq("status", "confirmed")

  const stats: StatCard[] = [
    {
      label: "Total Subscribers",
      value: totalSubscribers ?? 0,
      icon: Users,
      color: "text-teal-600",
    },
    {
      label: "Active",
      value: activeCount ?? 0,
      icon: Users,
      color: "text-green-600",
    },
    {
      label: "Paused",
      value: pausedCount ?? 0,
      icon: Pause,
      color: "text-yellow-600",
    },
    {
      label: "Churned",
      value: churnedCount ?? 0,
      icon: UserX,
      color: "text-red-600",
    },
    {
      label: "Today's Sends",
      value: todaySends ?? 0,
      icon: Mail,
      color: "text-blue-600",
    },
    {
      label: "New This Week",
      value: newThisWeek ?? 0,
      icon: UserPlus,
      color: "text-teal-600",
    },
    {
      label: "Referral Conversions",
      value: referralConversions ?? 0,
      icon: Share2,
      color: "text-purple-600",
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-lg border border-gray-200 p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              <span className="text-xs text-gray-500 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
