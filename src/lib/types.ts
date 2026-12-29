import { z } from "zod";

export const FocusAreaSchema = z.enum([
  "Career & Exams",
  "Business & Money",
  "Marriage & Relationships",
  "Overall 2027",
]);

export const LanguageSchema = z.enum(["English", "Hinglish"]);

export const CreatorOverrideSchema = z.object({
  brandName: z.string().min(1).max(80).optional(),
  creatorName: z.string().min(1).max(80).optional(),
  handle: z.string().min(1).max(50).optional(),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  consultationUpsellUrl: z.string().url().optional(),
});

export const ReportRequestSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  gender: z.enum(["Male", "Female", "Other"]),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  birthTime: z.string().regex(/^\d{2}:\d{2}$/),
  birthCity: z.string().trim().min(2).max(120),
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  tz: z.string().default("+05:30"),
  language: LanguageSchema.default("English"),
  focusArea: FocusAreaSchema.default("Overall 2027"),
  email: z.string().email().optional().or(z.literal("")),
  whatsapp: z.string().trim().max(20).optional().or(z.literal("")),
  adminPasskey: z.string().optional(),
  utr: z.string().regex(/^\d{12}$/).optional(),
  creatorOverride: CreatorOverrideSchema.optional(),
});

export type ReportRequest = z.infer<typeof ReportRequestSchema>;
export type FocusArea = z.infer<typeof FocusAreaSchema>;
export type ReportLanguage = z.infer<typeof LanguageSchema>;
export type CreatorOverride = z.infer<typeof CreatorOverrideSchema>;

export interface KundliChartData {
  lagna: string;
  lagnaLord: string;
  rashi: string;
  rashiLord: string;
  nakshatra: string;
  nakshatraPada: number;
  nakshatraLord: string;
  currentMahadasha: string;
  mahadashaPeriod: string;
  currentAntardasha: string;
  antardashaPeriod: string;
  manglikStatus: string;
  source: "prokerala" | "mock";
}

export interface QuarterForecast {
  quarter: string;
  months: string;
  headline: string;
  summary: string;
  luckyWindow: string;
  cautionWindow: string;
}

export interface RemedyItem {
  title: string;
  practice: string;
  why: string;
}

export interface ReportNarrative {
  executiveThemeTitle: string;
  executiveThemeBody: string;
  birthChartAndDasha: string;
  quarters: QuarterForecast[];
  careerExamsFinance: string;
  relationshipsAndGrowth: string;
  remedies: RemedyItem[];
  source: "gemini" | "mock";
}
