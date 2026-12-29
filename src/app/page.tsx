"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  BadgeCheck,
  BookOpen,
  CalendarRange,
  Check,
  Compass,
  Copy,
  Download,
  FileText,
  HeartHandshake,
  KeyRound,
  Loader2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { CREATOR_CONFIG } from "@/config/creator";
import {
  CityAutocomplete,
  CitySelection,
} from "@/components/CityAutocomplete";
import { FocusArea, ReportLanguage } from "@/lib/types";

interface TeaserResult {
  rashi: string;
  nakshatra: string;
  lagna: string;
  mahadasha: string;
  theme: string;
}

const FOCUS_AREAS: FocusArea[] = [
  "Career & Exams",
  "Business & Money",
  "Marriage & Relationships",
  "Overall 2027",
];

const INSIDE_REPORT_ITEMS = [
  {
    icon: Compass,
    title: "Lagna & Rashi Summary",
    desc: "Exact Ascendant, Moon Sign, Nakshatra Pada & Manglik note.",
  },
  {
    icon: BookOpen,
    title: "Active Mahadasha & Antardasha",
    desc: "Clear explanation of the planetary periods steering your 2027.",
  },
  {
    icon: CalendarRange,
    title: "Quarter-by-Quarter Q1–Q4",
    desc: "Supportive & mindful date windows from Jan to Dec 2027.",
  },
  {
    icon: TrendingUp,
    title: "Career, Exams & Money",
    desc: "Best windows for switches, competitive exams & savings.",
  },
  {
    icon: HeartHandshake,
    title: "Relationships & Family",
    desc: "Emotional balance, communication & partnership clarity.",
  },
  {
    icon: Sparkles,
    title: "3 Traditional Remedies",
    desc: "Zero-cost, non-fear-based Vedic daily habits.",
  },
];

