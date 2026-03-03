import posthog from "posthog-js"

let initialized = false

export function initPostHog() {
  if (initialized) return
  if (typeof window === "undefined") return
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return

  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    capture_pageview: true,
    capture_pageleave: true,
  })

  initialized = true
}

export function trackEvent(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return
  if (!initialized) return
  posthog.capture(event, properties)
}

export function identifyUser(userId: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return
  if (!initialized) return
  posthog.identify(userId, properties)
}

// Typed event helpers
export const track = {
  signup: (method: "google" | "magic_link") =>
    trackEvent("signup", { method }),

  onboardStart: () => trackEvent("onboard_start"),

  onboardStep: (step: number) =>
    trackEvent(`onboard_step_${step}`, { step }),

  onboardComplete: () => trackEvent("onboard_complete"),

  preferenceChanged: (section: string) =>
    trackEvent("preference_changed", { section }),

  feedbackSubmitted: (type: "rating" | "comment") =>
    trackEvent("feedback_submitted", { type }),

  bookmarked: (newsletterId: string) =>
    trackEvent("bookmarked", { newsletter_id: newsletterId }),

  referralShared: (method: string) =>
    trackEvent("referral_shared", { method }),

  referralConverted: () => trackEvent("referral_converted"),
}
