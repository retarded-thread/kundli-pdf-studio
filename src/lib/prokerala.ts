import { KundliChartData, ReportRequest } from "@/lib/types";

interface TokenCache {
  accessToken: string;
  expiresAt: number;
}

let cachedToken: TokenCache | null = null;

const RASHIS = [
  { name: "Mesha (Aries)", lord: "Mars" },
  { name: "Vrishabha (Taurus)", lord: "Venus" },
  { name: "Mithuna (Gemini)", lord: "Mercury" },
  { name: "Karka (Cancer)", lord: "Moon" },
  { name: "Simha (Leo)", lord: "Sun" },
  { name: "Kanya (Virgo)", lord: "Mercury" },
  { name: "Tula (Libra)", lord: "Venus" },
  { name: "Vrishchika (Scorpio)", lord: "Mars" },
  { name: "Dhanu (Sagittarius)", lord: "Jupiter" },
  { name: "Makara (Capricorn)", lord: "Saturn" },
  { name: "Kumbha (Aquarius)", lord: "Saturn" },
  { name: "Meena (Pisces)", lord: "Jupiter" },
];

const NAKSHATRAS = [
  { name: "Ashwini", lord: "Ketu" },
  { name: "Bharani", lord: "Venus" },
  { name: "Krittika", lord: "Sun" },
  { name: "Rohini", lord: "Moon" },
  { name: "Mrigashira", lord: "Mars" },
  { name: "Ardra", lord: "Rahu" },
  { name: "Punarvasu", lord: "Jupiter" },
  { name: "Pushya", lord: "Saturn" },
  { name: "Ashlesha", lord: "Mercury" },
  { name: "Magha", lord: "Ketu" },
  { name: "Purva Phalguni", lord: "Venus" },
  { name: "Uttara Phalguni", lord: "Sun" },
  { name: "Hasta", lord: "Moon" },
  { name: "Chitra", lord: "Mars" },
  { name: "Swati", lord: "Rahu" },
  { name: "Vishakha", lord: "Jupiter" },
  { name: "Anuradha", lord: "Saturn" },
  { name: "Jyeshtha", lord: "Mercury" },
  { name: "Mula", lord: "Ketu" },
  { name: "Purva Ashadha", lord: "Venus" },
  { name: "Uttara Ashadha", lord: "Sun" },
  { name: "Shravana", lord: "Moon" },
  { name: "Dhanishta", lord: "Mars" },
  { name: "Shatabhisha", lord: "Rahu" },
  { name: "Purva Bhadrapada", lord: "Jupiter" },
  { name: "Uttara Bhadrapada", lord: "Saturn" },
  { name: "Revati", lord: "Mercury" },
];

const DASHAS = [
  "Jupiter",
  "Saturn",
  "Mercury",
  "Venus",
  "Sun",
  "Moon",
  "Mars",
  "Rahu",
  "Ketu",
];

function deterministicHash(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function buildMockKundli(input: ReportRequest): KundliChartData {
  const seed = `${input.dob}-${input.birthTime}-${input.lat.toFixed(2)}-${input.lon.toFixed(2)}`;
  const h = deterministicHash(seed);

  const lagnaObj = RASHIS[h % RASHIS.length];
  const rashiObj = RASHIS[(h >>> 3) % RASHIS.length];
  const nakObj = NAKSHATRAS[(h >>> 5) % NAKSHATRAS.length];
  const pada = (h % 4) + 1;
  const maha = DASHAS[(h >>> 7) % DASHAS.length];
  const antar = DASHAS[((h >>> 9) + 2) % DASHAS.length];

  return {
    lagna: lagnaObj.name,
    lagnaLord: lagnaObj.lord,
    rashi: rashiObj.name,
    rashiLord: rashiObj.lord,
    nakshatra: nakObj.name,
    nakshatraPada: pada,
    nakshatraLord: nakObj.lord,
    currentMahadasha: maha,
    mahadashaPeriod: "2023 – 2039",
    currentAntardasha: antar,
    antardashaPeriod: "Sep 2026 – Nov 2028",
    manglikStatus: h % 3 === 0 ? "Mild Manglik (Cancelled by Jupiter Aspect)" : "Non-Manglik",
    source: "mock",
  };
}

async function getProkeralaToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.accessToken;
  }

  const clientId = process.env.PROKERALA_CLIENT_ID;
  const clientSecret = process.env.PROKERALA_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Missing Prokerala credentials");
  }

  const body = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: clientId,
    client_secret: clientSecret,
  });

  const res = await fetch("https://api.prokerala.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!res.ok) {
    throw new Error(`Prokerala token error: ${res.status}`);
  }

  const data = (await res.json()) as {
    access_token: string;
    expires_in: number;
  };

  cachedToken = {
    accessToken: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };

  return data.access_token;
}

