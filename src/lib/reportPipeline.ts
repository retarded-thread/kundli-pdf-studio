import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { CREATOR_CONFIG, CreatorConfig } from "@/config/creator";
import { fetchKundliData } from "@/lib/prokerala";
import { generateReportNarrative } from "@/lib/gemini";
import { KundliReportPdf } from "@/lib/pdfTemplate";
import { KundliChartData, ReportNarrative, ReportRequest } from "@/lib/types";

export interface GeneratedReportResult {
  pdfBuffer: Buffer;
  filename: string;
  chart: KundliChartData;
  narrative: ReportNarrative;
  creator: CreatorConfig;
}

export async function generateFullReportPdf(
  input: ReportRequest
): Promise<GeneratedReportResult> {
  const creator: CreatorConfig = {
    ...CREATOR_CONFIG,
    ...(input.creatorOverride?.brandName
      ? { brandName: input.creatorOverride.brandName }
      : {}),
    ...(input.creatorOverride?.creatorName
      ? { creatorName: input.creatorOverride.creatorName }
      : {}),
    ...(input.creatorOverride?.handle
      ? { handle: input.creatorOverride.handle }
      : {}),
    ...(input.creatorOverride?.accentColor
      ? { accentColor: input.creatorOverride.accentColor }
      : {}),
    ...(input.creatorOverride?.consultationUpsellUrl
      ? { consultationUpsellUrl: input.creatorOverride.consultationUpsellUrl }
      : {}),
  };

  const chart = await fetchKundliData(input);
  const narrative = await generateReportNarrative(input, chart);

  const generatedAt = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const pdfBuffer = await renderToBuffer(
    KundliReportPdf({
      input,
      chart,
      narrative,
      creator,
      generatedAt,
    })
  );

  const safeName = input.fullName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    pdfBuffer,
    filename: `2027-kundli-report-${safeName || "client"}.pdf`,
    chart,
    narrative,
    creator,
  };
}
