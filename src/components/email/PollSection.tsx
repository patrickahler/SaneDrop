import { Section, Text, Link } from "@react-email/components"
import type { PollEmailSection } from "@/types/newsletter"
import * as s from "./styles"

type PollSectionProps = Omit<PollEmailSection, "type">

export function PollSection({ question, options }: PollSectionProps) {
  return (
    <Section style={pollWrapper}>
      {/* Poll badge */}
      <Text style={pollBadge}>QUICK POLL</Text>

      {/* Question */}
      <Text style={questionText}>{question}</Text>

      {/* Options */}
      {options.map((option, index) => (
        <Link key={index} href={option.url} style={optionLink}>
          {option.label}
        </Link>
      ))}
    </Section>
  )
}

// ---- Local Styles ----

const pollWrapper: React.CSSProperties = {
  ...s.innerPadding,
  backgroundColor: s.colors.grayBg,
  textAlign: "center",
}

const pollBadge: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "2px",
  textTransform: "uppercase",
  color: s.colors.teal,
  margin: "0 0 8px 0",
  textAlign: "center",
}

const questionText: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "17px",
  fontWeight: 700,
  lineHeight: "26px",
  color: s.colors.darkText,
  margin: "0 0 16px 0",
  textAlign: "center",
}

const optionLink: React.CSSProperties = {
  fontFamily: s.fontFamily,
  display: "block",
  fontSize: "15px",
  fontWeight: 600,
  lineHeight: "22px",
  color: s.colors.teal,
  backgroundColor: s.colors.white,
  border: `2px solid ${s.colors.teal}`,
  borderRadius: "8px",
  padding: "14px 24px",
  margin: "0 auto 10px auto",
  textDecoration: "none",
  textAlign: "center",
  maxWidth: "400px",
  minHeight: "44px",
  boxSizing: "border-box",
}
