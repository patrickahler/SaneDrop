import { Section, Text } from "@react-email/components"
import type { TalkingPointEmailSection } from "@/types/newsletter"
import * as s from "./styles"

type TalkingPointSectionProps = Omit<TalkingPointEmailSection, "type">

export function TalkingPointSection({
  emoji,
  quote,
  application,
}: TalkingPointSectionProps) {
  return (
    <Section style={s.sectionWhite}>
      {/* Section badge */}
      <Text style={badge}>{emoji} Talking Point</Text>

      {/* Quote */}
      <Section style={s.quoteBox}>
        <Text style={s.quoteText}>&ldquo;{quote}&rdquo;</Text>
      </Section>

      {/* Application */}
      <Text style={applicationText}>{application}</Text>
    </Section>
  )
}

// ---- Local Styles ----

const badge: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "13px",
  fontWeight: 700,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  color: s.colors.teal,
  margin: "0 0 12px 0",
}

const applicationText: React.CSSProperties = {
  ...s.bodyBase,
  fontStyle: "italic",
  color: s.colors.grayText,
  margin: "12px 0 0 0",
}
