"use client";

import { useState } from "react";
import { TrendChart } from "@/components/ui/trend-chart";
import { formatCompactNumber, formatPercent } from "@/lib/utils/format";
import { Stock } from "@/types/finance";

type CompareBoardProps = {
  stocks: Stock[];
};

export function CompareBoard({ stocks }: CompareBoardProps) {
  const [selected, setSelected] = useState(stocks.slice(0, 3).map((stock) => stock.symbol));
  const compared = selected
    .map((symbol) => stocks.find((stock) => stock.symbol === symbol))
    .filter(Boolean) as Stock[];

  const updateSelection = (index: number, symbol: string) => {
    setSelected((current) => current.map((value, currentIndex) => (currentIndex === index ? symbol : value)));
  };

  return (
    <div className="panel rounded-[28px] p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h2 className="section-title text-2xl font-semibold">Stock comparison</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Compare up to three names with price, momentum, volume, and quick trend visuals.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {selected.map((symbol, index) => (
            <select
              key={`${symbol}-${index}`}
              value={symbol}
              onChange={(event) => updateSelection(index, event.target.value)}
              className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-950/50"
            >
              {stocks.map((stock) => (
                <option key={stock.symbol} value={stock.symbol}>
                  {stock.symbol}
                </option>
              ))}
            </select>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-500 dark:text-slate-400">
            <tr>
              <th className="pb-4 font-medium">Metric</th>
              {compared.map((stock) => (
                <th key={stock.symbol} className="pb-4 font-medium">
                  {stock.symbol}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-t border-slate-200/10">
              <td className="py-4">Price</td>
              {compared.map((stock) => (
                <td key={stock.symbol} className="py-4 font-semibold">
                  {stock.price}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200/10">
              <td className="py-4">Daily change</td>
              {compared.map((stock) => (
                <td
                  key={stock.symbol}
                  className={`py-4 font-semibold ${
                    stock.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"
                  }`}
                >
                  {formatPercent(stock.changePercent)}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200/10">
              <td className="py-4">Volume</td>
              {compared.map((stock) => (
                <td key={stock.symbol} className="py-4">
                  {formatCompactNumber(stock.volume)}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200/10">
              <td className="py-4">Trend signal</td>
              {compared.map((stock) => (
                <td key={stock.symbol} className="py-4">
                  {stock.changePercent >= 0 ? "Uptrend" : "Downtrend"}
                </td>
              ))}
            </tr>
            <tr className="border-t border-slate-200/10">
              <td className="py-4">1M chart</td>
              {compared.map((stock) => (
                <td key={stock.symbol} className="py-4">
                  <TrendChart
                    data={stock.history["1M"]}
                    colorClassName={
                      stock.changePercent >= 0 ? "stroke-emerald-500" : "stroke-rose-500"
                    }
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
