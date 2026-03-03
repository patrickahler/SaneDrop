import { createAdminClient } from "@/lib/supabase/admin"
import SubscriberSearch from "@/components/admin/subscriber-search"

export default async function SubscribersPage() {
  const admin = createAdminClient()

  const { data: profiles, error } = await admin
    .from("profiles")
    .select("id, first_name, email, status, plan, created_at")
    .order("created_at", { ascending: false })

  if (error) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Subscribers</h1>
        <p className="text-red-600">Error loading subscribers: {error.message}</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Subscribers</h1>
      <SubscriberSearch subscribers={profiles ?? []} />
    </div>
  )
}
