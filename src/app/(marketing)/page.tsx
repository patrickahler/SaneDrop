import { SignupForm } from "@/components/marketing/SignupForm"
import { EmailPreview } from "@/components/marketing/EmailPreview"
import { MapPin, Sparkles, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pb-16 pt-20 sm:px-6 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Your daily dose of sanity.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-500">
            A personalized daily email that makes you better at the roles that matter —
            parent, partner, professional, person. No noise. Just what moves the needle.
          </p>
          <div className="mt-10">
            <SignupForm />
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Join readers who replaced doom-scrolling with clarity
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-gray-900">
            How it works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">1. Map your life</h3>
              <p className="text-sm text-gray-500">
                2-minute onboarding captures your roles, businesses, and goals. This powers everything.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">2. AI curates your drop</h3>
              <p className="text-sm text-gray-500">
                We pull the best from 1000+ sources, filtered for YOU. Not generic. Not one-size-fits-all.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">3. Read in 2 minutes</h3>
              <p className="text-sm text-gray-500">
                Wake up to a personalized briefing with concrete actions, not a chaotic feed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Email Preview */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-2xl font-bold text-gray-900">
            See what you&apos;ll get
          </h2>
          <p className="mb-12 text-center text-gray-500">
            Every email is built around YOUR life. Here&apos;s a sample for an entrepreneur dad in Hawaii.
          </p>
          <EmailPreview />
        </div>
      </section>

      {/* Content Pillars */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-gray-900">
            What&apos;s inside your drop
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-2 text-2xl">🎯</p>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Self-Improvement</h3>
              <p className="text-sm text-gray-500">
                Coaching for your real roles: parent, partner, health, faith, growth.
                Each section ends with a concrete action.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-2 text-2xl">💼</p>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Business Intelligence</h3>
              <p className="text-sm text-gray-500">
                Tactical advice for YOUR businesses by name, not generic tips.
                Industry-specific strategies matched to your stage and challenges.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-2 text-2xl">📰</p>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">News Briefing</h3>
              <p className="text-sm text-gray-500">
                30-second category briefings: markets, world, national, local.
                Three headlines per category. No noise.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <p className="mb-2 text-2xl">🗣️</p>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Daily Catalyst</h3>
              <p className="text-sm text-gray-500">
                One talking point. One action. Start every day with clarity
                and a move you can make right now.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            Ready for your daily dose of sanity?
          </h2>
          <p className="mb-8 text-gray-500">
            Takes 2 minutes to set up. Your first drop arrives tomorrow morning.
          </p>
          <SignupForm />
        </div>
      </section>
    </>
  )
}
