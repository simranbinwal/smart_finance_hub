import { notFound } from "next/navigation";
import { TrendChart } from "@/components/ui/trend-chart";
import { getStockBySymbol, getTrendSignal } from "@/lib/services/finance-service";
import { formatCompactNumber, formatPercent } from "@/lib/utils/format";

type StockDetailPageProps = {
  params: Promise<{ symbol: string }>;
};

export default async function StockDetailPage({ params }: StockDetailPageProps) {
  const { symbol } = await params;
  const stock = await getStockBySymbol(symbol);

  if (!stock) notFound();

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-slate-500">{stock.sector}</div>
            <h1 className="section-title mt-3 text-4xl font-semibold">
              {stock.name} · {stock.symbol}
            </h1>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <span className="pill">{getTrendSignal(stock)}</span>
              <span className="pill">Market cap {stock.marketCap}</span>
              <span className="pill">Volume {formatCompactNumber(stock.volume)}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="section-title text-4xl font-semibold">{stock.price}</div>
            <div
              className={`mt-2 text-lg ${
                stock.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"
              }`}
            >
              {formatPercent(stock.changePercent)}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="panel rounded-[30px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title text-2xl font-semibold">Interactive chart zones</h2>
            <span className="pill text-xs">1D · 1W · 1M · 1Y</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {(["1D", "1W", "1M", "1Y"] as const).map((range) => (
              <div key={range} className="rounded-[24px] bg-slate-50/70 p-5 dark:bg-slate-900/60">
                <div className="mb-3 flex items-center justify-between">
                  <div className="font-semibold">{range} performance</div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{range}</span>
                </div>
                <TrendChart data={stock.history[range]} />
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[30px] p-6">
          <h2 className="section-title text-2xl font-semibold">Price snapshot</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              ["Open", stock.open],
              ["Close", stock.close],
              ["High", stock.high],
              ["Low", stock.low]
            ].map(([label, value]) => (
              <div key={label} className="rounded-[24px] bg-slate-50/70 p-5 dark:bg-slate-900/60">
                <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
                <div className="section-title mt-2 text-2xl font-semibold">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-[24px] bg-gradient-to-br from-orange-500 to-amber-500 p-5 text-white">
            <div className="text-sm uppercase tracking-[0.22em] text-white/70">Smart indicator</div>
            <div className="section-title mt-2 text-3xl font-semibold">{getTrendSignal(stock)}</div>
            <p className="mt-3 text-sm text-white/80">
              Uses a lightweight moving-average comparison between 1W and 1M price series.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
