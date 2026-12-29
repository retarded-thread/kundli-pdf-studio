import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")?.trim();
  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=1&q=${encodeURIComponent(
      `${query}, India`
    )}`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "KundliPdfStudio/1.0 (contact@vedickundli.in)",
      },
    });

    if (!res.ok) {
      return NextResponse.json({ results: [] });
    }

    const data = (await res.json()) as Array<{
      display_name: string;
      lat: string;
      lon: string;
      address?: {
        city?: string;
        town?: string;
        village?: string;
        state?: string;
      };
    }>;

    const results = data.map((item) => {
      const city =
        item.address?.city ??
        item.address?.town ??
        item.address?.village ??
        item.display_name.split(",")[0];
      const state = item.address?.state ?? "India";
      return {
        name: city,
        state,
        lat: Number.parseFloat(item.lat),
        lon: Number.parseFloat(item.lon),
        tz: "+05:30",
      };
    });

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
