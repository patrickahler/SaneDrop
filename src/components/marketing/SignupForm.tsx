"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

export function SignupForm({ buttonText = "Subscribe For Free" }: { buttonText?: string }) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const supabase = createClient()

  async function handleEmailSignup(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    setMessage("")

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/callback?redirect=/onboard`,
      },
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage("Check your email for a link to get started!")
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={handleEmailSignup} className="flex w-full max-w-lg gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Add your email address"
          className="flex-1 rounded-full border border-gray-300 px-5 py-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="whitespace-nowrap rounded-full bg-teal-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-50"
        >
          {buttonText}
        </button>
      </form>

      {message && (
        <p className="text-sm text-gray-600">{message}</p>
      )}
    </div>
  )
}
