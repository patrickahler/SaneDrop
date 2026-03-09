"use client"

export function EmailPreview() {
  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-xl bg-white shadow-lg">
      {/* Email header - teal bar */}
      <div className="flex items-center gap-3 bg-teal-500 px-6 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
          S
        </div>
        <div>
          <p className="text-sm font-semibold text-white">SaneDrop Daily</p>
          <p className="text-xs text-teal-100">Monday &middot; 2 min read</p>
        </div>
      </div>

      {/* Email body */}
      <div className="p-6 sm:p-8">
        <h3 className="mb-6 text-center text-lg font-bold text-gray-900">
          Good morning! Here&apos;s your personalized briefing.
        </h3>
        <hr className="mb-6 border-gray-200" />

        {/* Career */}
        <div className="mb-6">
          <span className="mb-2 inline-block rounded border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-500">
            Career
          </span>
          <h4 className="mb-1 text-base font-bold text-gray-900">
            The 3 skills that will matter most in 2026
          </h4>
          <p className="text-sm leading-relaxed text-gray-500">
            Based on hiring trends across 500+ tech companies. Hint: it&apos;s not just about AI prompting (though that helps).
          </p>
        </div>

        {/* News */}
        <div className="mb-6">
          <span className="mb-2 inline-block rounded border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-500">
            News
          </span>
          <h4 className="mb-1 text-base font-bold text-gray-900">
            Fed signals rate cuts coming sooner than expected
          </h4>
          <p className="text-sm leading-relaxed text-gray-500">
            What this means for your mortgage, savings, and investment portfolio. Here&apos;s the 2-minute breakdown.
          </p>
        </div>

        {/* Life */}
        <div className="mb-6">
          <span className="mb-2 inline-block rounded border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-500">
            Life
          </span>
          <h4 className="mb-1 text-base font-bold text-gray-900">
            The morning routine backed by 47 studies
          </h4>
          <p className="text-sm leading-relaxed text-gray-500">
            Forget the 4AM wake-up hustle. Science says this simple habit beats all the productivity hacks.
          </p>
        </div>

        <hr className="mb-4 border-gray-200" />
        <p className="text-center text-sm italic text-teal-600">
          That&apos;s your daily drop. See you tomorrow.
        </p>
      </div>
    </div>
  )
}
