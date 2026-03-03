"use client"

import { useOnboarding } from "@/hooks/useOnboarding"
import { StepWrapper } from "./StepWrapper"
import { RoleCard } from "./RoleCard"
import {
  ROLE_TYPES,
  PARENTING_STYLES,
  RELATIONSHIP_FOCUS,
  HEALTH_GOALS,
  FITNESS_LEVELS,
  FAITH_TRADITIONS,
  SPIRITUAL_CONTENT_STYLES,
  GROWTH_FOCUS_AREAS,
} from "@/lib/constants"
import type { RoleEntry } from "@/types/onboarding"
import { Plus, X } from "lucide-react"
import { useState } from "react"

export function StepRoles() {
  const { roles, setRoles, saveStep, nextStep } = useOnboarding()

  function getRole(type: string): RoleEntry | undefined {
    return roles.roles.find((r) => r.role_type === type)
  }

  function toggleRole(type: string) {
    const existing = getRole(type)
    if (existing) {
      setRoles({
        roles: roles.roles.map((r) =>
          r.role_type === type ? { ...r, active: !r.active } : r
        ),
      })
    } else {
      setRoles({
        roles: [
          ...roles.roles,
          { role_type: type as RoleEntry["role_type"], active: true, config: {} },
        ],
      })
    }
  }

  function updateConfig(type: string, config: Record<string, unknown>) {
    setRoles({
      roles: roles.roles.map((r) =>
        r.role_type === type ? { ...r, config: { ...r.config, ...config } } : r
      ),
    })
  }

  const activeCount = roles.roles.filter((r) => r.active).length

  async function handleNext() {
    await saveStep(2)
    nextStep()
  }

  return (
    <StepWrapper
      title="Your roles"
      subtitle="What roles matter most in your life? We'll build your Self-Improvement section around these."
      onNext={handleNext}
      canProceed={activeCount >= 1}
    >
      <p className="text-xs text-gray-400">Activate 3-5 roles for the best experience.</p>

      <div className="space-y-3">
        {ROLE_TYPES.map((rt) => {
          const role = getRole(rt.value)
          const isActive = role?.active ?? false
          const config = (role?.config || {}) as Record<string, unknown>

          return (
            <RoleCard
              key={rt.value}
              title={rt.label}
              emoji={rt.emoji}
              active={isActive}
              onToggle={() => toggleRole(rt.value)}
            >
              {rt.value === "parent" && (
                <ParentConfig
                  config={config}
                  onChange={(c) => updateConfig("parent", c)}
                />
              )}
              {rt.value === "spouse" && (
                <SpouseConfig
                  config={config}
                  onChange={(c) => updateConfig("spouse", c)}
                />
              )}
              {rt.value === "health" && (
                <HealthConfig
                  config={config}
                  onChange={(c) => updateConfig("health", c)}
                />
              )}
              {rt.value === "spiritual" && (
                <SpiritualConfig
                  config={config}
                  onChange={(c) => updateConfig("spiritual", c)}
                />
              )}
              {rt.value === "growth" && (
                <GrowthConfig
                  config={config}
                  onChange={(c) => updateConfig("growth", c)}
                />
              )}
              {rt.value === "hobbyist" && (
                <HobbyistConfig
                  config={config}
                  onChange={(c) => updateConfig("hobbyist", c)}
                />
              )}
            </RoleCard>
          )
        })}
      </div>
    </StepWrapper>
  )
}

function ParentConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>
  onChange: (c: Record<string, unknown>) => void
}) {
  const children = (config.children as Array<{ name: string; age?: number }>) || []
  const style = (config.style as string) || ""

  function addChild() {
    onChange({ children: [...children, { name: "", age: undefined }] })
  }

  function removeChild(idx: number) {
    onChange({ children: children.filter((_, i) => i !== idx) })
  }

  function updateChild(idx: number, field: string, value: string | number) {
    onChange({
      children: children.map((c, i) =>
        i === idx ? { ...c, [field]: value } : c
      ),
    })
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-xs font-medium text-gray-600">
          Children
        </label>
        {children.map((child, idx) => (
          <div key={idx} className="mb-2 flex items-center gap-2">
            <input
              type="text"
              placeholder="Name"
              value={child.name}
              onChange={(e) => updateChild(idx, "name", e.target.value)}
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
            <input
              type="number"
              placeholder="Age"
              value={child.age ?? ""}
              onChange={(e) =>
                updateChild(idx, "age", parseInt(e.target.value) || 0)
              }
              className="w-20 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => removeChild(idx)}
              className="text-gray-400 hover:text-red-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addChild}
          className="flex items-center gap-1 text-sm text-teal-600 hover:text-teal-700"
        >
          <Plus className="h-3 w-3" /> Add child
        </button>
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium text-gray-600">
          Parenting style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {PARENTING_STYLES.map((ps) => (
            <button
              key={ps.value}
              type="button"
              onClick={() => onChange({ style: ps.value })}
              className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                style === ps.value
                  ? "border-teal-500 bg-teal-50 text-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {ps.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SpouseConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>
  onChange: (c: Record<string, unknown>) => void
}) {
  const partnerName = (config.partner_name as string) || ""
  const focus = (config.focus as string[]) || []

  function toggleFocus(val: string) {
    if (focus.includes(val)) {
      onChange({ focus: focus.filter((f) => f !== val) })
    } else {
      onChange({ focus: [...focus, val] })
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">
          Partner&apos;s first name (optional)
        </label>
        <input
          type="text"
          value={partnerName}
          onChange={(e) => onChange({ partner_name: e.target.value })}
          placeholder="Jamie"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium text-gray-600">
          Relationship focus
        </label>
        <div className="flex flex-wrap gap-2">
          {RELATIONSHIP_FOCUS.map((rf) => (
            <button
              key={rf.value}
              type="button"
              onClick={() => toggleFocus(rf.value)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                focus.includes(rf.value)
                  ? "border-teal-500 bg-teal-50 text-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {rf.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function HealthConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>
  onChange: (c: Record<string, unknown>) => void
}) {
  const goals = (config.goals as string[]) || []
  const concerns = (config.concerns as string) || ""
  const fitnessLevel = (config.fitness_level as string) || ""

  function toggleGoal(val: string) {
    if (goals.includes(val)) {
      onChange({ goals: goals.filter((g) => g !== val) })
    } else {
      onChange({ goals: [...goals, val] })
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-xs font-medium text-gray-600">
          Primary goals
        </label>
        <div className="flex flex-wrap gap-2">
          {HEALTH_GOALS.map((hg) => (
            <button
              key={hg.value}
              type="button"
              onClick={() => toggleGoal(hg.value)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                goals.includes(hg.value)
                  ? "border-teal-500 bg-teal-50 text-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {hg.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">
          Specific health concerns (optional)
        </label>
        <input
          type="text"
          value={concerns}
          onChange={(e) => onChange({ concerns: e.target.value })}
          placeholder="e.g., dry eyes, poor posture, tinnitus"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium text-gray-600">
          Fitness level
        </label>
        <div className="grid grid-cols-3 gap-2">
          {FITNESS_LEVELS.map((fl) => (
            <button
              key={fl.value}
              type="button"
              onClick={() => onChange({ fitness_level: fl.value })}
              className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                fitnessLevel === fl.value
                  ? "border-teal-500 bg-teal-50 text-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {fl.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SpiritualConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>
  onChange: (c: Record<string, unknown>) => void
}) {
  const tradition = (config.tradition as string) || ""
  const contentStyle = (config.content_style as string) || ""

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-xs font-medium text-gray-600">
          Faith tradition
        </label>
        <select
          value={tradition}
          onChange={(e) => onChange({ tradition: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
        >
          <option value="">Select...</option>
          {FAITH_TRADITIONS.map((ft) => (
            <option key={ft.value} value={ft.value}>
              {ft.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium text-gray-600">
          Content style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {SPIRITUAL_CONTENT_STYLES.map((cs) => (
            <button
              key={cs.value}
              type="button"
              onClick={() => onChange({ content_style: cs.value })}
              className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
                contentStyle === cs.value
                  ? "border-teal-500 bg-teal-50 text-teal-700"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {cs.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function GrowthConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>
  onChange: (c: Record<string, unknown>) => void
}) {
  const focus = (config.focus as string[]) || []

  function toggleFocus(val: string) {
    if (focus.includes(val)) {
      onChange({ focus: focus.filter((f) => f !== val) })
    } else {
      onChange({ focus: [...focus, val] })
    }
  }

  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-gray-600">
        Focus areas
      </label>
      <div className="flex flex-wrap gap-2">
        {GROWTH_FOCUS_AREAS.map((ga) => (
          <button
            key={ga.value}
            type="button"
            onClick={() => toggleFocus(ga.value)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              focus.includes(ga.value)
                ? "border-teal-500 bg-teal-50 text-teal-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {ga.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function HobbyistConfig({
  config,
  onChange,
}: {
  config: Record<string, unknown>
  onChange: (c: Record<string, unknown>) => void
}) {
  const hobbies = (config.hobbies as string) || ""

  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-gray-600">
        Hobbies
      </label>
      <input
        type="text"
        value={hobbies}
        onChange={(e) => onChange({ hobbies: e.target.value })}
        placeholder="e.g., surfing, boating, squash"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
      />
    </div>
  )
}
