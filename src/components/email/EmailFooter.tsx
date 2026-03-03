import { Section, Text, Link } from "@react-email/components"
import * as s from "./styles"

interface EmailFooterProps {
  unsubscribeUrl: string
  preferencesUrl: string
  webVersionUrl: string
}

export function EmailFooter({
  unsubscribeUrl,
  preferencesUrl,
  webVersionUrl,
}: EmailFooterProps) {
  return (
    <Section style={footerWrapper}>
      {/* Links row */}
      <Text style={linksRow}>
        <Link href={webVersionUrl} style={s.footerLink}>
          View in browser
        </Link>
        {" \u00B7 "}
        <Link href={preferencesUrl} style={s.footerLink}>
          Update preferences
        </Link>
        {" \u00B7 "}
        <Link href={unsubscribeUrl} style={s.footerLink}>
          Unsubscribe
        </Link>
      </Text>

      {/* Brand line */}
      <Text style={s.footerText}>
        SaneDrop &mdash; Your daily dose of clarity.
      </Text>

      {/* Legal / address */}
      <Text style={legalText}>
        You&apos;re receiving this because you signed up at sanedrop.com.
        <br />
        SaneDrop, LLC &middot; Austin, TX
      </Text>
    </Section>
  )
}

// ---- Local Styles ----

const footerWrapper: React.CSSProperties = {
  padding: "28px 28px 36px 28px",
  backgroundColor: s.colors.grayBg,
  textAlign: "center",
}

const linksRow: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "13px",
  lineHeight: "20px",
  color: s.colors.grayText,
  margin: "0 0 12px 0",
  textAlign: "center",
}

const legalText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "11px",
  lineHeight: "16px",
  color: s.colors.grayTextLight,
  margin: "8px 0 0 0",
  textAlign: "center",
}
