import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Sidebar } from "@/components/dashboard/Sidebar"

export const metadata = {
  title: "Dashboard | SaneDrop",
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, status")
    .eq("id", user.id)
    .single()

  if (!profile || profile.status === "onboarding") {
    redirect("/onboard")
  }

  const userName = profile.first_name || "there"

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar userName={userName} />

      {/* Main content area */}
      <main className="pt-[57px] lg:pl-64 lg:pt-0">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  )
}
