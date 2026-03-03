"use client"

import { useOnboarding } from "@/hooks/useOnboarding"
import { StepWrapper } from "./StepWrapper"
import {
  OVERALL_TONES,
  MOTIVATION_STYLES,
  POLITICAL_PERSPECTIVES,
} from "@/lib/constants"
import { X, Plus } from "lucide-react"
import { useState } from "react"

export function StepStyle() {
  const { style, setStyle, saveStep, nextStep } = useOnboarding()
  const [newSource, setNewSource] = useState("")

  function addSource() {
    if (!newSource.trim()) return
    setStyle({
      favorite_sources: [...(style.favorite_sources || []), newSource.trim()],
    })
    setNewSource("")
  }

  function removeSource(idx: number) {
    setStyle({
      favorite_sources: (style.favorite_sources || []).filter(
        (_, i) => i !== idx
      ),
    })
  }

  async function handleNext() {
    await saveStep(5)
    nextStep()
  }

  return (
    <StepWrapper
      title="Tone & sources"
      subtitle="How should your SaneDrop feel?"
      onNext={handleNext}
    >
      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-6">
        {/* Overall tone */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Overall tone
          </label>
          <div className="space-y-2">
            {OVERALL_TONES.map((ot) => (
              <button
                key={ot.value}
                type="button"
                onClick={() => setStyle({ overall_tone: ot.value })}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  style.overall_tone === ot.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {ot.label}
              </button>
            ))}
          </div>
        </div>

        {/* Motivational style */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Motivational style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {MOTIVATION_STYLES.map((ms) => (
              <button
                key={ms.value}
                type="button"
                onClick={() => setStyle({ motivation_style: ms.value })}
                className={`rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                  style.motivation_style === ms.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {ms.label}
              </button>
            ))}
          </div>
        </div>

        {/* Political perspective */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Political perspective{" "}
            <span className="text-gray-400">(optional)</span>
          </label>
          <p className="mb-2 text-xs text-gray-400">
            Influences source selection and framing, never editorializes.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {POLITICAL_PERSPECTIVES.map((pp) => (
              <button
                key={pp.value}
                type="button"
                onClick={() => setStyle({ political_leaning: pp.value })}
                className={`rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                  style.political_leaning === pp.value
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {pp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Favorite sources */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Favorite content sources{" "}
            <span className="text-gray-400">(optional)</span>
          </label>
          <p className="mb-3 text-xs text-gray-400">
            Twitter/X handles, podcast names, YouTube channels, blogs, authors.
            We&apos;ll weight insights from sources you already trust.
          </p>

          {(style.favorite_sources || []).length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {style.favorite_sources!.map((src, idx) => (
                <span
                  key={idx}
                  className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                >
                  {src}
                  <button
                    type="button"
                    onClick={() => removeSource(idx)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              value={newSource}
              onChange={(e) => setNewSource(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addSource()
                }
              }}
              placeholder="@hubaborski, The Tim Ferriss Show, etc."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={addSource}
              className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              <Plus className="h-3 w-3" /> Add
            </button>
          </div>
        </div>
      </div>
    </StepWrapper>
  )
}
