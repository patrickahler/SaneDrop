"use client"

export function EmailPreview() {
  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
      <div className="border-l-4 border-teal-500 p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Daily Digest &middot; Monday, January 19, 2026
          </p>
          <p className="mt-1 text-xs text-gray-400">
            5-minute read. Start the week tight and intentional.
          </p>
        </div>

        {/* Self Improvement */}
        <div className="mb-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-300">
            ━━━ SELF IMPROVEMENT ━━━
          </p>

          <div className="mb-4">
            <p className="mb-1 text-sm font-semibold text-gray-900">Dad 👨‍👦</p>
            <p className="text-sm leading-relaxed text-gray-600">
              <strong>Action: Do a quiet competence rep.</strong> Invite your kid to help with
              a real task. Say: &quot;Watch once. Then you do it. I&apos;ll stay close.&quot; Do not
              praise mid-task. At the end say: &quot;You handled that.&quot;
            </p>
          </div>

          <div className="mb-4">
            <p className="mb-1 text-sm font-semibold text-gray-900">Husband 💍</p>
            <p className="text-sm leading-relaxed text-gray-600">
              <strong>One move: Reduce decision load.</strong> Say: &quot;I&apos;ve already decided
              dinner and timing. You&apos;re off the hook.&quot; Then execute. Removing small
              decisions builds connection faster than emotional processing on busy days.
            </p>
          </div>

          <div className="mb-4">
            <p className="mb-1 text-sm font-semibold text-gray-900">Health 🧠</p>
            <p className="text-sm leading-relaxed text-gray-600">
              <strong>Measurable target:</strong> Strength + mobility combo: 25 minutes total.
              15 min compound lifts, 10 min posture work. Directly supports longevity, posture,
              and energy.
            </p>
          </div>
        </div>

        {/* Business */}
        <div className="mb-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-300">
            ━━━ BUSINESS IMPROVEMENT ━━━
          </p>

          <div className="mb-4">
            <p className="mb-1 text-sm font-semibold text-gray-900">Baby Blues (E-commerce) 🍼</p>
            <p className="text-sm leading-relaxed text-gray-600">
              <strong>Strategic lens: Reduce buyer anxiety velocity.</strong> The faster
              uncertainty appears after checkout, the more refunds rise. Elite brands manage
              the first 72 hours post-purchase with clear &quot;what happens next&quot; messaging.
            </p>
          </div>

          <div className="mb-4">
            <p className="mb-1 text-sm font-semibold text-gray-900">Castle (Hotel Biz Dev) 🏨</p>
            <p className="text-sm leading-relaxed text-gray-600">
              <strong>BD coaching: Lead with operational clarity, not vision.</strong> Owners
              want to know: Who decides when something goes wrong. How fast information moves.
              Frame Castle as the system that keeps performance stable.
            </p>
          </div>
        </div>

        {/* News */}
        <div className="mb-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-300">
            ━━━ NEWS ━━━
          </p>

          <div className="mb-3">
            <p className="mb-1 text-sm font-semibold text-gray-900">Money 💵</p>
            <ol className="space-y-0.5 text-sm text-gray-600">
              <li>1. Markets open cautious as investors reassess growth vs stability.</li>
              <li>2. Credit remains tight for commercial real estate tied to hospitality.</li>
              <li>3. Capital favors cash-flow predictability over expansion stories.</li>
            </ol>
          </div>

          <div className="mb-3">
            <p className="mb-1 text-sm font-semibold text-gray-900">Hawai&#699;i 🌺</p>
            <ol className="space-y-0.5 text-sm text-gray-600">
              <li>1. Waikiki retail adjusting after major duty-free exits.</li>
              <li>2. Luxury travel outperforms mass international tourism.</li>
              <li>3. Hotels expand automation to offset labor constraints.</li>
            </ol>
          </div>
        </div>

        {/* Talking Point */}
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-300">
            ━━━ DAILY TALKING POINT ━━━
          </p>
          <p className="mb-1 text-sm font-semibold text-gray-900">🗣️</p>
          <p className="text-sm italic text-gray-700">
            &quot;Speed matters, but clarity decides.&quot;
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Apply it today. In family, health, and business, fewer decisions done well
            beat many done fast.
          </p>
        </div>
      </div>
    </div>
  )
}
