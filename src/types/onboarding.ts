import { z } from "zod"

// ============================================
// Step 1: Basics
// ============================================
export const stepBasicsSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  email: z.string().email(),
  timezone: z.string().min(1, "Timezone is required"),
  delivery_time: z.enum(["early_bird", "morning", "midday", "evening"]),
  frequency: z.enum(["daily", "weekdays", "weekly"]),
  reading_length: z.enum(["2min", "3min", "5min"]),
})

export type StepBasicsData = z.infer<typeof stepBasicsSchema>

// ============================================
// Step 2: Roles
// ============================================
export const childSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.number().min(0).max(30).optional(),
  birthdate: z.string().optional(),
})

export const parentConfigSchema = z.object({
  children: z.array(childSchema).min(1),
  style: z.string().min(1),
})

export const spouseConfigSchema = z.object({
  partner_name: z.string().optional(),
  focus: z.array(z.string()).min(1, "Select at least one focus area"),
})

export const healthConfigSchema = z.object({
  goals: z.array(z.string()).min(1, "Select at least one goal"),
  concerns: z.string().optional(),
  fitness_level: z.string().min(1),
})

export const spiritualConfigSchema = z.object({
  tradition: z.string().min(1),
  content_style: z.string().min(1),
})

export const growthConfigSchema = z.object({
  focus: z.array(z.string()).min(1, "Select at least one focus area"),
})

export const hobbyistConfigSchema = z.object({
  hobbies: z.string().min(1, "Enter at least one hobby"),
})

export interface RoleEntry {
  role_type: "parent" | "spouse" | "health" | "spiritual" | "growth" | "hobbyist"
  active: boolean
  config: Record<string, unknown>
}

export interface StepRolesData {
  roles: RoleEntry[]
}

// ============================================
// Step 3: Business
// ============================================
export const businessSchema = z.object({
  id: z.string().optional(), // for existing businesses
  business_name: z.string().min(1, "Business name is required"),
  user_role_title: z.string().min(1, "Your role is required"),
  industry: z.string().min(1, "Industry is required"),
  business_type: z.string().min(1, "Business type is required"),
  stage: z.string().min(1, "Stage is required"),
  challenges: z.array(z.string()).min(1, "Select at least one challenge").max(3, "Select up to 3 challenges"),
  description: z.string().optional(),
})

export type BusinessEntry = z.infer<typeof businessSchema>

export interface StepBusinessData {
  businesses: BusinessEntry[]
  content_angle: string
  coaching_tone: string
}

// ============================================
// Step 4: News
// ============================================
export interface NewsPreference {
  category: string
  active: boolean
  priority: number
  sub_config: Record<string, unknown>
}

export interface StepNewsData {
  news_preferences: NewsPreference[]
}

// ============================================
// Step 5: Tone & Style
// ============================================
export const stepStyleSchema = z.object({
  overall_tone: z.enum(["direct", "warm", "philosophical"]),
  motivation_style: z.enum(["tough_love", "encouraging", "stoic", "faith_driven"]),
  political_leaning: z.enum(["conservative", "liberal", "moderate", "none"]).optional(),
  favorite_sources: z.array(z.string()).optional(),
})

export type StepStyleData = z.infer<typeof stepStyleSchema>

// ============================================
// Combined Onboarding State
// ============================================
export interface OnboardingState {
  currentStep: number
  basics: StepBasicsData
  roles: StepRolesData
  business: StepBusinessData
  news: StepNewsData
  style: StepStyleData
  isLoading: boolean
  isSaving: boolean
  isComplete: boolean
}

export const DEFAULT_BASICS: StepBasicsData = {
  first_name: "",
  email: "",
  timezone: "",
  delivery_time: "morning",
  frequency: "daily",
  reading_length: "3min",
}

export const DEFAULT_ROLES: StepRolesData = {
  roles: [],
}

export const DEFAULT_BUSINESS: StepBusinessData = {
  businesses: [],
  content_angle: "tactical",
  coaching_tone: "coach_hard",
}

export const DEFAULT_NEWS: StepNewsData = {
  news_preferences: [],
}

export const DEFAULT_STYLE: StepStyleData = {
  overall_tone: "direct",
  motivation_style: "tough_love",
  political_leaning: "none",
  favorite_sources: [],
}
