import Link from "next/link"
import { Logo, LogoWhite } from "@/components/marketing/Logo"
import { User } from "lucide-react"

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              <User className="h-4 w-4" />
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
            >
              Subscribe
            </Link>
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="bg-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <LogoWhite />
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
              <Link href="/terms" className="hover:text-white">Terms</Link>
              <Link
                href="/login"
                className="flex items-center gap-1 hover:text-white"
              >
                <span>&rarr;</span> Login
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
