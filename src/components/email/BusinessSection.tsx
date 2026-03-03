import { Section, Text } from "@react-email/components"
import type { BusinessEmailSection } from "@/types/newsletter"
import * as s from "./styles"

type BusinessSectionProps = Omit<BusinessEmailSection, "type">

export function BusinessSection({
  businessName,
  industry,
  emoji,
  heading,
  body,
}: BusinessSectionProps) {
  return (
    <Section style={s.sectionGray}>
      {/* Business badge */}
      <Text style={businessBadge}>
        {businessName} ({industry}) {emoji}
      </Text>

      {/* Heading */}
      <Text style={s.heading2}>{heading}</Text>

      {/* Body */}
      <Text style={s.bodyBase}>{body}</Text>
    </Section>
  )
}

// ---- Local Styles ----

const businessBadge: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: "22px",
  color: s.colors.tealDark,
  margin: "0 0 10px 0",
}
