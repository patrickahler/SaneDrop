"use client"

import { useState } from "react"
import { MessageSquare, Send, Loader2, Check } from "lucide-react"

export default function FeedbackPage() {
  const [comment, setComment] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!comment.trim()) return

    setSubmitting(true)
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment: comment.trim() }),
      })

      if (!res.ok) throw new Error("Failed to submit")

      setSubmitted(true)
      setComment("")
      setTimeout(() => setSubmitted(false), 5000)
    } catch {
      alert("Failed to submit feedback. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Feedback</h1>
        <p className="mt-1 text-gray-500">
          Help us make SaneDrop better. We read every submission.
        </p>
      </div>

      {submitted ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-teal-200 bg-teal-50 py-12 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100">
            <Check className="h-7 w-7 text-teal-600" />
          </div>
          <h3 className="text-lg font-semibold text-teal-800">
            Thank you!
          </h3>
          <p className="mt-1 max-w-sm text-sm text-teal-600">
            Your feedback has been submitted. We appreciate you taking the time
            to help us improve.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 text-sm font-medium text-teal-700 underline hover:text-teal-800"
          >
            Submit more feedback
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50">
                <MessageSquare className="h-5 w-5 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  What&apos;s on your mind?
                </h3>
                <p className="text-sm text-gray-500">
                  Feature ideas, content suggestions, or anything else.
                </p>
              </div>
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="I'd love it if SaneDrop..."
              rows={6}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !comment.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {submitting ? "Submitting..." : "Submit feedback"}
          </button>
        </form>
      )}
    </div>
  )
}
