import Link from "next/link"

export const metadata = {
  title: "Set up your SaneDrop",
}

export default function OnboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-teal-600">
            SaneDrop
          </Link>
        </div>
      </div>
      <main className="mx-auto max-w-2xl px-4 py-8">{children}</main>
    </div>
  )
}
