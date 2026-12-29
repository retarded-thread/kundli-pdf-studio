import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { ReportRequestSchema } from "@/lib/types";
import { generateFullReportPdf } from "@/lib/reportPipeline";

export const runtime = "nodejs";
export const maxDuration = 60;

const WebhookOrderSchema = z.object({
  provider: z.enum(["superprofile", "topmate", "razorpay"]).default("razorpay"),
  orderId: z.string().min(1),
  buyerEmail: z.string().email(),
  reportInput: ReportRequestSchema,
});

function verifyHmacSignature(
  rawBody: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookSecret = process.env.WEBHOOK_SECRET;
    const isMock = process.env.DEMO_MOCK_MODE === "true";

    if (webhookSecret && !isMock) {
      const signature =
        req.headers.get("x-razorpay-signature") ??
        req.headers.get("x-webhook-signature");
      if (!verifyHmacSignature(rawBody, signature, webhookSecret)) {
        return NextResponse.json(
          { error: "Invalid webhook signature." },
          { status: 401 }
        );
      }
    }

    const parsed = WebhookOrderSchema.safeParse(JSON.parse(rawBody));
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid webhook payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { orderId, buyerEmail, provider, reportInput } = parsed.data;
    const generated = await generateFullReportPdf(reportInput);

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey || isMock) {
      console.log(
        `[DEMO WEBHOOK PREVIEW] Order=${orderId} Provider=${provider} To=${buyerEmail} File=${generated.filename} Bytes=${generated.pdfBuffer.length}`
      );
      return NextResponse.json({
        ok: true,
        mode: "demo-preview",
        orderId,
        buyerEmail,
        filename: generated.filename,
        pdfBytes: generated.pdfBuffer.length,
      });
    }

    const resend = new Resend(resendKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ?? "reports@vedickundli.in";

    await resend.emails.send({
      from: `${generated.creator.brandName} <${fromEmail}>`,
      to: buyerEmail,
      subject: `Your 2027 Personalised Kundli Report — ${reportInput.fullName}`,
      html: `<p>Namaste ${reportInput.fullName} ji,</p><p>Thank you for your order (${orderId}). Your personalised 2027 Vedic Astrology &amp; Kundli PDF Report is attached.</p><p>Warm regards,<br/>${generated.creator.creatorName} (${generated.creator.handle})</p>`,
      attachments: [
        {
          filename: generated.filename,
          content: generated.pdfBuffer,
        },
      ],
    });

    return NextResponse.json({
      ok: true,
      mode: "live",
      orderId,
      buyerEmail,
      filename: generated.filename,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Webhook processing failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
