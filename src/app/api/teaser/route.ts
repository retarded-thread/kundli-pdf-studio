import { NextRequest, NextResponse } from "next/server";
import { ReportRequestSchema } from "@/lib/types";
import { fetchKundliData } from "@/lib/prokerala";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ReportRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your birth details.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const chart = await fetchKundliData(input);

    const theme =
      input.language === "Hinglish"
        ? `2027 mein aapki ${chart.currentMahadasha}–${chart.currentAntardasha} Dasha ${input.focusArea} ke liye steady progress aur clear decisions ka strong yog bana rahi hai.`
        : `In 2027, your ${chart.currentMahadasha}–${chart.currentAntardasha} Dasha favors grounded consolidation and strategic breakthroughs in ${input.focusArea}.`;

    return NextResponse.json({
      rashi: chart.rashi,
      nakshatra: `${chart.nakshatra} (Pada ${chart.nakshatraPada})`,
      lagna: chart.lagna,
      mahadasha: `${chart.currentMahadasha} / ${chart.currentAntardasha}`,
      theme,
      source: chart.source,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate teaser right now." },
      { status: 500 }
    );
  }
}
