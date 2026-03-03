import { Section, Text } from "@react-email/components"
import * as s from "./styles"

interface EmailDividerProps {
  label?: string
}

export function EmailDivider({ label }: EmailDividerProps) {
  return (
    <Section style={dividerSection}>
      <Text style={dividerLine}>
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      </Text>
      {label && <Text style={s.sectionLabel}>{label}</Text>}
    </Section>
  )
}

// ---- Local Styles ----

const dividerSection: React.CSSProperties = {
  padding: "8px 28px",
  backgroundColor: s.colors.white,
  textAlign: "center",
}

const dividerLine: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "14px",
  lineHeight: "14px",
  color: s.colors.grayBorder,
  margin: "0 0 6px 0",
  textAlign: "center",
  letterSpacing: "1px",
}
