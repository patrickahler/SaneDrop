import type { Metadata } from "next"
import localFont from "next/font/local"
import { AnalyticsProvider } from "@/lib/analytics/provider"
import "./globals.css"

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "SaneDrop — Your daily dose of sanity",
    template: "%s | SaneDrop",
  },
  description:
    "A personalized daily email that makes you better at the roles that matter — parent, partner, professional, person. No noise. Just what moves the needle.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "SaneDrop — Your daily dose of sanity",
    description:
      "A personalized daily email that makes you better at the roles that matter.",
    siteName: "SaneDrop",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
      </body>
    </html>
  )
}
