import { SignupForm } from "@/components/marketing/SignupForm"
import { EmailPreview } from "@/components/marketing/EmailPreview"
import { Logo } from "@/components/marketing/Logo"
import { Users, Zap, FileText } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pb-16 pt-20 sm:px-6 sm:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Stop scrolling.
              <br />
              Start <span className="text-teal-500">growing.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-gray-500">
              A hyper-personalized daily newsletter curated just for your career, your goals, and your life. Powered by AI, delivered every morning.
            </p>
            <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Join the #1 newsletter for personal growth
            </p>
            <div className="mt-4">
              <SignupForm />
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Read by 250,000+ smart professionals from Google, Meta, and more.
            </p>
          </div>

          {/* Right - Mock terminal window */}
          <div className="relative hidden lg:block">
            {/* Star badge */}
            <div className="absolute -right-2 -top-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/80 text-white shadow-md">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-4 py-3">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-gray-400">sane_drop.exe</span>
                <div className="w-12" />
              </div>
              {/* Window content */}
              <div className="flex flex-col items-center px-8 py-10">
                <Logo size="default" />
                <h3 className="mt-6 text-lg font-bold text-gray-900">Your Personal Edge</h3>
                <p className="mt-2 text-sm italic text-teal-600">
                  &quot;The only newsletter that actually knows who I am.&quot;
                </p>
                <div className="mt-5 flex gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600">
                    <svg className="h-3 w-3 text-teal-500" fill="currentColor" viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
                    Career
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600">
                    <svg className="h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                    News
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600">
                    <svg className="h-3 w-3 text-pink-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    Life
                  </span>
                </div>
              </div>
            </div>

            {/* Growth stat badge */}
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-white px-4 py-3 shadow-lg">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Growth Stat</p>
              <p className="text-lg font-bold text-teal-600">+127% <span className="text-teal-400">↗</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Features - 3 cards */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-dashed border-gray-200 bg-white p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-pink-100">
              <Users className="h-5 w-5 text-pink-400" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-900">Deeply Personal</h3>
            <p className="text-sm leading-relaxed text-gray-500">
              We ask the deep questions to understand your situation, ensuring advice is actually relevant to you.
            </p>
          </div>
          <div className="rounded-xl border border-dashed border-gray-200 bg-white p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-100">
              <Zap className="h-5 w-5 text-teal-500" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-900">Career Accelerant</h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Specific insights for your job title and industry to help you perform better and reach your goals.
            </p>
          </div>
          <div className="rounded-xl border border-dashed border-gray-200 bg-white p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
              <FileText className="h-5 w-5 text-amber-500" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-gray-900">Smart News</h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Only the news that impacts your location and industry. No noise, just signal.
            </p>
          </div>
        </div>
      </section>

      {/* Sample Email Preview */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-3 text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            What you&apos;ll get each morning
          </h2>
          <p className="mb-8 text-center text-gray-500">
            A sample of what lands in your inbox every day.
          </p>
          <div className="mb-10 flex items-center justify-center gap-2">
            <span className="text-sm text-gray-400">Your categories:</span>
            <span className="rounded-md bg-teal-600 px-3 py-1 text-xs font-semibold text-white">Career</span>
            <span className="rounded-md bg-slate-800 px-3 py-1 text-xs font-semibold text-white">News</span>
            <span className="rounded-md border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-600">Life</span>
          </div>
          <EmailPreview />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Ready to start <span className="text-teal-500">growing?</span>
          </h2>
          <p className="mb-8 text-gray-500">
            Join thousands of professionals who start each day with personalized insights.
          </p>
          <div className="flex justify-center">
            <SignupForm buttonText="Get Started Free" />
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Free forever. Unsubscribe anytime. No spam, ever.
          </p>
        </div>
      </section>
    </>
  )
}
