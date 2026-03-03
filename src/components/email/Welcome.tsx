import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Preview,
} from "@react-email/components"
import type { WelcomeEmailProps } from "@/types/newsletter"
import * as s from "./styles"

export function Welcome({
  firstName,
  deliveryTime,
  frequency,
  roles,
  businesses,
  newsCategories,
  referralUrl,
}: WelcomeEmailProps) {
  const previewText = `Welcome to SaneDrop, ${firstName}! Your first drop is coming soon.`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={bodyStyle}>
        <Container style={s.container}>
          {/* ---- Logo ---- */}
          <Section style={logoSection}>
            <Text style={logoText}>
              <span style={logoSane}>Sane</span>
              <span style={logoDrop}>Drop</span>
            </Text>
          </Section>

          {/* ---- Welcome Hero ---- */}
          <Section style={heroSection}>
            <Text style={heroHeading}>
              Welcome aboard, {firstName}.
            </Text>
            <Text style={heroSubtext}>
              You just made the smartest decision of your morning routine.
              SaneDrop is your daily dose of clarity — personalized insights
              delivered to help you grow as a person, level up your business,
              and stay sharp on the news that matters.
            </Text>
          </Section>

          {/* ---- Your Setup ---- */}
          <Section style={setupSection}>
            <Text style={setupHeading}>Here&apos;s what we set up for you:</Text>

            {/* Delivery */}
            <Section style={setupRow}>
              <Text style={setupLabel}>Delivery</Text>
              <Text style={setupValue}>
                {formatFrequency(frequency)}, {formatDeliveryTime(deliveryTime)}
              </Text>
            </Section>

            {/* Roles */}
            {roles.length > 0 && (
              <Section style={setupRow}>
                <Text style={setupLabel}>Your Roles</Text>
                <Text style={setupValue}>{roles.join(", ")}</Text>
              </Section>
            )}

            {/* Businesses */}
            {businesses.length > 0 && (
              <Section style={setupRow}>
                <Text style={setupLabel}>Your Businesses</Text>
                <Text style={setupValue}>{businesses.join(", ")}</Text>
              </Section>
            )}

            {/* News */}
            {newsCategories.length > 0 && (
              <Section style={setupRow}>
                <Text style={setupLabel}>News Categories</Text>
                <Text style={setupValue}>{newsCategories.join(", ")}</Text>
              </Section>
            )}
          </Section>

          {/* ---- What to Expect ---- */}
          <Section style={s.sectionWhite}>
            <Text style={s.heading2}>What to expect</Text>

            <Text style={expectItem}>
              <span style={expectEmoji}>1.</span>{" "}
              <span style={expectBold}>Self Improvement</span> — Personalized
              tips for every role you play: parent, spouse, health, growth.
            </Text>
            <Text style={expectItem}>
              <span style={expectEmoji}>2.</span>{" "}
              <span style={expectBold}>Business Improvement</span> — Tactical
              insights for your specific businesses and industries.
            </Text>
            <Text style={expectItem}>
              <span style={expectEmoji}>3.</span>{" "}
              <span style={expectBold}>Curated News</span> — Headlines that
              matter, zero noise. Filtered to your interests.
            </Text>
            <Text style={expectItem}>
              <span style={expectEmoji}>4.</span>{" "}
              <span style={expectBold}>Talking Points</span> — Smart
              conversation starters to use at dinner or in meetings.
            </Text>
          </Section>

          {/* ---- Referral CTA ---- */}
          <Section style={referralSection}>
            <Text style={referralHeading}>
              Know someone who needs more clarity?
            </Text>
            <Text style={referralBody}>
              Share SaneDrop and unlock premium features. 3 referrals gets you
              started.
            </Text>
            <Section style={buttonWrap}>
              <Link href={referralUrl} style={s.buttonPrimary}>
                Share SaneDrop
              </Link>
            </Section>
          </Section>

          {/* ---- Closing ---- */}
          <Section style={closingSection}>
            <Text style={closingText}>
              Your first drop lands soon. Keep an eye on your inbox.
            </Text>
            <Text style={closingSignoff}>
              Stay sharp,
              <br />
              The SaneDrop Team
            </Text>
          </Section>

          {/* ---- Footer ---- */}
          <Section style={footerWrapper}>
            <Text style={s.footerText}>
              SaneDrop &mdash; Your daily dose of clarity.
            </Text>
            <Text style={legalText}>
              You&apos;re receiving this because you signed up at sanedrop.com.
              <br />
              SaneDrop, LLC &middot; Austin, TX
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

// ============================================
// Helpers
// ============================================

function formatFrequency(freq: string): string {
  switch (freq) {
    case "daily":
      return "Every day"
    case "weekdays":
      return "Weekdays"
    case "weekly":
      return "Once a week"
    default:
      return freq
  }
}

function formatDeliveryTime(time: string): string {
  switch (time) {
    case "early_bird":
      return "5:00 AM"
    case "morning":
      return "7:00 AM"
    case "midday":
      return "12:00 PM"
    case "evening":
      return "6:00 PM"
    default:
      return time
  }
}

// ============================================
// Local Styles
// ============================================

const bodyStyle: React.CSSProperties = {
  backgroundColor: "#E5E7EB",
  margin: "0",
  padding: "32px 0",
  fontFamily: s.fontFamily,
}

const logoSection: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.white,
  textAlign: "center",
  paddingTop: "32px",
  paddingBottom: "12px",
}

