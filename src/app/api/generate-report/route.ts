import { NextRequest, NextResponse } from "next/server";
import { ReportRequestSchema } from "@/lib/types";
import { generateFullReportPdf } from "@/lib/reportPipeline";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ReportRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid birth details provided.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const expectedPasskey = process.env.ADMIN_PASSKEY ?? "vedic2027";
    if (parsed.data.adminPasskey !== expectedPasskey) {
      return NextResponse.json(
        { error: "Invalid admin passkey." },
        { status: 401 }
      );
    }

    const result = await generateFullReportPdf(parsed.data);

    return new NextResponse(new Uint8Array(result.pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${result.filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to generate PDF report.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
