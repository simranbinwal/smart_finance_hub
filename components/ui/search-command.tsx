"use client";

import Link from "next/link";
import type { Route } from "next";
import { useEffect, useState } from "react";
import { SearchResult } from "@/types/finance";

const resultHref = (result: SearchResult): Route => {
  if (result.kind === "stock") return `/stocks/${result.value}` as Route;
  if (result.kind === "currency") return "/currency";
  return "/crypto";
};

export function SearchCommand() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const timeout = window.setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = (await response.json()) as SearchResult[];
      setResults(data);
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [query]);

  return (
    <div className="relative w-full max-w-xl">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search stocks, currencies, or crypto"
        className="w-full rounded-2xl border border-slate-300/40 bg-white/80 px-4 py-3 text-sm text-slate-800 outline-none ring-0 transition focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
      />
      {results.length > 0 ? (
        <div className="panel absolute top-14 z-20 w-full rounded-2xl p-2">
          {results.map((result) => (
            <Link
              key={`${result.kind}-${result.value}`}
              href={resultHref(result)}
              className="block rounded-xl px-3 py-2 transition hover:bg-slate-100/80 dark:hover:bg-slate-900/70"
            >
              <div className="text-sm font-semibold">{result.label}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {result.description}
              </div>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
