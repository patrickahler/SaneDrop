"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Plus,
  ChevronDown,
  ChevronRight,
  Check,
  X,
  Loader2,
} from "lucide-react"
import { formatShortDate } from "@/lib/utils"
import { SECTION_CATEGORIES } from "@/lib/constants"

interface Section {
  id: string
  section_category: string
  section_type: string
  section_label: string | null
  section_emoji: string | null
  content_json: Record<string, unknown>
  display_order: number
  approved: boolean
}

interface Newsletter {
  id: string
  edition_date: string
  status: string
  subject_line: string | null
  day_tagline: string | null
  send_count: number
  newsletter_sections: Section[]
}

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700",
  pending_review: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  scheduled: "bg-blue-100 text-blue-700",
  sending: "bg-purple-100 text-purple-700",
  sent: "bg-teal-100 text-teal-700",
  failed: "bg-red-100 text-red-700",
}

export default function ContentPage() {
  const [newsletters, setNewsletters] = useState<Newsletter[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [showSectionForm, setShowSectionForm] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const fetchNewsletters = useCallback(async () => {
    try {
      const res = await fetch("/api/newsletters")
      if (!res.ok) throw new Error("Failed to fetch newsletters")
      const data = await res.json()
      setNewsletters(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchNewsletters()
  }, [fetchNewsletters])

  // --- Create Newsletter ---
  const [newEdition, setNewEdition] = useState({
    edition_date: new Date().toISOString().split("T")[0],
    subject_line: "",
    day_tagline: "",
  })

  async function handleCreateNewsletter(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch("/api/newsletters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEdition),
      })
      if (!res.ok) throw new Error("Failed to create newsletter")
      setShowNewForm(false)
      setNewEdition({
        edition_date: new Date().toISOString().split("T")[0],
        subject_line: "",
        day_tagline: "",
      })
      await fetchNewsletters()
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error creating newsletter")
    } finally {
      setSaving(false)
    }
  }

  // --- Create Section ---
  const [newSection, setNewSection] = useState({
    section_category: "self_improvement" as string,
    section_type: "",
    section_label: "",
    section_emoji: "",
    content_json: "{}",
    approved: false,
  })

  async function handleCreateSection(newsletterId: string) {
    setSaving(true)
    try {
      let parsedJson: Record<string, unknown>
      try {
        parsedJson = JSON.parse(newSection.content_json)
      } catch {
        alert("Invalid JSON in content field")
        setSaving(false)
        return
      }

      const res = await fetch("/api/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newsletter_id: newsletterId,
          section_category: newSection.section_category,
          section_type: newSection.section_type,
          section_label: newSection.section_label || null,
          section_emoji: newSection.section_emoji || null,
          content_json: parsedJson,
          approved: newSection.approved,
        }),
      })
      if (!res.ok) throw new Error("Failed to create section")
      setShowSectionForm(null)
      setNewSection({
        section_category: "self_improvement",
        section_type: "",
        section_label: "",
        section_emoji: "",
        content_json: "{}",
        approved: false,
      })
      await fetchNewsletters()
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error creating section")
    } finally {
      setSaving(false)
    }
  }

  // --- Toggle Approve Section ---
  async function handleToggleApprove(section: Section) {
    try {
      const res = await fetch("/api/sections", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: section.id,
          approved: !section.approved,
        }),
      })
      if (!res.ok) throw new Error("Failed to update section")
      await fetchNewsletters()
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error updating section")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Content</h1>
        <p className="text-red-600">Error: {error}</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Content</h1>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="inline-flex items-center gap-1 px-3 py-2 bg-teal-600 text-white text-sm rounded-md hover:bg-teal-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create New Edition
        </button>
      </div>

      {/* New newsletter form */}
      {showNewForm && (
        <form
          onSubmit={handleCreateNewsletter}
          className="bg-white border border-gray-200 rounded-lg p-4 mb-6 space-y-3"
        >
          <h3 className="font-semibold text-gray-900">New Edition</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Date</label>
              <input
                type="date"
                value={newEdition.edition_date}
                onChange={(e) =>
                  setNewEdition({ ...newEdition, edition_date: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Subject Line
              </label>
              <input
                type="text"
                value={newEdition.subject_line}
                onChange={(e) =>
                  setNewEdition({ ...newEdition, subject_line: e.target.value })
                }
                placeholder="Today's subject..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Day Tagline
              </label>
              <input
                type="text"
                value={newEdition.day_tagline}
                onChange={(e) =>
                  setNewEdition({ ...newEdition, day_tagline: e.target.value })
                }
                placeholder="Start strong..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 bg-teal-600 text-white text-sm rounded-md hover:bg-teal-700 disabled:opacity-50"
            >
              {saving ? "Creating..." : "Create"}
            </button>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Newsletter list */}
      {newsletters.length === 0 ? (
        <p className="text-gray-400 text-sm">No editions yet.</p>
      ) : (
        <div className="space-y-2">
          {newsletters.map((nl) => {
            const isExpanded = expandedId === nl.id
            const sections = nl.newsletter_sections || []

            return (
              <div
                key={nl.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden"
              >
                {/* Edition header row */}
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : nl.id)
                  }
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    )}
                    <span className="font-medium text-sm text-gray-900">
                      {formatShortDate(nl.edition_date)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        STATUS_COLORS[nl.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {nl.status.replace("_", " ")}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{sections.length} sections</span>
                    <span>{nl.send_count} sends</span>
                  </div>
                </button>

                {/* Expanded: sections */}
                {isExpanded && (
                  <div className="border-t border-gray-200 px-4 py-3">
                    {nl.subject_line && (
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Subject:</span>{" "}
                        {nl.subject_line}
                      </p>
                    )}
                    {nl.day_tagline && (
                      <p className="text-sm text-gray-600 mb-3">
                        <span className="font-medium">Tagline:</span>{" "}
                        {nl.day_tagline}
                      </p>
                    )}

                    {/* Sections list */}
                    {sections.length === 0 ? (
                      <p className="text-sm text-gray-400 mb-3">
                        No sections yet.
                      </p>
                    ) : (
                      <div className="space-y-2 mb-3">
                        {sections
                          .sort((a, b) => a.display_order - b.display_order)
                          .map((sec) => (
                            <div
                              key={sec.id}
                              className="border border-gray-100 rounded p-3"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  {sec.section_emoji && (
                                    <span>{sec.section_emoji}</span>
                                  )}
                                  <span className="text-sm font-medium capitalize">
                                    {sec.section_category.replace("_", " ")}
                                  </span>
                                  <span className="text-xs text-gray-400">
                                    / {sec.section_type}
                                  </span>
                                  {sec.section_label && (
                                    <span className="text-xs text-gray-500">
                                      - {sec.section_label}
                                    </span>
                                  )}
                                </div>
                                <button
                                  onClick={() => handleToggleApprove(sec)}
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${
                                    sec.approved
                                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                  }`}
                                >
                                  {sec.approved ? (
                                    <>
                                      <Check className="h-3 w-3" /> Approved
                                    </>
                                  ) : (
                                    <>
                                      <X className="h-3 w-3" /> Not approved
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="text-xs text-gray-500 bg-gray-50 p-2 rounded overflow-x-auto max-h-32">
                                {JSON.stringify(sec.content_json, null, 2)}
                              </pre>
                            </div>
                          ))}
                      </div>
                    )}

                    {/* Add Section button / form */}
                    {showSectionForm === nl.id ? (
                      <div className="border border-gray-200 rounded-lg p-3 space-y-3">
                        <h4 className="font-semibold text-sm text-gray-900">
                          Add Section
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">
                              Category
                            </label>
                            <select
                              value={newSection.section_category}
                              onChange={(e) =>
                                setNewSection({
                                  ...newSection,
                                  section_category: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                            >
                              {SECTION_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat.replace("_", " ")}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">
                              Type
                            </label>
                            <input
                              type="text"
                              value={newSection.section_type}
                              onChange={(e) =>
                                setNewSection({
                                  ...newSection,
                                  section_type: e.target.value,
                                })
                              }
                              placeholder="e.g. parent, health, financial..."
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">
                              Label
                            </label>
                            <input
                              type="text"
                              value={newSection.section_label}
                              onChange={(e) =>
                                setNewSection({
                                  ...newSection,
                                  section_label: e.target.value,
                                })
                              }
                              placeholder="Section label"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">
                              Emoji
                            </label>
                            <input
                              type="text"
                              value={newSection.section_emoji}
                              onChange={(e) =>
                                setNewSection({
                                  ...newSection,
                                  section_emoji: e.target.value,
                                })
                              }
                              placeholder="e.g. 🧠"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">
                            Content JSON
                          </label>
                          <textarea
                            value={newSection.content_json}
                            onChange={(e) =>
                              setNewSection({
                                ...newSection,
                                content_json: e.target.value,
                              })
                            }
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
                          />
                        </div>
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={newSection.approved}
                            onChange={(e) =>
                              setNewSection({
                                ...newSection,
                                approved: e.target.checked,
                              })
                            }
                            className="rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                          />
                          Approve immediately
                        </label>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCreateSection(nl.id)}
                            disabled={saving || !newSection.section_type}
                            className="px-4 py-2 bg-teal-600 text-white text-sm rounded-md hover:bg-teal-700 disabled:opacity-50"
                          >
                            {saving ? "Saving..." : "Add Section"}
                          </button>
                          <button
                            onClick={() => setShowSectionForm(null)}
                            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowSectionForm(nl.id)}
                        className="inline-flex items-center gap-1 text-sm text-teal-700 hover:text-teal-800"
                      >
                        <Plus className="h-3 w-3" />
                        Add Section
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