const logoText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "32px",
  fontWeight: 800,
  lineHeight: "38px",
  margin: "0",
  textAlign: "center",
}

const logoSane: React.CSSProperties = {
  color: s.colors.darkText,
}

const logoDrop: React.CSSProperties = {
  color: s.colors.teal,
}

const heroSection: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.white,
  paddingTop: "8px",
  paddingBottom: "24px",
}

const heroHeading: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "24px",
  fontWeight: 700,
  lineHeight: "32px",
  color: s.colors.darkText,
  margin: "0 0 12px 0",
}

const heroSubtext: React.CSSProperties = {
  ...s.bodyLarge,
  margin: "0",
}

const setupSection: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.grayBg,
}

const setupHeading: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: "24px",
  color: s.colors.darkText,
  margin: "0 0 16px 0",
}

const setupRow: React.CSSProperties = {
  marginBottom: "12px",
}

const setupLabel: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "1px",
  textTransform: "uppercase",
  color: s.colors.teal,
  margin: "0 0 2px 0",
}

const setupValue: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: s.colors.bodyText,
  margin: "0",
}

const expectItem: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: s.colors.bodyText,
  margin: "0 0 12px 0",
}

const expectEmoji: React.CSSProperties = {
  fontWeight: 700,
  color: s.colors.teal,
}

const expectBold: React.CSSProperties = {
  fontWeight: 700,
  color: s.colors.darkText,
}

const referralSection: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.tealLight,
  textAlign: "center",
  paddingTop: "28px",
  paddingBottom: "28px",
}

const referralHeading: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "18px",
  fontWeight: 700,
  lineHeight: "26px",
  color: s.colors.tealDark,
  margin: "0 0 6px 0",
  textAlign: "center",
}

const referralBody: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: s.colors.bodyText,
  margin: "0 0 20px 0",
  textAlign: "center",
}

const buttonWrap: React.CSSProperties = {
  textAlign: "center",
}

const closingSection: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.white,
  paddingTop: "28px",
  paddingBottom: "24px",
}

const closingText: React.CSSProperties = {
  ...s.bodyBase,
  margin: "0 0 16px 0",
}

const closingSignoff: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  fontWeight: 600,
  color: s.colors.darkText,
  margin: "0",
}

const footerWrapper: React.CSSProperties = {
  padding: "24px 28px 32px 28px",
  backgroundColor: s.colors.grayBg,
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

export default Welcome
