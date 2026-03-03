import { Section, Text } from "@react-email/components"
import type { IndustryShiftEmailSection } from "@/types/newsletter"
import * as s from "./styles"

type IndustryShiftSectionProps = Omit<IndustryShiftEmailSection, "type">

export function IndustryShiftSection({
  industries,
  emoji,
  heading,
  body,
}: IndustryShiftSectionProps) {
  return (
    <Section style={s.sectionGray}>
      {/* Industries label */}
      <Text style={industriesBadge}>
        {emoji} {industries.join(" + ")}
      </Text>

      {/* Heading */}
      <Text style={s.heading2}>{heading}</Text>

      {/* Body */}
      <Text style={s.bodyBase}>{body}</Text>
    </Section>
  )
}

// ---- Local Styles ----

const industriesBadge: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: "22px",
  color: s.colors.tealDark,
  margin: "0 0 10px 0",
}
