"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useOnboarding } from "@/hooks/useOnboarding"
import { ProgressBar } from "@/components/onboarding/ProgressBar"
import { StepBasics } from "@/components/onboarding/StepBasics"
import { StepRoles } from "@/components/onboarding/StepRoles"
import { StepBusiness } from "@/components/onboarding/StepBusiness"
import { StepNews } from "@/components/onboarding/StepNews"
import { StepStyle } from "@/components/onboarding/StepStyle"
import { StepReview } from "@/components/onboarding/StepReview"

export default function OnboardPage() {
  const {
    currentStep,
    isLoading,
    isComplete,
    hydrate,
    setLoading,
  } = useOnboarding()
  const router = useRouter()

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/onboard")
        if (!res.ok) throw new Error("Failed to load")
        const data = await res.json()

        const profile = data.profile
        if (!profile) {
          setLoading(false)
          return
        }

        // If already onboarded, redirect to dashboard
        if (profile.onboarding_completed_at) {
          router.push("/dashboard")
          return
        }

        // Hydrate store with existing data
        hydrate({
          currentStep: profile.onboarding_step || 1,
          basics: {
            first_name: profile.first_name || "",
            email: profile.email || "",
            timezone:
              profile.timezone ||
              Intl.DateTimeFormat().resolvedOptions().timeZone,
            delivery_time: profile.delivery_time || "morning",
            frequency: profile.frequency || "daily",
            reading_length: profile.reading_length || "3min",
          },
          roles: {
            roles: (data.roles || []).map(
              (r: { role_type: string; active: boolean; config: Record<string, unknown>; display_order: number }) => ({
                role_type: r.role_type,
                active: r.active,
                config: r.config || {},
              })
            ),
          },
          business: {
            businesses: (data.businesses || []).map(
              (b: {
                id: string
                business_name: string
                user_role_title: string
                industry: string
                business_type: string
                stage: string
                challenges: string[]
                description: string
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
            ),
            content_angle:
              data.businesses?.[0]?.content_angle || "tactical",
            coaching_tone:
              data.businesses?.[0]?.coaching_tone || "coach_hard",
          },
          news: {
            news_preferences: (data.news_prefs || []).map(
              (n: { category: string; active: boolean; priority: number; sub_config: Record<string, unknown> }) => ({
                category: n.category,
                active: n.active,
                priority: n.priority,
                sub_config: n.sub_config || {},
              })
            ),
          },
          style: {
            overall_tone: profile.overall_tone || "direct",
            motivation_style: profile.motivation_style || "tough_love",
            political_leaning: profile.political_leaning || "none",
            favorite_sources: (data.sources || []).map(
              (s: { source_identifier: string }) => s.source_identifier
            ),
          },
        })
      } catch {
        setLoading(false)
      }
    }

    loadData()
  }, [hydrate, setLoading, router])

  useEffect(() => {
    if (isComplete) {
      router.push("/dashboard")
    }
  }, [isComplete, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
      </div>
    )
  }

  return (
    <div>
      <ProgressBar currentStep={currentStep} totalSteps={6} />
      <div className="mt-8">
        {currentStep === 1 && <StepBasics />}
        {currentStep === 2 && <StepRoles />}
        {currentStep === 3 && <StepBusiness />}
        {currentStep === 4 && <StepNews />}
        {currentStep === 5 && <StepStyle />}
        {currentStep === 6 && <StepReview />}
      </div>
    </div>
  )
}
