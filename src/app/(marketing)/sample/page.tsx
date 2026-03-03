import { EmailPreview } from "@/components/marketing/EmailPreview"
import Link from "next/link"

export const metadata = {
  title: "Sample Email",
  description: "See what a personalized SaneDrop email looks like.",
}

export default function SamplePage() {
  return (
    <div className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="mb-3 text-3xl font-bold text-gray-900">
            Sample SaneDrop email
          </h1>
          <p className="text-gray-500">
            This is what a personalized daily email looks like for an entrepreneur
            dad in Hawaii who runs two businesses.
          </p>
        </div>

        <EmailPreview />

        <div className="mt-12 text-center">
          <p className="mb-4 text-gray-500">
            Yours will be tailored to YOUR roles, businesses, and preferences.
          </p>
          <Link
            href="/signup"
            className="inline-block rounded-lg bg-teal-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            Get Your First Drop &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}
