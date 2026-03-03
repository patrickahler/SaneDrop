"use client"

import { useOnboarding } from "@/hooks/useOnboarding"
import { StepWrapper } from "./StepWrapper"
import { BusinessCard } from "./BusinessCard"
import { CONTENT_ANGLES, COACHING_TONES } from "@/lib/constants"
import type { BusinessEntry } from "@/types/onboarding"
import { Plus } from "lucide-react"

const EMPTY_BUSINESS: BusinessEntry = {
  business_name: "",
  user_role_title: "",
  industry: "",
  business_type: "",
  stage: "",
  challenges: [],
  description: "",
}

export function StepBusiness() {
  const { business, setBusiness, saveStep, nextStep } = useOnboarding()

  function addBusiness() {
    if (business.businesses.length >= 4) return
    setBusiness({
      businesses: [...business.businesses, { ...EMPTY_BUSINESS }],
    })
  }

  function updateBusiness(idx: number, biz: BusinessEntry) {
    setBusiness({
      businesses: business.businesses.map((b, i) => (i === idx ? biz : b)),
    })
  }

  function removeBusiness(idx: number) {
    setBusiness({
      businesses: business.businesses.filter((_, i) => i !== idx),
    })
  }

  const hasAtLeastOne =
    business.businesses.length > 0 &&
    business.businesses[0].business_name.trim().length > 0

  async function handleNext() {
    await saveStep(3)
    nextStep()
  }

  return (
    <StepWrapper
      title="Your work"
      subtitle="Tell us about your businesses. We'll deliver tactical advice specific to each one."
      onNext={handleNext}
      canProceed={hasAtLeastOne}
    >
      <div className="space-y-4">
        {business.businesses.length === 0 && (
          <button
            type="button"
            onClick={addBusiness}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-8 text-sm text-gray-500 transition-colors hover:border-teal-500 hover:text-teal-600"
          >
            <Plus className="h-4 w-4" /> Add your first business
          </button>
        )}

        {business.businesses.map((biz, idx) => (
          <BusinessCard
            key={idx}
            business={biz}
            index={idx}
            onChange={(b) => updateBusiness(idx, b)}
            onRemove={() => removeBusiness(idx)}
          />
        ))}

        {business.businesses.length > 0 &&
          business.businesses.length < 4 && (
            <button
              type="button"
              onClick={addBusiness}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-4 text-sm text-gray-500 transition-colors hover:border-teal-500 hover:text-teal-600"
            >
              <Plus className="h-4 w-4" /> Add another business
            </button>
          )}
      </div>

      {/* Professional development preferences */}
      {business.businesses.length > 0 && (
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            Professional development preferences
          </h3>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-medium text-gray-600">
                Content angle
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CONTENT_ANGLES.map((ca) => (
                  <button
                    key={ca.value}
                    type="button"
                    onClick={() => setBusiness({ content_angle: ca.value })}
                    className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                      business.content_angle === ca.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {ca.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-gray-600">
                Coaching tone
              </label>
              <div className="space-y-2">
                {COACHING_TONES.map((ct) => (
                  <button
                    key={ct.value}
                    type="button"
                    onClick={() => setBusiness({ coaching_tone: ct.value })}
                    className={`w-full rounded-lg border px-4 py-2.5 text-left text-xs transition-colors ${
                      business.coaching_tone === ct.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {ct.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </StepWrapper>
  )
}