export async function fetchKundliData(
  input: ReportRequest
): Promise<KundliChartData> {
  const isMock =
    process.env.DEMO_MOCK_MODE === "true" ||
    !process.env.PROKERALA_CLIENT_ID ||
    !process.env.PROKERALA_CLIENT_SECRET;

  if (isMock) {
    return buildMockKundli(input);
  }

  try {
    const token = await getProkeralaToken();
    const datetime = `${input.dob}T${input.birthTime}:00${input.tz}`;
    const coordinates = `${input.lat},${input.lon}`;

    const params = new URLSearchParams({
      ayanamsa: "1",
      coordinates,
      datetime,
    });

    const [kundliRes, dashaRes] = await Promise.all([
      fetch(`https://api.prokerala.com/v2/astrology/kundli?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
      fetch(
        `https://api.prokerala.com/v2/astrology/dasha-periods?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      ),
    ]);

    if (!kundliRes.ok) {
      throw new Error(`Prokerala kundli error: ${kundliRes.status}`);
    }

    const kundliJson = (await kundliRes.json()) as {
      data?: {
        nakshatra_details?: {
          nakshatra?: { name?: string; pada?: number; lord?: { name?: string } };
          chandra_rasi?: { name?: string; lord?: { name?: string } };
          soorya_rasi?: { name?: string; lord?: { name?: string } };
        };
        mangal_dosha?: { description?: string; has_dosha?: boolean };
      };
    };

    const dashaJson = dashaRes.ok
      ? ((await dashaRes.json()) as {
          data?: {
            dasha_periods?: Array<{
              name?: string;
              start?: string;
              end?: string;
              antardasha?: Array<{
                name?: string;
                start?: string;
                end?: string;
              }>;
            }>;
          };
        })
      : null;

    const fallback = buildMockKundli(input);
    const nd = kundliJson.data?.nakshatra_details;

    const now = new Date();
    let currentMaha = fallback.currentMahadasha;
    let mahaPeriod = fallback.mahadashaPeriod;
    let currentAntar = fallback.currentAntardasha;
    let antarPeriod = fallback.antardashaPeriod;

    const periods = dashaJson?.data?.dasha_periods ?? [];
    const activeMaha = periods.find((p) => {
      if (!p.start || !p.end) return false;
      return new Date(p.start) <= now && now <= new Date(p.end);
    });

    if (activeMaha?.name) {
      currentMaha = activeMaha.name;
      mahaPeriod = `${activeMaha.start?.slice(0, 4) ?? ""} – ${activeMaha.end?.slice(0, 4) ?? ""}`;
      const activeAntar = activeMaha.antardasha?.find((a) => {
        if (!a.start || !a.end) return false;
        return new Date(a.start) <= now && now <= new Date(a.end);
      });
      if (activeAntar?.name) {
        currentAntar = activeAntar.name;
        antarPeriod = `${activeAntar.start?.slice(0, 7) ?? ""} – ${activeAntar.end?.slice(0, 7) ?? ""}`;
      }
    }

    return {
      lagna: nd?.soorya_rasi?.name ?? fallback.lagna,
      lagnaLord: nd?.soorya_rasi?.lord?.name ?? fallback.lagnaLord,
      rashi: nd?.chandra_rasi?.name ?? fallback.rashi,
      rashiLord: nd?.chandra_rasi?.lord?.name ?? fallback.rashiLord,
      nakshatra: nd?.nakshatra?.name ?? fallback.nakshatra,
      nakshatraPada: nd?.nakshatra?.pada ?? fallback.nakshatraPada,
      nakshatraLord: nd?.nakshatra?.lord?.name ?? fallback.nakshatraLord,
      currentMahadasha: currentMaha,
      mahadashaPeriod: mahaPeriod,
      currentAntardasha: currentAntar,
      antardashaPeriod: antarPeriod,
      manglikStatus:
        kundliJson.data?.mangal_dosha?.has_dosha === true
          ? "Manglik Dosha Present"
          : "Non-Manglik",
      source: "prokerala",
    };
  } catch {
    return buildMockKundli(input);
  }
}
