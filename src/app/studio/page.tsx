"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  KeyRound,
  Loader2,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  CityAutocomplete,
  CitySelection,
} from "@/components/CityAutocomplete";
import { FocusArea, ReportLanguage } from "@/lib/types";

export default function CreatorStudioPage() {
  const [passkey, setPasskey] = useState("");
  const [creatorName, setCreatorName] = useState("Pandit Rajesh Sharma");
  const [brandName, setBrandName] = useState("Vedic Jyotish Kendra");
  const [handle, setHandle] = useState("@panditrajesh.astro");
  const [accentColor, setAccentColor] = useState("#5C1A1B");

  const [sampleName, setSampleName] = useState("Ananya Kulkarni");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Female");
  const [dob, setDob] = useState("1996-11-12");
  const [birthTime, setBirthTime] = useState("10:45");
  const [city, setCity] = useState<CitySelection | null>({
    name: "Pune",
    state: "Maharashtra",
    lat: 18.5204,
    lon: 73.8567,
    tz: "+05:30",
  });
  const [language, setLanguage] = useState<ReportLanguage>("Hinglish");
  const [focusArea, setFocusArea] = useState<FocusArea>("Career & Exams");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateSample = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passkey.trim()) {
      setError("Enter your ADMIN_PASSKEY (default: vedic2027).");
      return;
    }
    if (!city) {
      setError("Please select a birth city.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: sampleName.trim(),
          gender,
          dob,
          birthTime,
          birthCity: `${city.name}, ${city.state}`,
          lat: city.lat,
          lon: city.lon,
          tz: city.tz,
          language,
          focusArea,
          adminPasskey: passkey.trim(),
          creatorOverride: {
            brandName: brandName.trim(),
            creatorName: creatorName.trim(),
            handle: handle.trim(),
            accentColor,
          },
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error ?? "Failed to generate branded sample PDF.");
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const slug = creatorName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      a.download = `sample-2027-report-for-${slug || "creator"}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      setError("Network error while generating sample PDF.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1F1A17]">
      <header className="border-b border-[#E9DEC9] bg-[#FFFBF5]">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C1A1B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Storefront</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C68B2C]">
            <Wand2 className="h-3.5 w-3.5" />
            Creator Pitch Studio
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 pb-16">
        <div className="rounded-3xl border border-[#E7D8BE] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C68B2C]">
            Batch Sample Generator
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-[#5C1A1B]">
            Generate a Custom-Branded Sample PDF
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#1F1A17]/75">
            Type any target Instagram/YouTube astrologer&apos;s name &amp;
            handle to download a 5-page A4 sample PDF with{" "}
            <strong>their branding on the cover</strong>—ready to DM immediately.
          </p>

          <form onSubmit={handleGenerateSample} className="mt-6 space-y-6">
            <div className="rounded-2xl border border-[#E7D8BE] bg-[#FFFBF5] p-4">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#5C1A1B]">
                <KeyRound className="h-3.5 w-3.5 text-[#C68B2C]" />
                <span>Admin Passkey *</span>
              </label>
              <input
                type="password"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                placeholder="Enter ADMIN_PASSKEY (default: vedic2027)"
                className="w-full rounded-xl border border-[#DECDB6] bg-white px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
              />
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#5C1A1B]">
                1. Target Creator Branding (Cover &amp; Upsell CTA)
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Creator Name *
                  </label>
                  <input
                    type="text"
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Instagram / YouTube Handle *
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Brand / Studio Name *
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Cover Accent Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="h-10 w-12 cursor-pointer rounded-lg border border-[#DECDB6]"
                    />
                    <input
                      type="text"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="flex-1 rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3 py-2.5 font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#F0E5D3] pt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#5C1A1B]">
                2. Sample Person Birth Details
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Sample Client Name
                  </label>
                  <input
                    type="text"
                    value={sampleName}
                    onChange={(e) => setSampleName(e.target.value)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#5C1A1B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Report Language
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["English", "Hinglish"] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setLanguage(lang)}
                        className={`rounded-xl border py-2.5 text-xs font-semibold ${
                          language === lang
                            ? "border-[#5C1A1B] bg-[#5C1A1B] text-[#FFFBF5]"
                            : "border-[#DECDB6] bg-[#FFFBF5]"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Time of Birth
                  </label>
                  <input
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) =>
                      setGender(e.target.value as "Male" | "Female" | "Other")
                    }
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Focus Area
                  </label>
                  <select
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value as FocusArea)}
                    className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] px-3.5 py-2.5 text-sm"
                  >
                    <option value="Career & Exams">Career &amp; Exams</option>
                    <option value="Business & Money">
                      Business &amp; Money
                    </option>
                    <option value="Marriage & Relationships">
                      Marriage &amp; Relationships
                    </option>
                    <option value="Overall 2027">Overall 2027</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold">
                    Birth City
                  </label>
                  <CityAutocomplete value={city} onChange={setCity} />
                </div>
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5C1A1B] px-6 py-3.5 text-sm font-bold text-[#FFFBF5] shadow-sm transition hover:bg-[#471314] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#C68B2C]" />
                  <span>Rendering Custom A4 PDF...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 text-[#C68B2C]" />
                  <span>Download Branded Sample PDF</span>
                  <Sparkles className="h-4 w-4 text-[#C68B2C]" />
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
