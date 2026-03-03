"use client"

import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import {
  DELIVERY_TIMES,
  FREQUENCIES,
  READING_LENGTHS,
  ROLE_TYPES,
  PARENTING_STYLES,
  RELATIONSHIP_FOCUS,
  HEALTH_GOALS,
  FITNESS_LEVELS,
  FAITH_TRADITIONS,
  SPIRITUAL_CONTENT_STYLES,
  GROWTH_FOCUS_AREAS,
  INDUSTRIES,
  BUSINESS_TYPES,
  BUSINESS_STAGES,
  BUSINESS_CHALLENGES,
  CONTENT_ANGLES,
  COACHING_TONES,
  NEWS_CATEGORIES,
  OVERALL_TONES,
  MOTIVATION_STYLES,
  POLITICAL_PERSPECTIVES,
} from "@/lib/constants"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { Save, Loader2, AlertTriangle, Check } from "lucide-react"

interface RoleEntry {
  role_type: string
  active: boolean
  config: Record<string, unknown>
}

interface BusinessEntry {
  id?: string
  business_name: string
  user_role_title: string
  industry: string
  business_type: string
  stage: string
  challenges: string[]
  description: string
}

interface NewsPref {
  category: string
  active: boolean
  priority: number
  sub_config: Record<string, unknown>
}

