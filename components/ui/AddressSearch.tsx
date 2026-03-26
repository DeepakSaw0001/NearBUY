"use client";

import { useState, useEffect, useRef } from "react";
import { getAddressSuggestions }       from "@/lib/geo";

interface AddressSearchProps {
  onSelect: (result: { label: string; lat: number; lng: number }) => void;
  placeholder?: string;
  defaultValue?: string;
}

export function AddressSearch({
  onSelect,
  placeholder = "Search address…",
  defaultValue = "",
}: AddressSearchProps) {
  const [query,       setQuery]       = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<{ label: string; lat: number; lng: number }[]>([]);
  const [open,        setOpen]        = useState(false);
  const [loading,     setLoading]     = useState(false);
  const debounceRef   = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      const results = await getAddressSuggestions(query);
      setSuggestions(results);
      setOpen(true);
      setLoading(false);
    }, 400);
  }, [query]);

  function handleSelect(item: { label: string; lat: number; lng: number }) {
    setQuery(item.label);
    setOpen(false);
    setSuggestions([]);
    onSelect(item);
  }

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      {loading && (
        <div className="absolute right-3 top-3 text-xs text-slate-400">
          Searching…
        </div>
      )}

      {open && suggestions.length > 0 && (
        <ul className="absolute z-50 mt-1 w-full rounded-lg border border-slate-200 bg-white shadow-lg">
          {suggestions.map((s, i) => (
            <li
              key={i}
              onClick={() => handleSelect(s)}
              className="cursor-pointer px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
            >
              📍 {s.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}