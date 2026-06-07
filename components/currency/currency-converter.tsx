"use client";

import { useMemo, useState } from "react";
import { TrendChart } from "@/components/ui/trend-chart";
import { CurrencyPair } from "@/types/finance";
import { formatCurrency } from "@/lib/utils/format";

type CurrencyConverterProps = {
  pairs: CurrencyPair[];
  favorites: string[];
};

export function CurrencyConverter({
  pairs,
  favorites
}: CurrencyConverterProps) {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [amount, setAmount] = useState(1000);

  const currencies = useMemo(
    () => Array.from(new Set(pairs.flatMap((pair) => [pair.from, pair.to]))),
    [pairs]
  );

  const selectedPair =
    pairs.find((pair) => pair.from === from && pair.to === to) ??
    pairs.find((pair) => pair.from === to && pair.to === from);

  const rate = selectedPair
    ? selectedPair.from === from
      ? selectedPair.rate
      : 1 / selectedPair.rate
    : 1;

  const converted = amount * rate;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="panel fade-up rounded-[28px] p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="section-title text-2xl font-semibold">Real-time conversion</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Built for live exchange APIs, currently backed by demo data.
            </p>
          </div>
          <span className="pill text-xs">Favorite pairs: {favorites.join(", ")}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="text-sm">
            <span className="mb-2 block text-slate-500 dark:text-slate-400">Amount</span>
            <input
              type="number"
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value) || 0)}
              className="w-full rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            />
          </label>

          <label className="text-sm">
            <span className="mb-2 block text-slate-500 dark:text-slate-400">From</span>
            <select
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              className="w-full rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            <span className="mb-2 block text-slate-500 dark:text-slate-400">To</span>
            <select
              value={to}
              onChange={(event) => setTo(event.target.value)}
              className="w-full rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 rounded-[26px] bg-gradient-to-br from-teal-500 to-cyan-500 p-6 text-white">
          <div className="text-sm uppercase tracking-[0.24em] text-white/70">Instant result</div>
          <div className="section-title mt-3 text-4xl font-semibold">
            {formatCurrency(converted, to)}
          </div>
          <div className="mt-2 text-sm text-white/80">
            1 {from} = {rate.toFixed(4)} {to}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {pairs.map((pair) => (
          <div key={pair.pair} className="panel fade-up rounded-[28px] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{pair.pair}</div>
                <div className="section-title text-2xl font-semibold">{pair.rate}</div>
              </div>
              <div className="pill text-xs">Historical trend</div>
            </div>
            <TrendChart data={pair.history} colorClassName="stroke-orange-500" />
          </div>
        ))}
      </div>
    </div>
  );
}
