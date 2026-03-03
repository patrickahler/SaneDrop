import { Section, Text, Link } from "@react-email/components"
import * as s from "./styles"

interface ReferralCTAProps {
  referralUrl: string
  referralCount: number
}

export function ReferralCTA({ referralUrl, referralCount }: ReferralCTAProps) {
  return (
    <Section style={referralWrapper}>
      {/* Headline */}
      <Text style={referralHeading}>Share SaneDrop, Unlock Rewards</Text>

      {/* Progress */}
      <Text style={progressText}>
        You&apos;ve referred{" "}
        <span style={progressCount}>{referralCount}</span>{" "}
        {referralCount === 1 ? "person" : "people"} so far.
      </Text>

      {/* Tiers */}
      <Text style={tiersText}>
        3 referrals = Premium features &middot; 10 referrals = Merch drop
        &middot; 25 referrals = VIP access
      </Text>

      {/* CTA Button */}
      <Section style={buttonWrap}>
        <Link href={referralUrl} style={s.buttonPrimary}>
          Share Your Link
        </Link>
      </Section>

      {/* Copyable link */}
      <Text style={linkPreview}>{referralUrl}</Text>
    </Section>
  )
}

// ---- Local Styles ----

const referralWrapper: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.tealLight,
  textAlign: "center",
  paddingTop: "28px",
  paddingBottom: "28px",
}

const referralHeading: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "20px",
  fontWeight: 700,
  lineHeight: "28px",
  color: s.colors.tealDark,
  margin: "0 0 8px 0",
  textAlign: "center",
}

const progressText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: s.colors.bodyText,
  margin: "0 0 6px 0",
  textAlign: "center",
}

const progressCount: React.CSSProperties = {
  fontWeight: 700,
  color: s.colors.teal,
}

const tiersText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "13px",
  lineHeight: "20px",
  color: s.colors.grayText,
  margin: "0 0 20px 0",
  textAlign: "center",
}

const buttonWrap: React.CSSProperties = {
  textAlign: "center",
  margin: "0 0 12px 0",
}

const linkPreview: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "12px",
  lineHeight: "18px",
  color: s.colors.grayText,
  margin: "0",
  textAlign: "center",
  wordBreak: "break-all",
}
