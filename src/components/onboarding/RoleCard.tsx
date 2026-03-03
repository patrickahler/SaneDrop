"use client"

import { ChevronDown } from "lucide-react"

export function RoleCard({
  title,
  emoji,
  active,
  onToggle,
  children,
}: {
  title: string
  emoji: string
  active: boolean
  onToggle: () => void
  children?: React.ReactNode
}) {
  return (
    <div
      className={`rounded-xl border transition-colors ${
        active ? "border-teal-500 bg-teal-50/50" : "border-gray-200 bg-white"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-5 py-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{emoji}</span>
          <span className="text-sm font-medium text-gray-900">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`h-5 w-9 rounded-full transition-colors ${
              active ? "bg-teal-600" : "bg-gray-200"
            } relative`}
          >
            <div
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                active ? "translate-x-4" : "translate-x-0.5"
              }`}
            />
          </div>
          {children && active && (
            <ChevronDown className="h-4 w-4 text-gray-400" />
          )}
        </div>
      </button>
      {active && children && (
        <div className="border-t border-teal-100 px-5 pb-5 pt-4">
          {children}
        </div>
      )}
    </div>
  )
}
