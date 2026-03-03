import { CheckCircle, XCircle } from "lucide-react"

interface EnvCheck {
  name: string
  envVar: string
  configured: boolean
}

const CRON_JOBS = [
  {
    path: "/api/cron/aggregate",
    schedule: "0 2 * * *",
    description: "Aggregate content from sources",
  },
  {
    path: "/api/cron/generate",
    schedule: "0 4 * * *",
    description: "Generate newsletter editions",
  },
  {
    path: "/api/cron/send",
    schedule: "0 5,6,7,8,11,12,18,19 * * *",
    description: "Send newsletters at delivery times",
  },
  {
    path: "/api/cron/learn",
    schedule: "0 0 * * 0",
    description: "Learn from engagement data (weekly)",
  },
]

export default function SettingsPage() {
  const envChecks: EnvCheck[] = [
    {
      name: "Supabase URL",
      envVar: "NEXT_PUBLIC_SUPABASE_URL",
      configured: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    },
    {
      name: "Supabase Anon Key",
      envVar: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      configured: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    },
    {
      name: "Supabase Service Role Key",
      envVar: "SUPABASE_SERVICE_ROLE_KEY",
      configured: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    },
    {
      name: "Resend API Key",
      envVar: "RESEND_API_KEY",
      configured: !!process.env.RESEND_API_KEY,
    },
    {
      name: "PostHog Key",
      envVar: "NEXT_PUBLIC_POSTHOG_KEY",
      configured: !!process.env.NEXT_PUBLIC_POSTHOG_KEY,
    },
    {
      name: "PostHog Host",
      envVar: "NEXT_PUBLIC_POSTHOG_HOST",
      configured: !!process.env.NEXT_PUBLIC_POSTHOG_HOST,
    },
    {
      name: "Admin User IDs",
      envVar: "ADMIN_USER_IDS",
      configured: !!process.env.ADMIN_USER_IDS,
    },
    {
      name: "App URL",
      envVar: "NEXT_PUBLIC_APP_URL",
      configured: !!process.env.NEXT_PUBLIC_APP_URL,
    },
  ]

  const adminIds = (process.env.ADMIN_USER_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Environment Variables */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">
            Environment Variables
          </h2>
          <div className="space-y-2">
            {envChecks.map((check) => (
              <div
                key={check.envVar}
                className="flex items-center justify-between py-1"
              >
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    {check.name}
                  </p>
                  <p className="text-xs text-gray-400 font-mono">
                    {check.envVar}
                  </p>
                </div>
                {check.configured ? (
                  <span className="inline-flex items-center gap-1 text-xs text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    Configured
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-red-500">
                    <XCircle className="h-4 w-4" />
                    Not set
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Cron Jobs */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">
            Cron Jobs (vercel.json)
          </h2>
          <div className="space-y-3">
            {CRON_JOBS.map((job) => (
              <div key={job.path} className="border border-gray-100 rounded p-3">
                <p className="text-sm font-medium text-gray-700">{job.path}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {job.description}
                </p>
                <p className="text-xs text-gray-400 font-mono mt-1">
                  {job.schedule}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Admin User IDs */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-900 mb-3">Admin Users</h2>
          {adminIds.length === 0 ? (
            <p className="text-sm text-gray-400">
              No admin user IDs configured.
            </p>
          ) : (
            <div className="space-y-1">
              {adminIds.map((id) => (
                <p key={id} className="text-sm text-gray-600 font-mono">
                  {id}
                </p>
              ))}
            </div>
          )}
          <p className="text-xs text-gray-400 mt-2">
            Set via ADMIN_USER_IDS environment variable (comma-separated).
          </p>
        </div>
      </div>
    </div>
  )
}
