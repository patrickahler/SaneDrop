import { Section, Text } from "@react-email/components"
import type { SelfImprovementEmailSection } from "@/types/newsletter"
import * as s from "./styles"

type SelfImprovementSectionProps = Omit<SelfImprovementEmailSection, "type">

export function SelfImprovementSection({
  roleLabel,
  roleEmoji,
  heading,
  body,
  actionItem,
}: SelfImprovementSectionProps) {
  return (
    <Section style={s.sectionWhite}>
      {/* Role badge */}
      <Text style={roleBadge}>
        {roleEmoji} {roleLabel}
      </Text>

      {/* Heading */}
      <Text style={s.heading2}>{heading}</Text>

      {/* Body */}
      <Text style={s.bodyBase}>{body}</Text>

      {/* Action Item */}
      {actionItem && (
        <Section style={s.actionBox}>
          <Text style={s.actionLabel}>ACTION ITEM</Text>
          <Text style={s.actionText}>{actionItem}</Text>
        </Section>
      )}
    </Section>
  )
}

// ---- Local Styles ----

const roleBadge: React.CSSProperties = {
  fontFamily: s.fontFamily,
  display: "inline-block",
  fontSize: "13px",
  fontWeight: 700,
  lineHeight: "20px",
  padding: "4px 14px",
  borderRadius: "999px",
  backgroundColor: s.colors.tealLight,
  color: s.colors.tealDark,
  margin: "0 0 12px 0",
}
