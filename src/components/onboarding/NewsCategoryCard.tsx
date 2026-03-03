"use client"

import { FINANCIAL_FOCUS, WORLD_REGIONS, US_LENS, TECH_FOCUS } from "@/lib/constants"
import type { NewsPreference } from "@/types/onboarding"

export function NewsCategoryCard({
  category,
  label,
  emoji,
  pref,
  onChange,
  onToggle,
}: {
  category: string
  label: string
  emoji: string
  pref: NewsPreference | undefined
  onChange: (p: Partial<NewsPreference>) => void
  onToggle: () => void
}) {
  const isActive = pref?.active ?? false
  const subConfig = (pref?.sub_config || {}) as Record<string, unknown>

  return (
    <div
      className={`rounded-xl border transition-colors ${
        isActive ? "border-teal-500 bg-teal-50/50" : "border-gray-200 bg-white"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-5 py-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{emoji}</span>
          <span className="text-sm font-medium text-gray-900">{label}</span>
        </div>
        <div
          className={`h-5 w-9 rounded-full transition-colors ${
            isActive ? "bg-teal-600" : "bg-gray-200"
          } relative`}
        >
          <div
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
              isActive ? "translate-x-4" : "translate-x-0.5"
            }`}
          />
        </div>
      </button>

      {isActive && (
        <div className="border-t border-teal-100 px-5 pb-5 pt-4">
          {/* Priority */}
          <div className="mb-3">
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Display priority
            </label>
            <select
              value={pref?.priority ?? 0}
              onChange={(e) => onChange({ priority: parseInt(e.target.value) })}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs focus:border-teal-500 focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>
                  #{n}
                </option>
              ))}
            </select>
          </div>

          {/* Category-specific sub-config */}
          {category === "financial" && (
            <SubConfig
              label="Focus"
              options={FINANCIAL_FOCUS}
              value={(subConfig.focus as string) || ""}
              onChange={(val) =>
                onChange({ sub_config: { ...subConfig, focus: val } })
              }
            />
          )}
          {category === "world" && (
            <MultiSubConfig
              label="Regions of interest"
              options={WORLD_REGIONS}
              values={(subConfig.regions as string[]) || []}
              onChange={(vals) =>
                onChange({ sub_config: { ...subConfig, regions: vals } })
              }
            />
          )}
          {category === "national" && (
            <SubConfig
              label="Lens"
              options={US_LENS}
              value={(subConfig.lens as string) || ""}
              onChange={(val) =>
                onChange({ sub_config: { ...subConfig, lens: val } })
              }
            />
          )}
          {category === "regional" && (
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-600">
                City or state
              </label>
              <input
                type="text"
                value={(subConfig.location as string) || ""}
                onChange={(e) =>
                  onChange({
                    sub_config: { ...subConfig, location: e.target.value },
                  })
                }
                placeholder="e.g., Honolulu, Hawaii"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
              />
            </div>
          )}
          {category === "tech" && (
            <SubConfig
              label="Focus"
              options={TECH_FOCUS}
              value={(subConfig.focus as string) || ""}
              onChange={(val) =>
                onChange({ sub_config: { ...subConfig, focus: val } })
              }
            />
          )}
        </div>
      )}
    </div>
  )
}

function SubConfig({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly { value: string; label: string }[]
  value: string
  onChange: (val: string) => void
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-gray-600">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              value === opt.value
                ? "border-teal-500 bg-teal-50 text-teal-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function MultiSubConfig({
  label,
  options,
  values,
  onChange,
}: {
  label: string
  options: readonly { value: string; label: string }[]
  values: string[]
  onChange: (vals: string[]) => void
}) {
  function toggle(val: string) {
    if (values.includes(val)) {
      onChange(values.filter((v) => v !== val))
    } else {
      onChange([...values, val])
    }
  }

  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-gray-600">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => toggle(opt.value)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              values.includes(opt.value)
                ? "border-teal-500 bg-teal-50 text-teal-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
