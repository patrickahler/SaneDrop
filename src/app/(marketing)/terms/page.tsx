export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Terms of Service</h1>
      <div className="space-y-4 text-sm text-gray-600">
        <p><em>Last updated: March 2026</em></p>
        <h2 className="text-lg font-semibold text-gray-900">Service</h2>
        <p>
          SaneDrop provides a personalized daily email newsletter service. By signing up,
          you agree to receive emails at your selected frequency and time.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Account</h2>
        <p>
          You are responsible for maintaining the security of your account. You must provide
          accurate information during onboarding for the service to function as intended.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Content</h2>
        <p>
          Newsletter content is generated using AI and curated sources. While we strive for
          accuracy, SaneDrop content is for informational purposes only and should not be
          considered professional advice (financial, medical, legal, etc.).
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Unsubscribe</h2>
        <p>
          You can unsubscribe at any time via the link in any email or from your dashboard
          preferences. We honor all unsubscribe requests immediately.
        </p>
        <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
        <p>Questions? Email support@sanedrop.com.</p>
      </div>
    </div>
  )
}
