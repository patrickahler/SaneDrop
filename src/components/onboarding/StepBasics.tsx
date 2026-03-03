"use client"

import { useOnboarding } from "@/hooks/useOnboarding"
import { StepWrapper } from "./StepWrapper"
import { DELIVERY_TIMES, FREQUENCIES, READING_LENGTHS } from "@/lib/constants"
import { useEffect } from "react"

export function StepBasics() {
  const { basics, setBasics, saveStep, nextStep } = useOnboarding()

  useEffect(() => {
    if (!basics.timezone) {
      setBasics({ timezone: Intl.DateTimeFormat().resolvedOptions().timeZone })
    }
  }, [basics.timezone, setBasics])

  const canProceed = basics.first_name.trim().length > 0

  async function handleNext() {
    await saveStep(1)
    nextStep()
  }

  return (
    <StepWrapper
      title="The basics"
      subtitle="Let's set up your daily drop."
      onNext={handleNext}
      canProceed={canProceed}
      showBack={false}
    >
      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            First name
          </label>
          <input
            type="text"
            value={basics.first_name}
            onChange={(e) => setBasics({ first_name: e.target.value })}
            placeholder="Patrick"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            value={basics.email}
            readOnly
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Time zone
          </label>
          <input
            type="text"
            value={basics.timezone}
            onChange={(e) => setBasics({ timezone: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
          <p className="mt-1 text-xs text-gray-400">Auto-detected. Change if needed.</p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Delivery time
          </label>
          <div className="grid grid-cols-2 gap-2">
            {DELIVERY_TIMES.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setBasics({ delivery_time: opt.value })}
                className={`rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                  basics.delivery_time === opt.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Frequency
          </label>
          <div className="space-y-2">
            {FREQUENCIES.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setBasics({ frequency: opt.value })}
                className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                  basics.frequency === opt.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Reading length
          </label>
          <div className="space-y-2">
            {READING_LENGTHS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setBasics({ reading_length: opt.value })}
                className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                  basics.reading_length === opt.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </StepWrapper>
  )
}