export default function CustomerOrderPage() {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [dob, setDob] = useState("1997-05-18");
  const [birthTime, setBirthTime] = useState("08:30");
  const [city, setCity] = useState<CitySelection | null>({
    name: "Jaipur",
    state: "Rajasthan",
    lat: 26.9124,
    lon: 75.7873,
    tz: "+05:30",
  });
  const [language, setLanguage] = useState<ReportLanguage>("English");
  const [focusArea, setFocusArea] = useState<FocusArea>("Career & Exams");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [adminPasskey, setAdminPasskey] = useState("");
  const [utr, setUtr] = useState("");
  const [upiId, setUpiId] = useState(CREATOR_CONFIG.upiId);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showPayBox, setShowPayBox] = useState(false);

  const [teaser, setTeaser] = useState<TeaserResult | null>(null);
  const [loadingTeaser, setLoadingTeaser] = useState(false);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramUpi = params.get("upi")?.trim();
    if (paramUpi) {
      setUpiId(paramUpi);
    }
  }, []);

  const upiUri = useMemo(() => {
    const pa = encodeURIComponent(upiId);
    const pn = encodeURIComponent(CREATOR_CONFIG.creatorName);
    const am = encodeURIComponent(String(CREATOR_CONFIG.reportPriceInr));
    const tn = encodeURIComponent(
      `2027 Kundli Report - ${fullName.trim() || "Client"}`
    );
    return `upi://pay?pa=${pa}&pn=${pn}&am=${am}&cu=INR&tn=${tn}`;
  }, [upiId, fullName]);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {}
  };

  const buildPayload = () => {
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return null;
    }
    if (!city) {
      setErrorMsg("Please select your birth city from the list.");
      return null;
    }
    setErrorMsg("");
    return {
      fullName: fullName.trim(),
      gender,
      dob,
      birthTime,
      birthCity: `${city.name}, ${city.state}`,
      lat: city.lat,
      lon: city.lon,
      tz: city.tz,
      language,
      focusArea,
      email: email.trim(),
      whatsapp: whatsapp.replace(/\D/g, ""),
      adminPasskey: adminPasskey.trim() || undefined,
      utr: utr.replace(/\D/g, "") || undefined,
    };
  };

  const handlePreviewTeaser = async () => {
    const payload = buildPayload();
    if (!payload) return;
    setLoadingTeaser(true);
    try {
      const res = await fetch("/api/teaser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error ?? "Unable to generate teaser.");
        return;
      }
      setTeaser(json as TeaserResult);
    } catch {
      setErrorMsg("Network error while generating teaser.");
    } finally {
      setLoadingTeaser(false);
    }
  };

  const handleGeneratePdf = async () => {
    const payload = buildPayload();
    if (!payload) return;
    if (!payload.adminPasskey && (!payload.utr || payload.utr.length !== 12)) {
      setErrorMsg("Enter your 12-digit UPI UTR number after paying to download the PDF.");
      return;
    }
    setLoadingPdf(true);
    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setErrorMsg(json.error ?? "Unable to generate PDF.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `2027-kundli-report-${payload.fullName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      setErrorMsg("Network error while generating PDF.");
    } finally {
      setLoadingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1F1A17]">
      <header className="sticky top-0 z-30 border-b border-[#E9DEC9] bg-[#FFFBF5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <img
              src={CREATOR_CONFIG.portraitUrl}
              alt={CREATOR_CONFIG.creatorName}
              className="h-9 w-9 rounded-full border-2 border-[#C68B2C] object-cover"
            />
            <div>
              <div className="flex items-center gap-1">
                <span className="font-serif text-base font-bold text-[#5C1A1B]">
                  {CREATOR_CONFIG.brandName}
                </span>
                <BadgeCheck className="h-4 w-4 text-[#C68B2C]" />
              </div>
              <p className="text-[11px] text-[#1F1A17]/65">
                {CREATOR_CONFIG.handle}
              </p>
            </div>
          </div>

          <a
            href="#order-form"
            className="rounded-full bg-[#5C1A1B] px-4 py-2 text-xs font-semibold text-[#FFFBF5] transition hover:bg-[#471314]"
          >
            Get Report • ₹{CREATOR_CONFIG.reportPriceInr}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:pt-10">
        <section className="rounded-3xl border border-[#E7D8BE] bg-gradient-to-b from-[#FFFDF9] to-[#FBF3E4] p-5 shadow-sm sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C68B2C]/40 bg-[#C68B2C]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5C1A1B]">
                <FileText className="h-3.5 w-3.5 text-[#C68B2C]" />
                5-Page A4 Personalised PDF • Instant Delivery
              </span>
              <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#5C1A1B] sm:text-4xl">
                2027 Personalised Career, Finance &amp; Relationship Kundli
                Report
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1F1A17]/80">
                Built from your exact Vedic birth chart (Lagna, Rashi, Nakshatra
                &amp; Mahadasha)—written in clean{" "}
                <strong>English or Hinglish</strong>. No generic sun-sign
                horoscopes.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-bold text-[#5C1A1B]">
                    ₹{CREATOR_CONFIG.reportPriceInr}
                  </span>
                  <span className="text-sm text-[#1F1A17]/45 line-through">
                    ₹{CREATOR_CONFIG.originalPriceInr}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                  Launch Bio-Link Offer
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href="#order-form"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5C1A1B] px-5 py-3 text-sm font-semibold text-[#FFFBF5] shadow-sm transition hover:bg-[#471314]"
                >
                  <Sparkles className="h-4 w-4 text-[#C68B2C]" />
                  <span>Try Free 3-Line Teaser</span>
                </a>
                <a
                  href="#whats-inside"
                  className="inline-flex items-center rounded-xl border border-[#D8C4A3] bg-white px-4 py-3 text-sm font-semibold text-[#5C1A1B] hover:bg-[#FFFBF5]"
                >
                  See Inside PDF
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="mx-auto max-w-[270px] rounded-2xl border-2 border-[#C68B2C] bg-[#FFFDF9] p-4 shadow-md">
                <div className="rounded-xl border border-[#E7D8BE] bg-[#FFFBF5] p-4 text-center">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#C68B2C]">
                    {CREATOR_CONFIG.brandName}
                  </p>
                  <p className="mt-3 font-serif text-4xl font-bold text-[#C68B2C]">
                    2027
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold leading-snug text-[#5C1A1B]">
                    Personalised Kundli &amp; Life Roadmap
                  </p>
                  <div className="mx-auto my-3 h-0.5 w-12 bg-[#C68B2C]" />
                  <p className="text-[10px] uppercase tracking-wider text-[#1F1A17]/55">
                    Prepared Exclusively For
                  </p>
                  <p className="mt-0.5 font-serif text-base font-bold text-[#1F1A17]">
                    {fullName.trim() || "Your Name Here"}
                  </p>
                  <div className="mt-3 rounded-lg bg-[#FBF4E7] p-2 text-[10px] text-[#5C1A1B]">
                    Lagna • Rashi • Dasha • Q1–Q4 Windows
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="whats-inside" className="scroll-mt-20 py-8">
          <div className="mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C68B2C]">
              Print-Grade A4 Edition
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#5C1A1B] sm:text-3xl">
              What&apos;s Inside Your 5-Page PDF
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {INSIDE_REPORT_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E7D8BE] bg-white p-4 shadow-sm"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FBF4E7] text-[#5C1A1B]">
                    <Icon className="h-4 w-4 text-[#C68B2C]" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-[#5C1A1B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1F1A17]/75">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="order-form"
          className="scroll-mt-20 rounded-3xl border border-[#E7D8BE] bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#F0E5D3] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C68B2C]">
                Step 1: Enter Birth Details
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#5C1A1B] sm:text-3xl">
                Personalise Your 2027 Report
              </h2>
            </div>
            <div className="inline-flex rounded-xl border border-[#DECDB6] bg-[#FFFBF5] p-1">
              {(["English", "Hinglish"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    language === lang
                      ? "bg-[#5C1A1B] text-[#FFFBF5]"
                      : "text-[#1F1A17]/70"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">
                Full Name *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Rohan Verma"
                className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold">
                Gender *
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["Male", "Female", "Other"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                      gender === g
                        ? "border-[#5C1A1B] bg-[#5C1A1B] text-[#FFFBF5]"
                        : "border-[#DECDB6] bg-[#FFFBF5] text-[#1F1A17]"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold">
                Date of Birth *
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold">
                Exact Time of Birth *
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold">
                Birth City (250+ Indian Cities + Live Search) *
              </label>
              <CityAutocomplete value={city} onChange={setCity} />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold">
                Primary 2027 Focus Area *
              </label>
              <div className="flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setFocusArea(area)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      focusArea === area
                        ? "border-[#5C1A1B] bg-[#5C1A1B] text-[#FFFBF5]"
                        : "border-[#DECDB6] bg-[#FFFBF5] text-[#1F1A17]"
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold">
                Email (for PDF delivery)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold">
                WhatsApp Number
              </label>
              <input
                type="tel"
                maxLength={10}
                value={whatsapp}
                onChange={(e) =>
                  setWhatsapp(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="9876543210"
                className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
              {errorMsg}
            </p>
          )}

          {teaser && (
            <div className="mt-5 rounded-2xl border border-[#C68B2C]/50 bg-[#FBF4E7] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C68B2C]">
                Your Free 3-Line Vedic Teaser
              </p>
              <div className="mt-2 grid gap-2 text-xs sm:grid-cols-2">
                <p>
                  <span className="font-semibold text-[#5C1A1B]">
                    Moon Sign (Rashi):
                  </span>{" "}
                  {teaser.rashi}
                </p>
                <p>
                  <span className="font-semibold text-[#5C1A1B]">
                    Nakshatra:
                  </span>{" "}
                  {teaser.nakshatra}
                </p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#1F1A17]">
                <span className="font-semibold text-[#5C1A1B]">
                  2027 Theme:
                </span>{" "}
                {teaser.theme}
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handlePreviewTeaser}
              disabled={loadingTeaser}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#5C1A1B] bg-white px-5 py-3.5 text-sm font-semibold text-[#5C1A1B] transition hover:bg-[#FBF4E7] disabled:opacity-50"
            >
              {loadingTeaser ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4 text-[#C68B2C]" />
              )}
              <span>Preview Free 3-Line Teaser</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!fullName.trim() || fullName.trim().length < 2) {
                  setErrorMsg("Please enter your full name first.");
                  return;
                }
                setErrorMsg("");
                setShowPayBox((v) => !v);
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#5C1A1B] px-5 py-3.5 text-sm font-semibold text-[#FFFBF5] transition hover:bg-[#471314]"
            >
              <Download className="h-4 w-4 text-[#C68B2C]" />
              <span>Pay ₹{CREATOR_CONFIG.reportPriceInr} via UPI &amp; Get PDF</span>
            </button>
          </div>

          {showPayBox && (
            <div className="mt-5 space-y-4 rounded-2xl border border-[#E7D8BE] bg-[#FFFBF5] p-5">
              <div className="flex flex-col items-center text-center">
                <div className="rounded-2xl border-2 border-[#C68B2C]/40 bg-white p-3 shadow-sm">
                  <QRCodeSVG
                    value={upiUri}
                    size={176}
                    level="M"
                    fgColor="#1F1A17"
                    bgColor="#FFFFFF"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#1F1A17]/75">
                  Scan ₹{CREATOR_CONFIG.reportPriceInr} with GPay, PhonePe,
                  Paytm, or BHIM
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={upiUri}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#C68B2C] px-4 py-2.5 text-xs font-bold text-[#FFFBF5] transition hover:bg-[#b07a22]"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Pay ₹{CREATOR_CONFIG.reportPriceInr} via UPI App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DECDB6] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1F1A17] hover:bg-[#F7EEDB]"
                  >
                    {copiedUpi ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Copied UPI ID</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#C68B2C]" />
                        <span>{upiId}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#E9DEC9] pt-4">
                <label className="mb-1.5 block text-xs font-bold text-[#5C1A1B]">
                  Enter 12-Digit UPI UTR / Reference Number *
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    value={utr}
                    onChange={(e) =>
                      setUtr(e.target.value.replace(/\D/g, "").slice(0, 12))
                    }
                    placeholder="e.g., 436289104512"
                    className="flex-1 rounded-xl border border-[#DECDB6] bg-white px-3.5 py-2.5 font-mono text-sm tracking-widest focus:border-[#5C1A1B] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleGeneratePdf}
                    disabled={loadingPdf}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#5C1A1B] px-5 py-2.5 text-sm font-bold text-[#FFFBF5] transition hover:bg-[#471314] disabled:opacity-50"
                  >
                    {loadingPdf ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#C68B2C]" />
                    ) : (
                      <Download className="h-4 w-4 text-[#C68B2C]" />
                    )}
                    <span>
                      {loadingPdf ? "Generating PDF..." : "Verify & Download PDF"}
                    </span>
                  </button>
                </div>
              </div>

              {isDemoMode && (
                <div className="border-t border-[#E9DEC9] pt-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C1A1B]">
                    <KeyRound className="h-3.5 w-3.5 text-[#C68B2C]" />
                    <span>Or use Demo Admin Passkey (vedic2027)</span>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="password"
                      value={adminPasskey}
                      onChange={(e) => setAdminPasskey(e.target.value)}
                      placeholder="Admin passkey"
                      className="flex-1 rounded-xl border border-[#DECDB6] bg-white px-3 py-2 text-xs focus:border-[#5C1A1B] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleGeneratePdf}
                      disabled={loadingPdf}
                      className="rounded-xl bg-[#C68B2C] px-4 py-2 text-xs font-bold text-[#1F1A17]"
                    >
                      Download
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-[#1F1A17]/60">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B2C]" />
            <span>{CREATOR_CONFIG.footerDisclaimer}</span>
          </p>
        </section>
      </main>

      <footer className="border-t border-[#E9DEC9] bg-[#FBF5EA] py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#1F1A17]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CREATOR_CONFIG.brandName} (
            {CREATOR_CONFIG.handle})
          </p>
          <Link
            href="/studio"
            className="font-semibold text-[#5C1A1B] hover:underline"
          >
            Creator Sample Studio →
          </Link>
        </div>
      </footer>
    </div>
  );
}
