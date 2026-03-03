"use client"

import { useOnboarding } from "@/hooks/useOnboarding"

export function StepWrapper({
  title,
  subtitle,
  children,
  onNext,
  canProceed = true,
  showBack = true,
  nextLabel = "Continue",
}: {
  title: string
  subtitle: string
  children: React.ReactNode
  onNext: () => Promise<void> | void
  canProceed?: boolean
  showBack?: boolean
  nextLabel?: string
}) {
  const { currentStep, isSaving, prevStep } = useOnboarding()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
      </div>

      <div className="space-y-4">{children}</div>

      <div className="mt-8 flex items-center justify-between">
        {showBack && currentStep > 1 ? (
          <button
            onClick={prevStep}
            disabled={isSaving}
            className="rounded-lg px-6 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 disabled:opacity-50"
          >
            &larr; Back
          </button>
        ) : (
          <div />
        )}
        <button
          onClick={onNext}
          disabled={!canProceed || isSaving}
          className="rounded-lg bg-teal-600 px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700 disabled:opacity-50"
        >
          {isSaving ? "Saving..." : nextLabel}
        </button>
      </div>
    </div>
  )
}
