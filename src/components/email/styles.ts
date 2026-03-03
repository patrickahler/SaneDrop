import type { CSSProperties } from "react"

// ============================================
// Brand Colors
// ============================================

export const colors = {
  teal: "#0D9488",
  tealLight: "#CCFBF1",
  tealDark: "#0F766E",
  amber: "#F59E0B",
  amberLight: "#FEF3C7",

  white: "#FFFFFF",
  grayBg: "#F9FAFB",
  grayBgAlt: "#F3F4F6",
  grayBorder: "#E5E7EB",
  grayText: "#6B7280",
  grayTextLight: "#9CA3AF",
  darkText: "#111827",
  bodyText: "#374151",
} as const

// ============================================
// Font Stack
// ============================================

export const fontFamily =
  "Arial, Helvetica, 'Segoe UI', sans-serif"

// ============================================
// Layout
// ============================================

export const container: CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: colors.white,
  borderLeft: `4px solid ${colors.teal}`,
  fontFamily,
}

export const innerPadding: CSSProperties = {
  padding: "24px 28px",
}

export const sectionWhite: CSSProperties = {
  ...innerPadding,
  backgroundColor: colors.white,
}

export const sectionGray: CSSProperties = {
  ...innerPadding,
  backgroundColor: colors.grayBg,
}

// ============================================
// Typography
// ============================================

export const heading1: CSSProperties = {
  fontFamily,
  fontSize: "22px",
  fontWeight: 700,
  lineHeight: "30px",
  color: colors.darkText,
  margin: "0 0 8px 0",
}

export const heading2: CSSProperties = {
  fontFamily,
  fontSize: "18px",
  fontWeight: 700,
  lineHeight: "26px",
  color: colors.darkText,
  margin: "0 0 8px 0",
}

export const heading3: CSSProperties = {
  fontFamily,
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: "22px",
  color: colors.darkText,
  margin: "0 0 6px 0",
}

export const bodyLarge: CSSProperties = {
  fontFamily,
  fontSize: "16px",
  lineHeight: "26px",
  color: colors.bodyText,
  margin: "0 0 16px 0",
}

export const bodyBase: CSSProperties = {
  fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: colors.bodyText,
  margin: "0 0 12px 0",
}

export const bodySmall: CSSProperties = {
  fontFamily,
  fontSize: "14px",
  lineHeight: "22px",
  color: colors.bodyText,
  margin: "0 0 12px 0",
}

export const caption: CSSProperties = {
  fontFamily,
  fontSize: "13px",
  lineHeight: "20px",
  color: colors.grayText,
  margin: "0",
}

// ============================================
// Links
// ============================================

export const link: CSSProperties = {
  color: colors.teal,
  textDecoration: "underline",
}

export const linkBold: CSSProperties = {
  ...link,
  fontWeight: 700,
}

// ============================================
// Buttons
// ============================================

export const buttonPrimary: CSSProperties = {
  fontFamily,
  backgroundColor: colors.teal,
  color: colors.white,
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: "24px",
  padding: "14px 32px",
  borderRadius: "8px",
  textDecoration: "none",
  display: "inline-block",
  textAlign: "center",
  minHeight: "44px",
  boxSizing: "border-box",
}

export const buttonOutline: CSSProperties = {
  fontFamily,
  backgroundColor: colors.white,
  color: colors.teal,
  fontSize: "15px",
  fontWeight: 600,
  lineHeight: "22px",
  padding: "12px 24px",
  borderRadius: "8px",
  border: `2px solid ${colors.teal}`,
  textDecoration: "none",
  display: "inline-block",
  textAlign: "center",
  minHeight: "44px",
  boxSizing: "border-box",
}

// ============================================
// Dividers
// ============================================

export const hr: CSSProperties = {
  borderTop: `1px solid ${colors.grayBorder}`,
  borderBottom: "none",
  borderLeft: "none",
  borderRight: "none",
  margin: "0",
}

// ============================================
// Section Label (used in dividers)
// ============================================

export const sectionLabel: CSSProperties = {
  fontFamily,
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "2px",
  textTransform: "uppercase",
  color: colors.teal,
  textAlign: "center",
  margin: "0",
}

// ============================================
// Pill / Tag
// ============================================

export const pill: CSSProperties = {
  fontFamily,
  display: "inline-block",
  fontSize: "12px",
  fontWeight: 600,
  lineHeight: "18px",
  padding: "4px 12px",
  borderRadius: "999px",
  backgroundColor: colors.tealLight,
  color: colors.tealDark,
}

// ============================================
// Action Item Box
// ============================================

export const actionBox: CSSProperties = {
  backgroundColor: colors.amberLight,
  borderLeft: `4px solid ${colors.amber}`,
  padding: "14px 16px",
  borderRadius: "0 6px 6px 0",
  margin: "12px 0 0 0",
}

export const actionLabel: CSSProperties = {
  fontFamily,
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "1px",
  textTransform: "uppercase",
  color: colors.amber,
  margin: "0 0 4px 0",
}

export const actionText: CSSProperties = {
  fontFamily,
  fontSize: "15px",
  lineHeight: "24px",
  color: colors.darkText,
  fontWeight: 600,
  margin: "0",
}

// ============================================
// Quote Box
// ============================================

export const quoteBox: CSSProperties = {
  borderLeft: `4px solid ${colors.teal}`,
  paddingLeft: "16px",
  margin: "12px 0",
}

export const quoteText: CSSProperties = {
  fontFamily,
  fontSize: "17px",
  lineHeight: "28px",
  fontStyle: "italic",
  fontWeight: 600,
  color: colors.darkText,
  margin: "0",
}

// ============================================
// Footer
// ============================================

export const footerText: CSSProperties = {
  fontFamily,
  fontSize: "12px",
  lineHeight: "18px",
  color: colors.grayTextLight,
  margin: "0",
  textAlign: "center",
}

export const footerLink: CSSProperties = {
  color: colors.grayText,
  textDecoration: "underline",
}
