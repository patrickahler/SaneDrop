import { resend } from "./client"
import { render } from "@react-email/render"
import type { ReactElement } from "react"

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "drop@sanedrop.com"

export async function sendEmail({
  to,
  subject,
  template,
  tags,
}: {
  to: string
  subject: string
  template: ReactElement
  tags?: Array<{ name: string; value: string }>
}) {
  const html = await render(template)

  const { data, error } = await resend.emails.send({
    from: `SaneDrop <${FROM_EMAIL}>`,
    to,
    subject,
    html,
    tags,
    headers: {
      "List-Unsubscribe": `<${process.env.NEXT_PUBLIC_APP_URL}/dashboard/preferences>`,
    },
  })

  if (error) {
    console.error("Failed to send email:", error)
    throw error
  }

  return data
}
