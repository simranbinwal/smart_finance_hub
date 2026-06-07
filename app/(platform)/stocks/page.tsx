import Link from "next/link";
import type { Route } from "next";
import { CompareBoard } from "@/components/stocks/compare-board";
import { TrendChart } from "@/components/ui/trend-chart";
import { getStockOverview, getTrendSignal } from "@/lib/services/finance-service";
import { formatCompactNumber, formatPercent } from "@/lib/utils/format";

type StocksPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function StocksPage({ searchParams }: StocksPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const query = typeof resolvedSearchParams.q === "string" ? resolvedSearchParams.q : undefined;
  const overview = await getStockOverview(query);

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">Stock market module</div>
            <h1 className="section-title mt-3 text-4xl font-semibold">Live-ready stock intelligence</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              Search stocks, track gainers and losers, compare names side by side, and surface
              simple trend signals using moving-average style logic.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-3" action="/stocks">
            <input
              name="q"
              defaultValue={query}
              placeholder="Search AAPL, TCS, energy..."
              className="w-full rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            />
            <button className="rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="panel rounded-[30px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title text-2xl font-semibold">Tracked stocks</h2>
            <span className="pill text-xs">{overview.stocks.length} results</span>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {overview.stocks.map((stock) => (
              <Link
                key={stock.symbol}
                href={`/stocks/${stock.symbol}` as Route}
                className="rounded-[24px] border border-slate-200/10 bg-slate-50/70 p-5 transition hover:-translate-y-1 hover:border-teal-500/30 dark:bg-slate-900/60"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{stock.symbol}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{stock.name}</div>
                  </div>
                  <span className="pill text-xs">{stock.sector}</span>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <div className="section-title text-2xl font-semibold">{stock.price}</div>
                    <div
                      className={`text-sm ${
                        stock.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"
                      }`}
                    >
                      {formatPercent(stock.changePercent)}
                    </div>
                  </div>
                  <div className="text-right text-sm text-slate-500 dark:text-slate-400">
                    <div>{getTrendSignal(stock)}</div>
                    <div>Vol {formatCompactNumber(stock.volume)}</div>
                  </div>
                </div>
                <TrendChart
                  data={stock.history["1M"]}
                  colorClassName={
                    stock.changePercent >= 0 ? "stroke-emerald-500" : "stroke-rose-500"
                  }
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel rounded-[30px] p-6">
            <h2 className="section-title text-2xl font-semibold">Top gainers</h2>
            <div className="mt-5 space-y-3">
              {overview.gainers.map((stock) => (
                <div key={stock.symbol} className="rounded-2xl bg-slate-50/70 px-4 py-4 dark:bg-slate-900/60">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{stock.name}</div>
                    </div>
                    <div className="text-emerald-500">{formatPercent(stock.changePercent)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel rounded-[30px] p-6">
            <h2 className="section-title text-2xl font-semibold">Top losers</h2>
            <div className="mt-5 space-y-3">
              {overview.losers.map((stock) => (
                <div key={stock.symbol} className="rounded-2xl bg-slate-50/70 px-4 py-4 dark:bg-slate-900/60">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{stock.name}</div>
                    </div>
                    <div className={stock.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"}>
                      {formatPercent(stock.changePercent)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CompareBoard stocks={overview.stocks} />
    </div>
  );
}
