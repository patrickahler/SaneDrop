import { NextResponse } from "next/server"
import { getAppUrl } from "@/lib/utils"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params
  const appUrl = getAppUrl()

  // Redirect to signup page with referral code as query param
  return NextResponse.redirect(`${appUrl}/signup?ref=${encodeURIComponent(code)}`)
}
