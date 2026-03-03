"use client"

import { useOnboarding } from "@/hooks/useOnboarding"
import { StepWrapper } from "./StepWrapper"
import { NewsCategoryCard } from "./NewsCategoryCard"
import { NEWS_CATEGORIES } from "@/lib/constants"
import type { NewsPreference } from "@/types/onboarding"

export function StepNews() {
  const { news, setNews, saveStep, nextStep } = useOnboarding()

  function getPref(category: string): NewsPreference | undefined {
    return news.news_preferences.find((p) => p.category === category)
  }

  function toggleCategory(category: string) {
    const existing = getPref(category)
    if (existing) {
      setNews({
        news_preferences: news.news_preferences.map((p) =>
          p.category === category ? { ...p, active: !p.active } : p
        ),
      })
    } else {
      setNews({
        news_preferences: [
          ...news.news_preferences,
          {
            category,
            active: true,
            priority: news.news_preferences.filter((p) => p.active).length + 1,
            sub_config: {},
          },
        ],
      })
    }
  }

  function updatePref(category: string, updates: Partial<NewsPreference>) {
    setNews({
      news_preferences: news.news_preferences.map((p) =>
        p.category === category ? { ...p, ...updates } : p
      ),
    })
  }

  const activeCount = news.news_preferences.filter((p) => p.active).length

  async function handleNext() {
    await saveStep(4)
    nextStep()
  }

  return (
    <StepWrapper
      title="Your news"
      subtitle="What news do you need to stay sharp? We'll brief you in 30 seconds per category."
      onNext={handleNext}
      canProceed={activeCount >= 1}
    >
      <p className="text-xs text-gray-400">Select 3-5 categories for the best experience.</p>

      <div className="space-y-3">
        {NEWS_CATEGORIES.map((nc) => (
          <NewsCategoryCard
            key={nc.value}
            category={nc.value}
            label={nc.label}
            emoji={nc.emoji}
            pref={getPref(nc.value)}
            onChange={(updates) => updatePref(nc.value, updates)}
            onToggle={() => toggleCategory(nc.value)}
          />
        ))}
      </div>
    </StepWrapper>
  )
}
