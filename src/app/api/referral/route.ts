import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { getAppUrl } from "@/lib/utils"

export async function GET() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const [profileRes, referralCountRes] = await Promise.all([
      supabase
        .from("profiles")
        .select("referral_code")
        .eq("id", user.id)
        .single(),
      supabase
        .from("referrals")
        .select("id", { count: "exact", head: true })
        .eq("referrer_id", user.id)
        .eq("status", "confirmed"),
    ])

    if (profileRes.error) throw profileRes.error

    const referralCode = profileRes.data?.referral_code ?? ""
    const referralCount = referralCountRes.count ?? 0
    const appUrl = getAppUrl()

    return NextResponse.json({
      referral_code: referralCode,
      referral_link: `${appUrl}/signup?ref=${referralCode}`,
      referral_count: referralCount,
    })
  } catch (error) {
    console.error("Referral fetch error:", error)
    return NextResponse.json(
      { error: "Failed to fetch referral data" },
      { status: 500 }
    )
  }
}
