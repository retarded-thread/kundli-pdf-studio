"use client";

import React, { useMemo, useState } from "react";
import { Loader2, MapPin, Search } from "lucide-react";
import citiesData from "@/data/indianCities.json";

export interface CitySelection {
  name: string;
  state: string;
  lat: number;
  lon: number;
  tz: string;
}

interface CityAutocompleteProps {
  value: CitySelection | null;
  onChange: (city: CitySelection) => void;
}

const CITIES = citiesData as CitySelection[];

export function CityAutocomplete({ value, onChange }: CityAutocompleteProps) {
  const [query, setQuery] = useState(
    value ? `${value.name}, ${value.state}` : ""
  );
  const [open, setOpen] = useState(false);
  const [remoteResults, setRemoteResults] = useState<CitySelection[]>([]);
  const [searchingRemote, setSearchingRemote] = useState(false);

  const localMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CITIES.slice(0, 8);
    return CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const handleSearchRemote = async () => {
    if (query.trim().length < 2) return;
    setSearchingRemote(true);
    try {
      const res = await fetch(
        `/api/geocode?q=${encodeURIComponent(query.trim())}`
      );
      if (res.ok) {
        const json = (await res.json()) as { results?: CitySelection[] };
        setRemoteResults(json.results ?? []);
      }
    } finally {
      setSearchingRemote(false);
    }
  };

  const selectCity = (city: CitySelection) => {
    setQuery(`${city.name}, ${city.state}`);
    setOpen(false);
    setRemoteResults([]);
    onChange(city);
  };

  const combined =
    remoteResults.length > 0 ? remoteResults : localMatches;

  return (
    <div className="relative">
      <div className="relative">
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C68B2C]" />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setRemoteResults([]);
            setOpen(true);
          }}
          placeholder="Search Indian city (e.g., Jaipur, Pune, Patna)"
          className="w-full rounded-xl border border-[#DECDB6] bg-[#FFFBF5] py-2.5 pl-9 pr-3 text-sm focus:border-[#5C1A1B] focus:outline-none"
        />
      </div>

      {value && (
        <p className="mt-1 text-[11px] text-[#1F1A17]/60">
          Selected: {value.name}, {value.state} ({value.lat.toFixed(2)}°N,{" "}
          {value.lon.toFixed(2)}°E • IST {value.tz})
        </p>
      )}

      {open && (
        <div className="absolute z-30 mt-1 max-h-60 w-full overflow-y-auto rounded-xl border border-[#DECDB6] bg-white shadow-lg">
          {combined.map((city) => (
            <button
              key={`${city.name}-${city.state}-${city.lat}`}
              type="button"
              onClick={() => selectCity(city)}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs hover:bg-[#FBF4E7]"
            >
              <span className="font-semibold text-[#1F1A17]">{city.name}</span>
              <span className="text-[#1F1A17]/60">{city.state}</span>
            </button>
          ))}

          {localMatches.length === 0 && remoteResults.length === 0 && (
            <div className="p-3 text-center">
              <p className="text-xs text-[#1F1A17]/65">
                City not in quick list.
              </p>
              <button
                type="button"
                onClick={handleSearchRemote}
                disabled={searchingRemote}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#5C1A1B] px-3 py-1.5 text-xs font-semibold text-[#FFFBF5]"
              >
                {searchingRemote ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Search className="h-3.5 w-3.5" />
                )}
                <span>Search OpenStreetMap</span>
              </button>
            </div>
          )}

          {localMatches.length > 0 && (
            <div className="border-t border-[#F0E5D3] p-2 text-center">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[11px] font-medium text-[#1F1A17]/60 hover:text-[#5C1A1B]"
              >
                Close list
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
