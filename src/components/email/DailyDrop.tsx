import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Preview,
} from "@react-email/components"
import type {
  DailyDropProps,
  EmailSection,
  SelfImprovementEmailSection,
  BusinessEmailSection,
  IndustryShiftEmailSection,
  NewsEmailSection,
  TalkingPointEmailSection,
  PollEmailSection,
} from "@/types/newsletter"
import * as s from "./styles"
import { EmailHeader } from "./EmailHeader"
import { EmailDivider } from "./EmailDivider"
import { SelfImprovementSection } from "./SelfImprovementSection"
import { BusinessSection } from "./BusinessSection"
import { IndustryShiftSection } from "./IndustryShiftSection"
import { NewsSection } from "./NewsSection"
import { TalkingPointSection } from "./TalkingPointSection"
import { PollSection } from "./PollSection"
import { ReferralCTA } from "./ReferralCTA"
import { EmailFooter } from "./EmailFooter"

// ============================================
// Helpers
// ============================================

function groupSections(sections: EmailSection[]) {
  const selfImprovement: SelfImprovementEmailSection[] = []
  const business: BusinessEmailSection[] = []
  const industryShift: IndustryShiftEmailSection[] = []
  const news: NewsEmailSection[] = []
  let talkingPoint: TalkingPointEmailSection | null = null
  let poll: PollEmailSection | null = null

  for (const section of sections) {
    switch (section.type) {
      case "self_improvement":
        selfImprovement.push(section)
        break
      case "business":
        business.push(section)
        break
      case "industry_shift":
        industryShift.push(section)
        break
      case "news":
        news.push(section)
        break
      case "talking_point":
        talkingPoint = section
        break
      case "poll":
        poll = section
        break
    }
  }

  return { selfImprovement, business, industryShift, news, talkingPoint, poll }
}

// ============================================
// DailyDrop Template
// ============================================

export function DailyDrop({
  subscriberName,
  editionDate,
  readingLength,
  dayTagline,
  sections,
  referralUrl,
  referralCount,
  unsubscribeUrl,
  preferencesUrl,
  webVersionUrl,
}: DailyDropProps) {
  const {
    selfImprovement,
    business,
    industryShift,
    news,
    talkingPoint,
    poll,
  } = groupSections(sections)

  const previewText = `${dayTagline} — ${editionDate}`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={bodyStyle}>
        <Container style={s.container}>
          {/* ---- Header ---- */}
          <EmailHeader
            editionDate={editionDate}
            readingLength={readingLength}
            dayTagline={dayTagline}
          />

          {/* ---- Self Improvement ---- */}
          {selfImprovement.length > 0 && (
            <>
              <EmailDivider label="SELF IMPROVEMENT" />
              {selfImprovement.map((sec, i) => (
                <SelfImprovementSection
                  key={`si-${i}`}
                  roleType={sec.roleType}
                  roleLabel={sec.roleLabel}
                  roleEmoji={sec.roleEmoji}
                  heading={sec.heading}
                  body={sec.body}
                  actionItem={sec.actionItem}
                />
              ))}
            </>
          )}

          {/* ---- Business ---- */}
          {(business.length > 0 || industryShift.length > 0) && (
            <>
              <EmailDivider label="BUSINESS IMPROVEMENT" />
              {business.map((sec, i) => (
                <BusinessSection
                  key={`biz-${i}`}
                  businessName={sec.businessName}
                  industry={sec.industry}
                  emoji={sec.emoji}
                  heading={sec.heading}
                  body={sec.body}
                />
              ))}
              {industryShift.map((sec, i) => (
                <IndustryShiftSection
                  key={`ind-${i}`}
                  industries={sec.industries}
                  emoji={sec.emoji}
                  heading={sec.heading}
                  body={sec.body}
                />
              ))}
            </>
          )}

          {/* ---- News ---- */}
          {news.length > 0 && (
            <>
              <EmailDivider label="NEWS" />
              {news.map((sec, i) => (
                <NewsSection
                  key={`news-${i}`}
                  categoryName={sec.categoryName}
                  emoji={sec.emoji}
                  headlines={sec.headlines}
                />
              ))}
            </>
          )}

          {/* ---- Talking Point ---- */}
          {talkingPoint && (
            <>
              <EmailDivider label="TALKING POINT" />
              <TalkingPointSection
                emoji={talkingPoint.emoji}
                quote={talkingPoint.quote}
                application={talkingPoint.application}
              />
            </>
          )}

          {/* ---- Poll ---- */}
          {poll && (
            <>
              <EmailDivider />
              <PollSection
                question={poll.question}
                options={poll.options}
              />
            </>
          )}

          {/* ---- Referral CTA ---- */}
          <EmailDivider />
          <ReferralCTA
            referralUrl={referralUrl}
            referralCount={referralCount}
          />

          {/* ---- Footer ---- */}
          <EmailFooter
            unsubscribeUrl={unsubscribeUrl}
            preferencesUrl={preferencesUrl}
            webVersionUrl={webVersionUrl}
          />
        </Container>
      </Body>
    </Html>
  )
}

// ---- Local Styles ----

const bodyStyle: React.CSSProperties = {
  backgroundColor: "#E5E7EB",
  margin: "0",
  padding: "32px 0",
  fontFamily: s.fontFamily,
}

export default DailyDrop
