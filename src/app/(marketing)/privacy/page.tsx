export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Privacy Policy</h1>
      <div className="space-y-4 text-sm text-gray-600">
        <p><em>Last updated: March 2026</em></p>
        <h2 className="text-lg font-semibold text-gray-900">What we collect</h2>
        <p>
          We collect the information you provide during onboarding (name, email, roles,
          businesses, preferences) to personalize your daily email. We also track email
          engagement (opens, clicks) to improve content quality.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">How we use it</h2>
        <p>
          Your data is used exclusively to generate and deliver your personalized SaneDrop
          newsletter. We do not sell, share, or rent your personal information to third parties.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Data storage</h2>
        <p>
          Your data is stored securely on Supabase (PostgreSQL) with row-level security
          policies ensuring you can only access your own data.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Your rights</h2>
        <p>
          You can update your preferences at any time from your dashboard. You can request
          a full data export or account deletion by contacting us at privacy@sanedrop.com.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
        <p>Questions? Email privacy@sanedrop.com.</p>
      </div>
    </div>
  )
}
