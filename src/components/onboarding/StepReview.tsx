"use client"

import { useOnboarding } from "@/hooks/useOnboarding"
import { StepWrapper } from "./StepWrapper"
import {
  ROLE_TYPES,
  DELIVERY_TIMES,
  FREQUENCIES,
  READING_LENGTHS,
  INDUSTRIES,
  NEWS_CATEGORIES,
  OVERALL_TONES,
  MOTIVATION_STYLES,
} from "@/lib/constants"
import { Copy, Check } from "lucide-react"
import { useState } from "react"
import { getAppUrl } from "@/lib/utils"

export function StepReview() {
  const { basics, roles, business, news, style, setCurrentStep, saveStep } =
    useOnboarding()
  const [copied, setCopied] = useState(false)

  const referralUrl = `${getAppUrl()}/refer/pending`

  function getLabel(
    options: readonly { value: string; label: string }[],
    value: string
  ): string {
    return options.find((o) => o.value === value)?.label || value
  }

  async function handleComplete() {
    await saveStep(6)
  }

  function copyReferralLink() {
    navigator.clipboard.writeText(referralUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const activeRoles = roles.roles.filter((r) => r.active)
  const activeNews = news.news_preferences.filter((p) => p.active)

  // Compute next delivery day
  const deliveryDay = basics.frequency === "weekly" ? "Sunday" : "tomorrow"
  const deliveryTimeLabel = getLabel(DELIVERY_TIMES, basics.delivery_time)

  return (
    <StepWrapper
      title="Review & confirm"
      subtitle="Here's what your SaneDrop will look like."
      onNext={handleComplete}
      nextLabel="Drop me in →"
    >
      <div className="space-y-4">
        {/* Basics summary */}
        <SummaryCard
          title="Basics"
          onEdit={() => setCurrentStep(1)}
        >
          <SummaryRow label="Name" value={basics.first_name} />
          <SummaryRow label="Email" value={basics.email} />
          <SummaryRow label="Timezone" value={basics.timezone} />
          <SummaryRow
            label="Delivery"
            value={`${getLabel(FREQUENCIES, basics.frequency)} at ${deliveryTimeLabel}`}
          />
          <SummaryRow
            label="Length"
            value={getLabel(READING_LENGTHS, basics.reading_length)}
          />
        </SummaryCard>

        {/* Roles summary */}
        <SummaryCard title="Your roles" onEdit={() => setCurrentStep(2)}>
          {activeRoles.length === 0 ? (
            <p className="text-sm text-gray-400">No roles selected</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {activeRoles.map((role) => {
                const rt = ROLE_TYPES.find((r) => r.value === role.role_type)
                return (
                  <span
                    key={role.role_type}
                    className="rounded-full bg-teal-50 px-3 py-1 text-xs text-teal-700"
                  >
                    {rt?.emoji} {rt?.label}
                  </span>
                )
              })}
            </div>
          )}
        </SummaryCard>

        {/* Businesses summary */}
        <SummaryCard title="Your businesses" onEdit={() => setCurrentStep(3)}>
          {business.businesses.length === 0 ? (
            <p className="text-sm text-gray-400">No businesses added</p>
          ) : (
            <div className="space-y-1">
              {business.businesses.map((biz, idx) => (
                <p key={idx} className="text-sm text-gray-700">
                  <span className="font-medium">{biz.business_name}</span>
                  {biz.industry && (
                    <span className="text-gray-400">
                      {" "}
                      — {getLabel(INDUSTRIES, biz.industry)}
                    </span>
                  )}
                </p>
              ))}
            </div>
          )}
        </SummaryCard>

        {/* News summary */}
        <SummaryCard title="Your news" onEdit={() => setCurrentStep(4)}>
          {activeNews.length === 0 ? (
            <p className="text-sm text-gray-400">No categories selected</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {activeNews
                .sort((a, b) => a.priority - b.priority)
                .map((pref) => {
                  const nc = NEWS_CATEGORIES.find(
                    (n) => n.value === pref.category
                  )
                  return (
                    <span
                      key={pref.category}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                    >
                      {nc?.emoji} {nc?.label}
                    </span>
                  )
                })}
            </div>
          )}
        </SummaryCard>

        {/* Style summary */}
        <SummaryCard title="Your style" onEdit={() => setCurrentStep(5)}>
          <SummaryRow
            label="Tone"
            value={getLabel(OVERALL_TONES, style.overall_tone)}
          />
          <SummaryRow
            label="Motivation"
            value={getLabel(MOTIVATION_STYLES, style.motivation_style)}
          />
        </SummaryCard>
      </div>

      {/* Delivery confirmation */}
      <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-5 text-center">
        <p className="text-sm font-medium text-teal-800">
          Your first SaneDrop arrives {deliveryDay} at {deliveryTimeLabel} ({basics.timezone})
        </p>
      </div>

      {/* Referral prompt */}
      <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
        <p className="mb-2 text-sm font-medium text-gray-900">
          Know someone drowning in noise?
        </p>
        <p className="mb-3 text-xs text-gray-500">
          Share your referral link. Earn rewards at 1, 3, 5, 10, and 25 referrals.
        </p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={referralUrl}
            readOnly
            className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-500"
          />
          <button
            type="button"
            onClick={copyReferralLink}
            className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-xs text-gray-600 hover:bg-gray-50"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copy
              </>
            )}
          </button>
        </div>
      </div>
    </StepWrapper>
  )
}

function SummaryCard({
  title,
  onEdit,
  children,
}: {
  title: string
  onEdit: () => void
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs font-medium text-teal-600 hover:text-teal-700"
        >
          Edit
        </button>
      </div>
      {children}
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-0.5">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs font-medium text-gray-700">{value}</span>
    </div>
  )
}
