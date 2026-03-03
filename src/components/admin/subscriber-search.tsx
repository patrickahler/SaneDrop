"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import Link from "next/link"
import { formatShortDate } from "@/lib/utils"

interface SubscriberRow {
  id: string
  first_name: string
  email: string
  status: string
  plan: string
  created_at: string
}

const STATUS_COLORS: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  paused: "bg-yellow-100 text-yellow-700",
  churned: "bg-red-100 text-red-700",
  bounced: "bg-gray-100 text-gray-700",
  onboarding: "bg-blue-100 text-blue-700",
}

export default function SubscriberSearch({
  subscribers,
}: {
  subscribers: SubscriberRow[]
}) {
  const [query, setQuery] = useState("")

  const filtered = subscribers.filter((s) => {
    const q = query.toLowerCase()
    return (
      s.first_name?.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q)
    )
  })

  return (
    <div>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name, email, or status..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left px-4 py-3 font-medium text-gray-600">
                Name
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">
                Email
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">
                Status
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">
                Join Date
              </th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">
                Plan
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  No subscribers found.
                </td>
              </tr>
            ) : (
              filtered.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/subscribers/${sub.id}`}
                      className="text-teal-700 hover:underline font-medium"
                    >
                      {sub.first_name || "—"}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{sub.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        STATUS_COLORS[sub.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {formatShortDate(sub.created_at)}
                  </td>
                  <td className="px-4 py-3 text-gray-600 capitalize">
                    {sub.plan}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-2 text-xs text-gray-400">
        Showing {filtered.length} of {subscribers.length} subscribers
      </p>
    </div>
  )
}
