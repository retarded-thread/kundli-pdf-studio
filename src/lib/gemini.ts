import { GoogleGenAI, Type } from "@google/genai";
import {
  KundliChartData,
  ReportNarrative,
  ReportRequest,
} from "@/lib/types";

function buildMockNarrative(
  input: ReportRequest,
  chart: KundliChartData
): ReportNarrative {
  const isHinglish = input.language === "Hinglish";

  if (isHinglish) {
    return {
      executiveThemeTitle: `2027: Steady Growth aur Clear Decisions ka Saal`,
      executiveThemeBody: `${input.fullName} ji, aapki ${chart.rashi} Rashi aur ${chart.nakshatra} Nakshatra (Pada ${chart.nakshatraPada}) ke saath 2027 ek structured consolidation ka saal hai. Aapki current ${chart.currentMahadasha} Mahadasha aur ${chart.currentAntardasha} Antardasha aapko short-term noise se hatkar long-term stability par focus karne ka signal de rahi hai—khaaskar aapke chosen focus area (${input.focusArea}) mein.`,
      birthChartAndDasha: `Aapka Lagna ${chart.lagna} hai jiske Swami ${chart.lagnaLord} hain, aur Chandra Rashi ${chart.rashi} (${chart.rashiLord}) hai. ${chart.nakshatra} Nakshatra aapko natural analytical strength aur patience deta hai. ${chart.currentMahadasha} Mahadasha (${chart.mahadashaPeriod}) ke andar ${chart.currentAntardasha} Antardasha (${chart.antardashaPeriod}) ka combination 2027 mein disciplined effort ko reward karta hai. Jaldbazi ke bajaye consistent routines aur clear communication aapko sabse zyada fayda denge.`,
      quarters: [
        {
          quarter: "Q1 2027",
          months: "Jan – Mar 2027",
          headline: "Foundation aur Planning ka Phase",
          summary:
            "Saal ke pehle teen mahine aapki routine aur skills ko sharpen karne ke liye best hain. Purane pending tasks close honge aur mentors se useful feedback milega.",
          luckyWindow: "14 Feb – 10 Mar (Naye applications aur skill upgrades)",
          cautionWindow: "19 Jan – 02 Feb (Impulsive financial commitments avoid karein)",
        },
        {
          quarter: "Q2 2027",
          months: "Apr – Jun 2027",
          headline: "Momentum aur Visibility",
          summary:
            "Career ya business mein aapke kaam ko recognition milne ke strong yog hain. Interviews, client pitches, aur networking calls mein clarity aayegi.",
          luckyWindow: "08 May – 04 Jun (Career discussions aur collaborations)",
          cautionWindow: "16 Apr – 27 Apr (Family ya workplace mein over-promising se bachein)",
        },
        {
          quarter: "Q3 2027",
          months: "Jul – Sep 2027",
          headline: "Review, Savings aur Emotional Balance",
          summary:
            "Mid-year mein thoda pause lekar apni priorities review karna zaroori hoga. Budget discipline aur personal boundaries par kaam karne se mental peace badhega.",
          luckyWindow: "12 Aug – 05 Sep (Long-term savings aur study focus)",
          cautionWindow: "18 Jul – 31 Jul (Travel aur paperwork double-check karein)",
        },
        {
          quarter: "Q4 2027",
          months: "Oct – Dec 2027",
          headline: "Harvest aur Meaningful Milestones",
          summary:
            "Saal ke aakhri quarter mein aapki poore saal ki mehnat ka concrete result dikhega. Ghar-parivar mein positive conversations aur 2028 ke liye strong base banega.",
          luckyWindow: "22 Oct – 28 Nov (Key decisions aur family milestones)",
          cautionWindow: "09 Dec – 19 Dec (Rest aur sleep routine ko ignore na karein)",
        },
      ],
      careerExamsFinance: `${input.focusArea} ke perspective se 2027 mein ${chart.currentMahadasha}–${chart.currentAntardasha} Dasha structured preparation ko support karti hai. Agar aap competitive exams ya job switch plan kar rahe hain, toh Q2 aur Q4 sabse supportive windows hain. Finance mein steady SIP/savings approach rakhein aur bina proper research ke speculative bets se door rahein.`,
      relationshipsAndGrowth: `${chart.rashi} Rashi ke native ke roop mein 2027 mein aapka emotional maturity level kaafi grow karega. Partner ya family ke saath honest aur calm conversations purani misunderstandings ko clear karengi. Personal growth ke liye journaling aur subah ke 20 minute quiet planning game-changer rahenge.`,
      remedies: [
        {
          title: "Surya Arghya & Morning Discipline",
          practice: "Subah sunrise ke 1 ghante ke andar tambe ke lotey se Surya ko jal chadhayein aur 5 minute deep breathing karein.",
          why: "Aapke Lagna Swami aur daily focus ko ground karne ke liye traditional, zero-cost habit.",
        },
        {
          title: "Thursday Gratitude & Knowledge Sharing",
          practice: "Har Guruwar (Thursday) kisi student ya needy ko stationery, book, ya simple sattvic meal donate karein.",
          why: "Brihaspati (Jupiter) ki positive wisdom aur clarity ko strengthen karne ke liye.",
        },
        {
          title: "Saturday Digital Detox & Seva",
          practice: "Har Shaniwar shaam 1 ghanta screen-free rahein aur apne elders ya household staff ko respect aur help offer karein.",
          why: "Shani ke discipline aur patience ko naturally align karne ke liye.",
        },
      ],
      source: "mock",
    };
  }

  return {
    executiveThemeTitle: `2027: A Year of Grounded Consolidation & Strategic Breakthroughs`,
    executiveThemeBody: `For ${input.fullName}, with ${chart.rashi} Moon Sign and ${chart.nakshatra} Nakshatra (Pada ${chart.nakshatraPada}), 2027 unfolds as a year of steady, measurable progress. Operating under ${chart.currentMahadasha} Mahadasha and ${chart.currentAntardasha} Antardasha, your chart favors disciplined execution over rushed leaps—especially in your chosen focus area of ${input.focusArea}.`,
    birthChartAndDasha: `Your natal chart rises in ${chart.lagna} (ruled by ${chart.lagnaLord}) with the Moon placed in ${chart.rashi} (ruled by ${chart.rashiLord}) in ${chart.nakshatra} Nakshatra. This combination blends practical resilience with strong intuition. Currently running ${chart.currentMahadasha} Mahadasha (${chart.mahadashaPeriod}) and ${chart.currentAntardasha} Antardasha (${chart.antardashaPeriod}), 2027 asks you to build repeatable systems, strengthen key relationships, and let consistency compound your results.`,
    quarters: [
      {
        quarter: "Q1 2027",
        months: "Jan – Mar 2027",
        headline: "Foundation, Clarity & Skill Sharpening",
        summary:
          "The opening quarter supports clearing backlogs, refining your daily schedule, and upgrading core skills. Mentors and senior colleagues respond well to structured proposals.",
        luckyWindow: "14 Feb – 10 Mar (Applications, learning & planning)",
        cautionWindow: "19 Jan – 02 Feb (Avoid impulsive expenses or heated debates)",
      },
      {
        quarter: "Q2 2027",
        months: "Apr – Jun 2027",
        headline: "Visibility, Momentum & Opportunity",
        summary:
          "Your consistent effort begins to show externally. Favorable period for interviews, role transitions, client pitches, and constructive negotiations.",
        luckyWindow: "08 May – 04 Jun (Career visibility & key outreach)",
        cautionWindow: "16 Apr – 27 Apr (Avoid over-committing your calendar)",
      },
      {
        quarter: "Q3 2027",
        months: "Jul – Sep 2027",
        headline: "Recalibration, Savings & Inner Balance",
        summary:
          "Mid-year invites a thoughtful pause to audit finances, streamline commitments, and protect your energy. Quiet, focused work outperforms noisy multitasking.",
        luckyWindow: "12 Aug – 05 Sep (Financial planning & deep study)",
        cautionWindow: "18 Jul – 31 Jul (Double-check travel plans & documents)",
      },
      {
        quarter: "Q4 2027",
        months: "Oct – Dec 2027",
        headline: "Harvest, Stability & Meaningful Milestones",
        summary:
          "The final quarter brings tangible closure to projects started earlier in the year. Warmth in family life and a stronger financial cushion set you up well for 2028.",
        luckyWindow: "22 Oct – 28 Nov (Major decisions & family milestones)",
        cautionWindow: "09 Dec – 19 Dec (Prioritize rest and avoid burnout)",
      },
    ],
    careerExamsFinance: `Through the lens of ${input.focusArea}, your ${chart.currentMahadasha}–${chart.currentAntardasha} period rewards structured preparation and patient negotiation. Q2 and Q4 stand out as the most supportive windows for career visibility, interviews, or business expansion. Financially, favor steady savings and disciplined budgeting over speculative shortcuts.`,
    relationshipsAndGrowth: `With ${chart.rashi} influencing your emotional landscape, 2027 encourages calm, transparent communication with partners and family. Setting healthy boundaries early in the year prevents quiet resentment later. Personally, a simple morning reflection habit will noticeably sharpen your decision-making.`,
    remedies: [
      {
        title: "Morning Surya Arghya & Breathwork",
        practice:
          "Offer water to the rising Sun in a copper vessel within an hour of sunrise, followed by 5 minutes of slow, steady breathing.",
        why: "A timeless, zero-cost Vedic habit to anchor vitality, clarity, and daily routine.",
      },
      {
        title: "Thursday Knowledge & Food Seva",
        practice:
          "On Thursdays, donate notebooks, pens, or a simple sattvic meal to a student or someone in need.",
        why: "Traditionally associated with strengthening Jupiter's qualities of wisdom, grace, and sound judgment.",
      },
      {
        title: "Saturday Screen-Free Hour & Gratitude",
        practice:
          "Spend one quiet hour without screens on Saturday evenings and express practical gratitude to elders or helpers.",
        why: "Cultivates Saturn's virtues of patience, humility, and long-term steadiness.",
      },
    ],
    source: "mock",
  };
}

