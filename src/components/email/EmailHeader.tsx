import { Section, Text } from "@react-email/components"
import * as s from "./styles"

interface EmailHeaderProps {
  editionDate: string
  readingLength: string
  dayTagline: string
}

export function EmailHeader({
  editionDate,
  readingLength,
  dayTagline,
}: EmailHeaderProps) {
  return (
    <Section style={headerSection}>
      {/* Logo */}
      <Text style={logoText}>
        <span style={logoSane}>Sane</span>
        <span style={logoDrop}>Drop</span>
      </Text>

      {/* Tagline of the day */}
      <Text style={taglineText}>{dayTagline}</Text>

      {/* Meta line: date + reading time */}
      <Text style={metaText}>
        {editionDate} &middot; {readingLength} read
      </Text>
    </Section>
  )
}

// ---- Local Styles ----

const headerSection: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.white,
  textAlign: "center",
  paddingTop: "32px",
  paddingBottom: "20px",
}

const logoText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "32px",
  fontWeight: 800,
  lineHeight: "38px",
  margin: "0 0 8px 0",
  textAlign: "center",
}

const logoSane: React.CSSProperties = {
  color: s.colors.darkText,
}

const logoDrop: React.CSSProperties = {
  color: s.colors.teal,
}

const taglineText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "22px",
  color: s.colors.bodyText,
  fontStyle: "italic",
  margin: "0 0 6px 0",
  textAlign: "center",
}

const metaText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "13px",
  lineHeight: "20px",
  color: s.colors.grayText,
  margin: "0",
  textAlign: "center",
}
