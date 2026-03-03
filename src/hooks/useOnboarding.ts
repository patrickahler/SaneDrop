"use client"

import { create } from "zustand"
import type {
  StepBasicsData,
  StepRolesData,
  StepBusinessData,
  StepNewsData,
  StepStyleData,
  OnboardingState,
  DEFAULT_BASICS,
  DEFAULT_ROLES,
  DEFAULT_BUSINESS,
  DEFAULT_NEWS,
  DEFAULT_STYLE,
} from "@/types/onboarding"

interface OnboardingStore extends OnboardingState {
  setCurrentStep: (step: number) => void
  setBasics: (data: Partial<StepBasicsData>) => void
  setRoles: (data: StepRolesData) => void
  setBusiness: (data: Partial<StepBusinessData>) => void
  setNews: (data: StepNewsData) => void
  setStyle: (data: Partial<StepStyleData>) => void
  setLoading: (loading: boolean) => void
  setSaving: (saving: boolean) => void
  setComplete: (complete: boolean) => void
  hydrate: (data: {
    currentStep: number
    basics?: Partial<StepBasicsData>
    roles?: StepRolesData
    business?: Partial<StepBusinessData>
    news?: StepNewsData
    style?: Partial<StepStyleData>
  }) => void
  saveStep: (step: number) => Promise<void>
  nextStep: () => void
  prevStep: () => void
}

export const useOnboarding = create<OnboardingStore>((set, get) => ({
  currentStep: 1,
  basics: {
    first_name: "",
    email: "",
    timezone: "",
    delivery_time: "morning",
    frequency: "daily",
    reading_length: "3min",
  } as StepBasicsData,
  roles: { roles: [] } as StepRolesData,
  business: {
    businesses: [],
    content_angle: "tactical",
    coaching_tone: "coach_hard",
  } as StepBusinessData,
  news: { news_preferences: [] } as StepNewsData,
  style: {
    overall_tone: "direct",
    motivation_style: "tough_love",
    political_leaning: "none",
    favorite_sources: [],
  } as StepStyleData,
  isLoading: true,
  isSaving: false,
  isComplete: false,

  setCurrentStep: (step) => set({ currentStep: step }),
  setBasics: (data) =>
    set((state) => ({ basics: { ...state.basics, ...data } })),
  setRoles: (data) => set({ roles: data }),
  setBusiness: (data) =>
    set((state) => ({ business: { ...state.business, ...data } })),
  setNews: (data) => set({ news: data }),
  setStyle: (data) =>
    set((state) => ({ style: { ...state.style, ...data } })),
  setLoading: (loading) => set({ isLoading: loading }),
  setSaving: (saving) => set({ isSaving: saving }),
  setComplete: (complete) => set({ isComplete: complete }),

  hydrate: (data) => {
    set({
      currentStep: data.currentStep,
      basics: {
        first_name: "",
        email: "",
        timezone: "",
        delivery_time: "morning",
        frequency: "daily",
        reading_length: "3min",
        ...data.basics,
      } as StepBasicsData,
      roles: data.roles ?? { roles: [] },
      business: {
        businesses: [],
        content_angle: "tactical",
        coaching_tone: "coach_hard",
        ...data.business,
      } as StepBusinessData,
      news: data.news ?? { news_preferences: [] },
      style: {
        overall_tone: "direct",
        motivation_style: "tough_love",
        political_leaning: "none",
        favorite_sources: [],
        ...data.style,
      } as StepStyleData,
      isLoading: false,
    })
  },

  saveStep: async (step: number) => {
    const state = get()
    set({ isSaving: true })

    try {
      let data: Record<string, unknown> = {}

      switch (step) {
        case 1:
          data = { step: 1, data: state.basics }
          break
        case 2:
          data = { step: 2, data: state.roles }
          break
        case 3:
          data = { step: 3, data: state.business }
          break
        case 4:
          data = { step: 4, data: state.news }
          break
        case 5:
          data = { step: 5, data: state.style }
          break
        case 6:
          data = { step: 6, data: {} }
          break
      }

      const res = await fetch("/api/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || "Failed to save")
      }

      if (step === 6) {
        set({ isComplete: true })
      }
    } finally {
      set({ isSaving: false })
    }
  },

  nextStep: () => {
    const { currentStep } = get()
    if (currentStep < 6) {
      set({ currentStep: currentStep + 1 })
    }
  },

  prevStep: () => {
    const { currentStep } = get()
    if (currentStep > 1) {
      set({ currentStep: currentStep - 1 })
    }
  },
}))