export async function generateReportNarrative(
  input: ReportRequest,
  chart: KundliChartData
): Promise<ReportNarrative> {
  const isMock =
    process.env.DEMO_MOCK_MODE === "true" || !process.env.GEMINI_API_KEY;

  if (isMock) {
    return buildMockNarrative(input, chart);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemInstruction = `You are a respected, grounded Indian Vedic Jyotish writer preparing a personalised 2027 Kundli report.
Rules:
1. Write in clear, warm, grounded ${input.language === "Hinglish" ? "natural Hinglish (Roman Hindi mixed with clean English)" : "modern English"}.
2. Strictly reference ONLY the exact Lagna, Rashi, Nakshatra, and Mahadasha/Antardasha provided in the chart JSON. Never invent or alter planetary placements.
3. Frame everything strictly as traditional Vedic chart interpretation for personal reflection.
4. NEVER make medical diagnoses, NEVER guarantee exam/job/marriage outcomes, and NEVER use fear-mongering or push expensive gemstones/paid rituals.
5. Keep remedies simple, traditional, low/zero-cost daily habits.`;

    const prompt = `Generate a personalised 2027 Vedic Astrology report for:
Client Name: ${input.fullName}
Gender: ${input.gender}
Primary Focus Area: ${input.focusArea}
Language: ${input.language}

Deterministic Vedic Chart Data (from Prokerala):
${JSON.stringify(chart, null, 2)}

Return the structured JSON matching the exact schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveThemeTitle: { type: Type.STRING },
            executiveThemeBody: { type: Type.STRING },
            birthChartAndDasha: { type: Type.STRING },
            quarters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  quarter: { type: Type.STRING },
                  months: { type: Type.STRING },
                  headline: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  luckyWindow: { type: Type.STRING },
                  cautionWindow: { type: Type.STRING },
                },
                required: [
                  "quarter",
                  "months",
                  "headline",
                  "summary",
                  "luckyWindow",
                  "cautionWindow",
                ],
              },
            },
            careerExamsFinance: { type: Type.STRING },
            relationshipsAndGrowth: { type: Type.STRING },
            remedies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  practice: { type: Type.STRING },
                  why: { type: Type.STRING },
                },
                required: ["title", "practice", "why"],
              },
            },
          },
          required: [
            "executiveThemeTitle",
            "executiveThemeBody",
            "birthChartAndDasha",
            "quarters",
            "careerExamsFinance",
            "relationshipsAndGrowth",
            "remedies",
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      return buildMockNarrative(input, chart);
    }

    const parsed = JSON.parse(text) as Omit<ReportNarrative, "source">;
    return {
      ...parsed,
      source: "gemini",
    };
  } catch {
    return buildMockNarrative(input, chart);
  }
}
