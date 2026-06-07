import { TrendChart } from "@/components/ui/trend-chart";
import { getDashboardData, getNews, getTrendSignal, getUserProfile } from "@/lib/services/finance-service";
import { formatPercent } from "@/lib/utils/format";

export default async function DashboardPage() {
  const [dashboard, user, newsFeed] = await Promise.all([
    getDashboardData(),
    getUserProfile(),
    getNews()
  ]);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="panel fade-up rounded-[32px] p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-sm uppercase tracking-[0.22em] text-slate-500">
                Personalized hub
              </div>
              <h1 className="section-title mt-3 text-4xl font-semibold">
                Welcome back, {user.name.split(" ")[0]}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                Your dashboard blends market status, watchlist health, trend signals,
                curated headlines, and recommendation logic based on the sectors you follow.
              </p>
            </div>
            <span className="pill text-xs">{dashboard.marketStatus}</span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="panel-strong rounded-[24px] p-5">
              <div className="text-sm text-slate-500 dark:text-slate-400">Top stock</div>
              <div className="section-title mt-2 text-2xl font-semibold">
                {dashboard.topStock.symbol}
              </div>
              <div className="mt-1 text-sm text-emerald-500">
                {formatPercent(dashboard.topStock.changePercent)}
              </div>
            </div>
            <div className="panel-strong rounded-[24px] p-5">
              <div className="text-sm text-slate-500 dark:text-slate-400">Trending news</div>
              <div className="mt-2 text-base font-semibold">{dashboard.trendingNews.title}</div>
            </div>
            <div className="panel-strong rounded-[24px] p-5">
              <div className="text-sm text-slate-500 dark:text-slate-400">Saved sectors</div>
              <div className="mt-2 text-base font-semibold">
                {user.preferences.favoriteSectors.join(", ")}
              </div>
            </div>
          </div>
        </div>

        <div className="panel fade-up rounded-[32px] p-7">
          <div className="text-sm uppercase tracking-[0.22em] text-slate-500">
            Profile dashboard
          </div>
          <div className="mt-3 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-orange-500 text-lg font-semibold text-white">
              {user.name
                .split(" ")
                .map((item) => item[0])
                .join("")}
            </div>
            <div>
              <div className="font-semibold">{user.name}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{user.email}</div>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="rounded-2xl bg-slate-50/70 px-4 py-4 dark:bg-slate-900/60">
              Favorite stocks: {user.preferences.favoriteStocks.join(", ")}
            </div>
            <div className="rounded-2xl bg-slate-50/70 px-4 py-4 dark:bg-slate-900/60">
              Favorite currencies: {user.preferences.favoriteCurrencies.join(", ")}
            </div>
            <div className="rounded-2xl bg-slate-50/70 px-4 py-4 dark:bg-slate-900/60">
              Watchlist: {user.watchlist.join(", ")}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr_0.9fr]">
        <div className="panel rounded-[30px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title text-2xl font-semibold">Watchlist performance</h2>
            <span className="pill text-xs">{dashboard.watchlist.length} assets</span>
          </div>
          <div className="space-y-4">
            {dashboard.watchlist.map((stock) => (
              <div
                key={stock.symbol}
                className="rounded-[24px] border border-slate-200/10 bg-slate-50/60 px-4 py-4 dark:bg-slate-900/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{stock.symbol}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{stock.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{stock.price}</div>
                    <div className="text-sm text-emerald-500">{getTrendSignal(stock)}</div>
                  </div>
                </div>
                <TrendChart data={stock.history["1M"]} />
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[30px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title text-2xl font-semibold">Sector pulse</h2>
            <span className="pill text-xs">Market breadth</span>
          </div>
          <div className="space-y-4">
            {dashboard.sectorPerformance.map((sector) => (
              <div key={sector.sector}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>{sector.sector}</span>
                  <span
                    className={
                      sector.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"
                    }
                  >
                    {formatPercent(sector.changePercent)}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200/30 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      sector.changePercent >= 0 ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                    style={{ width: `${Math.min(Math.abs(sector.changePercent) * 22, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[30px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title text-2xl font-semibold">Smart picks</h2>
            <span className="pill text-xs">Recommendation logic</span>
          </div>
          <div className="space-y-4">
            {dashboard.recommendations.map((item) => (
              <div key={item.symbol} className="rounded-[24px] bg-slate-50/70 p-4 dark:bg-slate-900/60">
                <div className="font-semibold">{item.symbol}</div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel rounded-[30px] p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="section-title text-2xl font-semibold">Market-moving headlines</h2>
          <span className="pill text-xs">Sentiment-aware news</span>
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          {newsFeed.slice(0, 3).map((item) => (
            <div key={item.id} className="rounded-[24px] bg-slate-50/70 p-5 dark:bg-slate-900/60">
              <div className="text-xs uppercase tracking-[0.22em] text-slate-500">
                {item.category}
              </div>
              <div className="mt-3 text-lg font-semibold">{item.title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
