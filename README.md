# 2027 Personalised Vedic Astrology & Kundli PDF Report Studio

A full-stack Next.js (App Router, TypeScript, Tailwind CSS) web application that generates print-grade, multi-page A4 **2027 Personalised Vedic Astrology & Kundli PDF Reports** for Indian astrology creators to sell via their Instagram/YouTube bio links at ₹199–₹299.

## Architecture

1. **Deterministic Chart Data (`src/lib/prokerala.ts`)**: Fetches exact Lagna, Rashi, Nakshatra, and Mahadasha/Antardasha from Prokerala Astrology API with OAuth2 token caching. Never lets an LLM invent planetary placements.
2. **Grounded Narrative (`src/lib/gemini.ts`)**: Passes the exact structured chart JSON into Gemini (`@google/genai`) with strict JSON schema output and grounded traditional-interpretation guardrails (English or natural Hinglish).
3. **Serverless A4 PDF (`src/lib/pdfTemplate.tsx`)**: Renders a 5-page print-grade A4 PDF using `@react-pdf/renderer` (deploys cleanly on Vercel free tier without Puppeteer/Chrome).
4. **Built-in `DEMO_MOCK_MODE=true`**: Works out of the box with deterministic mock Kundli calculations and rich English/Hinglish 2027 predictions when API keys are omitted.

## Routes

- `/` — Customer Order & Intake Page (250+ Indian cities autocomplete + OpenStreetMap Nominatim fallback, Free 3-Line Teaser, and Full Report checkout / Demo Passkey instant PDF download).
- `/studio` — Creator Pitch Studio protected by `ADMIN_PASSKEY` to generate custom-branded sample PDFs with any target creator's Name & Handle on the cover.
- `/api/teaser` — Returns deterministic Moon Sign, Nakshatra, and 1-sentence 2027 theme.
- `/api/generate-report` — Validates with `zod`, runs Prokerala → Gemini → `@react-pdf/renderer`, and returns downloadable `application/pdf`.
- `/api/geocode` — OpenStreetMap Nominatim fallback for unlisted cities.
- `/api/webhook/order` — Verified POST webhook (HMAC-SHA256) for SuperProfile, Topmate, or Razorpay that generates the PDF and emails it via Resend.

## Setup & Deployment

1. Copy `.env.example` to `.env.local` and configure your keys (or keep `DEMO_MOCK_MODE=true` for instant demos; default `ADMIN_PASSKEY` is `vedic2027`).
2. Customize creator branding in `src/config/creator.ts`.
3. Run locally:
   ```bash
   npm install
   npm run dev
   ```
4. Deploy directly to Vercel (`npm run build`).