export default function PreferencesPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Basics
  const [firstName, setFirstName] = useState("")
  const [timezone, setTimezone] = useState("")
  const [deliveryTime, setDeliveryTime] = useState("morning")
  const [frequency, setFrequency] = useState("daily")
  const [readingLength, setReadingLength] = useState("3min")

  // Vacation mode
  const [vacationMode, setVacationMode] = useState(false)

  // Roles
  const [roles, setRoles] = useState<RoleEntry[]>([])

  // Business
  const [businesses, setBusinesses] = useState<BusinessEntry[]>([])
  const [contentAngle, setContentAngle] = useState("tactical")
  const [coachingTone, setCoachingTone] = useState("coach_hard")

  // News
  const [newsPrefs, setNewsPrefs] = useState<NewsPref[]>([])

  // Style
  const [overallTone, setOverallTone] = useState("direct")
  const [motivationStyle, setMotivationStyle] = useState("tough_love")
  const [politicalLeaning, setPoliticalLeaning] = useState("none")

  const loadData = useCallback(async () => {
    try {
      const res = await fetch("/api/onboard")
      if (!res.ok) throw new Error("Failed to load")
      const data = await res.json()

      const profile = data.profile
      if (profile) {
        setFirstName(profile.first_name || "")
        setTimezone(profile.timezone || "")
        setDeliveryTime(profile.delivery_time || "morning")
        setFrequency(profile.frequency || "daily")
        setReadingLength(profile.reading_length || "3min")
        setVacationMode(profile.vacation_mode || false)
        setOverallTone(profile.overall_tone || "direct")
        setMotivationStyle(profile.motivation_style || "tough_love")
        setPoliticalLeaning(profile.political_leaning || "none")
      }

      if (data.roles) {
        setRoles(
          data.roles.map(
            (r: { role_type: string; active: boolean; config: Record<string, unknown> }) => ({
              role_type: r.role_type,
              active: r.active,
              config: r.config || {},
            })
          )
        )
      }

      if (data.businesses) {
        setBusinesses(
          data.businesses.map(
            (b: {
              id: string
              business_name: string
              user_role_title: string
              industry: string
              business_type: string
              stage: string
              challenges: string[]
              description: string
              content_angle: string
              coaching_tone: string
            }) => ({
              id: b.id,
              business_name: b.business_name,
              user_role_title: b.user_role_title || "",
              industry: b.industry,
              business_type: b.business_type,
              stage: b.stage,
              challenges: b.challenges || [],
              description: b.description || "",
            })
          )
        )
        if (data.businesses.length > 0) {
          setContentAngle(data.businesses[0].content_angle || "tactical")
          setCoachingTone(data.businesses[0].coaching_tone || "coach_hard")
        }
      }

      if (data.news_prefs) {
        setNewsPrefs(
          data.news_prefs.map(
            (n: { category: string; active: boolean; priority: number; sub_config: Record<string, unknown> }) => ({
              category: n.category,
              active: n.active,
              priority: n.priority,
              sub_config: n.sub_config || {},
            })
          )
        )
      }
    } catch {
      // handle silently
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  async function handleSave() {
    setSaving(true)
    setSaved(false)
    try {
      const res = await fetch("/api/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          basics: {
            first_name: firstName,
            timezone,
            delivery_time: deliveryTime,
            frequency,
            reading_length: readingLength,
            vacation_mode: vacationMode,
          },
          roles,
          businesses,
          content_angle: contentAngle,
          coaching_tone: coachingTone,
          news_preferences: newsPrefs,
          style: {
            overall_tone: overallTone,
            motivation_style: motivationStyle,
            political_leaning: politicalLeaning,
          },
        }),
      })

      if (!res.ok) throw new Error("Failed to save")
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      alert("Failed to save preferences. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  // Helpers for roles
  function toggleRole(roleType: string) {
    setRoles((prev) => {
      const existing = prev.find((r) => r.role_type === roleType)
      if (existing) {
        return prev.map((r) =>
          r.role_type === roleType ? { ...r, active: !r.active } : r
        )
      }
      return [...prev, { role_type: roleType, active: true, config: {} }]
    })
  }

  function updateRoleConfig(roleType: string, config: Record<string, unknown>) {
    setRoles((prev) =>
      prev.map((r) =>
        r.role_type === roleType ? { ...r, config: { ...r.config, ...config } } : r
      )
    )
  }

  function isRoleActive(roleType: string) {
    return roles.find((r) => r.role_type === roleType)?.active ?? false
  }

  function getRoleConfig(roleType: string) {
    return roles.find((r) => r.role_type === roleType)?.config ?? {}
  }

  // Helpers for news prefs
  function toggleNewsPref(category: string) {
    setNewsPrefs((prev) => {
      const existing = prev.find((n) => n.category === category)
      if (existing) {
        return prev.map((n) =>
          n.category === category ? { ...n, active: !n.active } : n
        )
      }
      return [
        ...prev,
        { category, active: true, priority: prev.length + 1, sub_config: {} },
      ]
    })
  }

  function isNewsPrefActive(category: string) {
    return newsPrefs.find((n) => n.category === category)?.active ?? false
  }

  // Helpers for businesses
  function updateBusiness(index: number, field: keyof BusinessEntry, value: unknown) {
    setBusinesses((prev) =>
      prev.map((b, i) => (i === index ? { ...b, [field]: value } : b))
    )
  }

  function toggleBusinessChallenge(index: number, challenge: string) {
    setBusinesses((prev) =>
      prev.map((b, i) => {
        if (i !== index) return b
        const challenges = b.challenges.includes(challenge)
          ? b.challenges.filter((c) => c !== challenge)
          : b.challenges.length < 3
            ? [...b.challenges, challenge]
            : b.challenges
        return { ...b, challenges }
      })
    )
  }

  function addBusiness() {
    setBusinesses((prev) => [
      ...prev,
      {
        business_name: "",
        user_role_title: "",
        industry: "",
        business_type: "",
        stage: "",
        challenges: [],
        description: "",
      },
    ])
  }

  function removeBusiness(index: number) {
    setBusinesses((prev) => prev.filter((_, i) => i !== index))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Preferences</h1>
          <p className="mt-1 text-gray-500">
            Customize your SaneDrop experience.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors",
            saved
              ? "bg-green-600 hover:bg-green-700"
              : "bg-teal-600 hover:bg-teal-700",
            saving && "cursor-not-allowed opacity-60"
          )}
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : saved ? (
            <Check className="h-4 w-4" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? "Saving..." : saved ? "Saved!" : "Save changes"}
        </button>
      </div>

      {/* Vacation mode */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div>
          <h3 className="font-semibold text-gray-900">Vacation mode</h3>
          <p className="text-sm text-gray-500">
            Pause your newsletter delivery temporarily.
          </p>
        </div>
        <Switch
          checked={vacationMode}
          onCheckedChange={setVacationMode}
        />
      </div>

      <Tabs defaultValue="basics" className="space-y-4">
        <TabsList className="w-full flex-wrap">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
          <TabsTrigger value="style">Style</TabsTrigger>
        </TabsList>

        {/* ==================== BASICS ==================== */}
        <TabsContent value="basics">
          <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                First name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Time zone
              </label>
              <input
                type="text"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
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
                    onClick={() => setDeliveryTime(opt.value)}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                      deliveryTime === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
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
                    onClick={() => setFrequency(opt.value)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                      frequency === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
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
                    onClick={() => setReadingLength(opt.value)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                      readingLength === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ==================== ROLES ==================== */}
        <TabsContent value="roles">
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="mb-4 text-sm text-gray-500">
                Select the life roles that matter to you. We will tailor content
                for each one.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {ROLE_TYPES.map((role) => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => toggleRole(role.value)}
                    className={cn(
                      "rounded-lg border p-3 text-left text-sm transition-colors",
                      isRoleActive(role.value)
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    <span className="mr-1">{role.emoji}</span> {role.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Role-specific config */}
            {isRoleActive("parent") && (
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 font-semibold text-gray-900">Parenting style</h3>
                <div className="space-y-2">
                  {PARENTING_STYLES.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateRoleConfig("parent", { style: opt.value })}
                      className={cn(
                        "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                        (getRoleConfig("parent") as { style?: string }).style === opt.value
                          ? "border-teal-500 bg-teal-50 text-teal-700"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isRoleActive("spouse") && (
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 font-semibold text-gray-900">Relationship focus</h3>
                <div className="space-y-2">
                  {RELATIONSHIP_FOCUS.map((opt) => {
                    const config = getRoleConfig("spouse") as { focus?: string[] }
                    const focusAreas = config.focus ?? []
                    const isSelected = focusAreas.includes(opt.value)
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          const newFocus = isSelected
                            ? focusAreas.filter((f) => f !== opt.value)
                            : [...focusAreas, opt.value]
                          updateRoleConfig("spouse", { focus: newFocus })
                        }}
                        className={cn(
                          "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                          isSelected
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {isRoleActive("health") && (
              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-semibold text-gray-900">Health goals</h3>
                  <div className="flex flex-wrap gap-2">
                    {HEALTH_GOALS.map((opt) => {
                      const config = getRoleConfig("health") as { goals?: string[] }
                      const goals = config.goals ?? []
                      const isSelected = goals.includes(opt.value)
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            const newGoals = isSelected
                              ? goals.filter((g) => g !== opt.value)
                              : [...goals, opt.value]
                            updateRoleConfig("health", { goals: newGoals })
                          }}
                          className={cn(
                            "rounded-lg border px-3 py-2 text-sm transition-colors",
                            isSelected
                              ? "border-teal-500 bg-teal-50 text-teal-700"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          )}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-semibold text-gray-900">Fitness level</h3>
                  <div className="flex gap-2">
                    {FITNESS_LEVELS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateRoleConfig("health", { fitness_level: opt.value })}
                        className={cn(
                          "flex-1 rounded-lg border px-3 py-2.5 text-center text-sm transition-colors",
                          (getRoleConfig("health") as { fitness_level?: string }).fitness_level === opt.value
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isRoleActive("spiritual") && (
              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-semibold text-gray-900">Faith tradition</h3>
                  <div className="flex flex-wrap gap-2">
                    {FAITH_TRADITIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateRoleConfig("spiritual", { tradition: opt.value })}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-colors",
                          (getRoleConfig("spiritual") as { tradition?: string }).tradition === opt.value
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 font-semibold text-gray-900">Content style</h3>
                  <div className="space-y-2">
                    {SPIRITUAL_CONTENT_STYLES.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateRoleConfig("spiritual", { content_style: opt.value })}
                        className={cn(
                          "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                          (getRoleConfig("spiritual") as { content_style?: string }).content_style === opt.value
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isRoleActive("growth") && (
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 font-semibold text-gray-900">Growth focus areas</h3>
                <div className="flex flex-wrap gap-2">
                  {GROWTH_FOCUS_AREAS.map((opt) => {
                    const config = getRoleConfig("growth") as { focus?: string[] }
                    const focus = config.focus ?? []
                    const isSelected = focus.includes(opt.value)
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          const newFocus = isSelected
                            ? focus.filter((f) => f !== opt.value)
                            : [...focus, opt.value]
                          updateRoleConfig("growth", { focus: newFocus })
                        }}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-colors",
                          isSelected
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {isRoleActive("hobbyist") && (
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 font-semibold text-gray-900">Your hobbies</h3>
                <input
                  type="text"
                  value={(getRoleConfig("hobbyist") as { hobbies?: string }).hobbies ?? ""}
                  onChange={(e) => updateRoleConfig("hobbyist", { hobbies: e.target.value })}
                  placeholder="e.g. woodworking, guitar, chess"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>
            )}
          </div>
        </TabsContent>

        {/* ==================== BUSINESS ==================== */}
        <TabsContent value="business">
          <div className="space-y-4">
            {businesses.map((biz, idx) => (
              <div
                key={idx}
                className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">
                    Business {businesses.length > 1 ? idx + 1 : ""}
                  </h3>
                  {businesses.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBusiness(idx)}
                      className="text-sm text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Business name
                  </label>
                  <input
                    type="text"
                    value={biz.business_name}
                    onChange={(e) => updateBusiness(idx, "business_name", e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Your role
                  </label>
                  <input
                    type="text"
                    value={biz.user_role_title}
                    onChange={(e) => updateBusiness(idx, "user_role_title", e.target.value)}
                    placeholder="e.g. Founder, CEO, Head of Marketing"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Industry
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INDUSTRIES.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateBusiness(idx, "industry", opt.value)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-colors",
                          biz.industry === opt.value
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Business type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS_TYPES.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateBusiness(idx, "business_type", opt.value)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-colors",
                          biz.business_type === opt.value
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Stage
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS_STAGES.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateBusiness(idx, "stage", opt.value)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-colors",
                          biz.stage === opt.value
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Top challenges (up to 3)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUSINESS_CHALLENGES.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => toggleBusinessChallenge(idx, opt.value)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-sm transition-colors",
                          biz.challenges.includes(opt.value)
                            ? "border-teal-500 bg-teal-50 text-teal-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Description (optional)
                  </label>
                  <textarea
                    value={biz.description}
                    onChange={(e) => updateBusiness(idx, "description", e.target.value)}
                    placeholder="Tell us about your business..."
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addBusiness}
              className="w-full rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 transition-colors hover:border-teal-400 hover:text-teal-600"
            >
              + Add another business
            </button>

            {/* Content angle & coaching tone */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-semibold text-gray-900">Content angle</h3>
              <div className="flex flex-wrap gap-2">
                {CONTENT_ANGLES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setContentAngle(opt.value)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-sm transition-colors",
                      contentAngle === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-semibold text-gray-900">Coaching tone</h3>
              <div className="space-y-2">
                {COACHING_TONES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCoachingTone(opt.value)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                      coachingTone === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ==================== NEWS ==================== */}
        <TabsContent value="news">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="mb-4 text-sm text-gray-500">
              Select the news categories you want in your newsletter.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {NEWS_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => toggleNewsPref(cat.value)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-4 text-left transition-colors",
                    isNewsPrefActive(cat.value)
                      ? "border-teal-500 bg-teal-50"
                      : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <span className="text-xl">{cat.emoji}</span>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isNewsPrefActive(cat.value) ? "text-teal-700" : "text-gray-600"
                    )}
                  >
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* ==================== STYLE ==================== */}
        <TabsContent value="style">
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-semibold text-gray-900">Overall tone</h3>
              <div className="space-y-2">
                {OVERALL_TONES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setOverallTone(opt.value)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                      overallTone === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-semibold text-gray-900">Motivation style</h3>
              <div className="space-y-2">
                {MOTIVATION_STYLES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setMotivationStyle(opt.value)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                      motivationStyle === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-semibold text-gray-900">
                Political perspective
              </h3>
              <div className="space-y-2">
                {POLITICAL_PERSPECTIVES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPoliticalLeaning(opt.value)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors",
                      politicalLeaning === opt.value
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Danger zone */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 text-red-500" />
          <div>
            <h3 className="font-semibold text-red-800">Danger zone</h3>
            <p className="mt-1 text-sm text-red-600">
              Want to delete your account? Contact us at{" "}
              <a
                href="mailto:support@sanedrop.com"
                className="font-medium underline"
              >
                support@sanedrop.com
              </a>{" "}
              and we will take care of it.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
