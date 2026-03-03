import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getAppUrl } from "@/lib/utils"
import { REFERRAL_TIERS } from "@/lib/constants"
import { Users, Gift } from "lucide-react"
import { CopyReferralLink } from "@/components/dashboard/CopyReferralLink"

export const metadata = {
  title: "Referrals | SaneDrop",
}

export default async function ReferralsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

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

  const referralCode = profileRes.data?.referral_code ?? ""
  const referralCount = referralCountRes.count ?? 0
  const appUrl = getAppUrl()
  const referralLink = `${appUrl}/signup?ref=${referralCode}`

  // Determine current tier and next tier
  const currentTier = [...REFERRAL_TIERS]
    .reverse()
    .find((t) => referralCount >= t.count)
  const nextTier = REFERRAL_TIERS.find((t) => referralCount < t.count)
  const progressPercent = nextTier
    ? Math.min((referralCount / nextTier.count) * 100, 100)
    : 100

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Referrals</h1>
        <p className="mt-1 text-gray-500">
          Share SaneDrop with friends and earn rewards.
        </p>
      </div>

      {/* Referral link */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-2 font-semibold text-gray-900">Your referral link</h2>
        <p className="mb-4 text-sm text-gray-500">
          Share this link with friends. When they sign up and confirm, you get
          credit.
        </p>
        <CopyReferralLink link={referralLink} />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50">
              <Users className="h-5 w-5 text-teal-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{referralCount}</p>
              <p className="text-sm text-gray-500">Confirmed referrals</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50">
              <Gift className="h-5 w-5 text-teal-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {currentTier ? currentTier.label : "None yet"}
              </p>
              <p className="text-sm text-gray-500">Current reward tier</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress to next tier */}
      {nextTier && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              Next: {nextTier.label}
            </h3>
            <span className="text-sm text-gray-500">
              {referralCount} / {nextTier.count} referrals
            </span>
          </div>
          <div className="mb-2 h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-teal-500 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-sm text-gray-500">{nextTier.description}</p>
        </div>
      )}

      {/* All tiers */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 font-semibold text-gray-900">Reward tiers</h3>
        <div className="space-y-3">
          {REFERRAL_TIERS.map((tier) => {
            const reached = referralCount >= tier.count
            return (
              <div
                key={tier.count}
                className={`flex items-center justify-between rounded-lg border p-4 ${
                  reached
                    ? "border-teal-200 bg-teal-50"
                    : "border-gray-100 bg-gray-50"
                }`}
              >
                <div>
                  <p
                    className={`font-medium ${
                      reached ? "text-teal-700" : "text-gray-700"
                    }`}
                  >
                    {tier.label}
                  </p>
                  <p
                    className={`text-sm ${
                      reached ? "text-teal-600" : "text-gray-500"
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>
                <div
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    reached
                      ? "bg-teal-100 text-teal-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {tier.count} referral{tier.count !== 1 ? "s" : ""}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
