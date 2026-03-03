"use client"

const STEP_LABELS = [
  "Basics",
  "Roles",
  "Work",
  "News",
  "Style",
  "Review",
]

export function ProgressBar({
  currentStep,
  totalSteps,
}: {
  currentStep: number
  totalSteps: number
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1
        const isActive = step === currentStep
        const isComplete = step < currentStep

        return (
          <div key={step} className="flex flex-1 flex-col items-center gap-1">
            <div
              className={`h-2 w-full rounded-full transition-colors ${
                isComplete
                  ? "bg-teal-600"
                  : isActive
                    ? "bg-teal-400"
                    : "bg-gray-200"
              }`}
            />
            <span
              className={`text-xs ${
                isActive ? "font-medium text-teal-600" : "text-gray-400"
              }`}
            >
              {STEP_LABELS[i]}
            </span>
          </div>
        )
      })}
    </div>
  )
}
