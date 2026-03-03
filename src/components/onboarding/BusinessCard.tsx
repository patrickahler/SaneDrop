"use client"

import { X } from "lucide-react"
import {
  INDUSTRIES,
  BUSINESS_TYPES,
  BUSINESS_STAGES,
  BUSINESS_CHALLENGES,
} from "@/lib/constants"
import type { BusinessEntry } from "@/types/onboarding"

export function BusinessCard({
  business,
  index,
  onChange,
  onRemove,
}: {
  business: BusinessEntry
  index: number
  onChange: (biz: BusinessEntry) => void
  onRemove: () => void
}) {
  function update(field: string, value: unknown) {
    onChange({ ...business, [field]: value })
  }

  function toggleChallenge(val: string) {
    const challenges = business.challenges || []
    if (challenges.includes(val)) {
      update(
        "challenges",
        challenges.filter((c) => c !== val)
      )
    } else if (challenges.length < 3) {
      update("challenges", [...challenges, val])
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">
          Business {index + 1}
        </h3>
        {index > 0 && (
          <button
            type="button"
            onClick={onRemove}
            className="text-gray-400 hover:text-red-500"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Business name
            </label>
            <input
              type="text"
              value={business.business_name}
              onChange={(e) => update("business_name", e.target.value)}
              placeholder="e.g., Baby Blues"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Your role/title
            </label>
            <input
              type="text"
              value={business.user_role_title}
              onChange={(e) => update("user_role_title", e.target.value)}
              placeholder="e.g., Co-founder & CEO"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Industry
            </label>
            <select
              value={business.industry}
              onChange={(e) => update("industry", e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            >
              <option value="">Select...</option>
              {INDUSTRIES.map((ind) => (
                <option key={ind.value} value={ind.value}>
                  {ind.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Business type
            </label>
            <select
              value={business.business_type}
              onChange={(e) => update("business_type", e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            >
              <option value="">Select...</option>
              {BUSINESS_TYPES.map((bt) => (
                <option key={bt.value} value={bt.value}>
                  {bt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Stage
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BUSINESS_STAGES.map((bs) => (
              <button
                key={bs.value}
                type="button"
                onClick={() => update("stage", bs.value)}
                className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                  business.stage === bs.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {bs.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-gray-600">
            Top challenges (pick 2-3)
          </label>
          <div className="flex flex-wrap gap-2">
            {BUSINESS_CHALLENGES.map((bc) => (
              <button
                key={bc.value}
                type="button"
                onClick={() => toggleChallenge(bc.value)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  (business.challenges || []).includes(bc.value)
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {bc.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Brief description (optional)
          </label>
          <textarea
            value={business.description || ""}
            onChange={(e) => update("description", e.target.value)}
            placeholder="e.g., Supplement brand for new mothers, sold on Amazon FBA and DTC"
            rows={2}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  )
}
