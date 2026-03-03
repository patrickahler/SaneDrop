import Link from "next/link"

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-xl font-bold text-teal-600">
            SaneDrop
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div>
              <p className="text-lg font-bold text-teal-600">SaneDrop</p>
              <p className="mt-1 text-sm text-gray-500">Your daily dose of sanity.</p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-gray-500">
              <Link href="/about" className="hover:text-gray-700">About</Link>
              <Link href="/privacy" className="hover:text-gray-700">Privacy</Link>
              <Link href="/terms" className="hover:text-gray-700">Terms</Link>
              <Link href="/sample" className="hover:text-gray-700">Sample</Link>
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-gray-400">
            Powered by humans + AI &middot; &copy; {new Date().getFullYear()} SaneDrop
          </p>
        </div>
      </footer>
    </div>
  )
}
