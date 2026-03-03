import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { customAlphabet } from "nanoid"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const nanoid = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 8)

export function generateReferralCode(): string {
  return nanoid()
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function formatShortDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function getDayTagline(date: Date): string {
  const day = date.getDay()
  const taglines: Record<number, string> = {
    0: "Reset. Refocus. Ready for the week.",
    1: "Start the week tight and intentional.",
    2: "Build on yesterday's momentum.",
    3: "Midweek check: are you on track?",
    4: "Push through. The weekend is earned.",
    5: "Finish strong. Close open loops.",
    6: "Sharpen the saw. Reflect and recharge.",
  }
  return taglines[day] ?? "Your daily dose of sanity."
}

export function getReadingTimeLabel(length: string): string {
  switch (length) {
    case "2min":
      return "2-minute read"
    case "3min":
      return "3-minute read"
    case "5min":
      return "5-minute read"
    default:
      return "3-minute read"
  }
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return "Morning"
  if (hour < 17) return "Afternoon"
  return "Evening"
}

export function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
}
