import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { email } = await request.json()

  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "Email is required" }, { status: 400 })
  }

  const supabase = createAdminClient()

  // Create auth user with magic link (will trigger profile creation via DB trigger)
  const { error } = await supabase.auth.admin.createUser({
    email,
    email_confirm: false,
  })

  if (error) {
    // User might already exist — that's fine
    if (error.message?.includes("already been registered")) {
      return NextResponse.json({ message: "Check your email to continue!" })
    }
    console.error("Subscribe error:", error)
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 })
  }

  return NextResponse.json({ message: "Check your email to get started!" })
}
