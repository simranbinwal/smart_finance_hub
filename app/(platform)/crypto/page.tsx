import { TrendChart } from "@/components/ui/trend-chart";
import { getCryptoAssets } from "@/lib/services/finance-service";
import { formatPercent } from "@/lib/utils/format";

export default async function CryptoPage() {
  const assets = await getCryptoAssets();

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Crypto tracker</div>
        <h1 className="section-title mt-3 text-4xl font-semibold">Modern market coverage</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Watch Bitcoin, Ethereum, and other crypto assets with price, market cap, and momentum.
        </p>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        {assets.map((asset) => (
          <div key={asset.symbol} className="panel rounded-[28px] p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{asset.symbol}</div>
                <div className="section-title mt-2 text-2xl font-semibold">{asset.name}</div>
              </div>
              <span
                className={`pill text-xs ${
                  asset.changePercent >= 0 ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {formatPercent(asset.changePercent)}
              </span>
            </div>
            <div className="mt-4 text-3xl font-semibold">${asset.price.toLocaleString()}</div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Market cap {asset.marketCap}
            </div>
            <TrendChart
              data={asset.history}
              colorClassName={
                asset.changePercent >= 0 ? "stroke-emerald-500" : "stroke-rose-500"
              }
            />
          </div>
        ))}
      </section>
    </div>
  );
}
