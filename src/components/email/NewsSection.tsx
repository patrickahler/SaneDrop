import { Section, Text, Link } from "@react-email/components"
import type { NewsEmailSection } from "@/types/newsletter"
import * as s from "./styles"

type NewsSectionProps = Omit<NewsEmailSection, "type">

export function NewsSection({
  categoryName,
  emoji,
  headlines,
}: NewsSectionProps) {
  return (
    <Section style={s.sectionWhite}>
      {/* Category header */}
      <Text style={categoryHeader}>
        {categoryName} {emoji}
      </Text>

      {/* Numbered headlines */}
      {headlines.map((headline, index) => (
        <Text key={index} style={headlineRow}>
          <span style={headlineNumber}>{index + 1}.</span>{" "}
          {headline.url ? (
            <Link href={headline.url} style={headlineLink}>
              {headline.text}
            </Link>
          ) : (
            <span>{headline.text}</span>
          )}
        </Text>
      ))}
    </Section>
  )
}

// ---- Local Styles ----

const categoryHeader: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: "24px",
  color: s.colors.darkText,
  margin: "0 0 12px 0",
}

const headlineRow: React.CSSProperties = {
  fontFamily: s.fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: s.colors.bodyText,
  margin: "0 0 10px 0",
  paddingLeft: "4px",
}

const headlineNumber: React.CSSProperties = {
  fontWeight: 700,
  color: s.colors.teal,
}

const headlineLink: React.CSSProperties = {
  color: s.colors.teal,
  textDecoration: "underline",
}
