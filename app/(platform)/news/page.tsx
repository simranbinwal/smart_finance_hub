import { getNews } from "@/lib/services/finance-service";
import { impactTone } from "@/lib/utils/format";

export default async function NewsPage() {
  const newsItems = await getNews();

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Finance news aggregator</div>
            <h1 className="section-title mt-3 text-4xl font-semibold">Signal-rich market headlines</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              Curated across stocks, crypto, economy, and global markets, with impact tags
              and related stock references to make the feed more actionable.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {["stocks", "crypto", "economy", "global markets"].map((category) => (
              <span key={category} className="pill text-xs capitalize">
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        {newsItems.map((item) => (
          <article key={item.id} className="panel rounded-[28px] p-6">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-500">
              <span>{item.category}</span>
              <span>{item.source}</span>
              <span>{item.publishedAt}</span>
            </div>
            <h2 className="section-title mt-4 text-2xl font-semibold">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${impactTone(item.impact)}`}>
                {item.impact}
              </span>
              {item.relatedSymbols.map((symbol) => (
                <span key={symbol} className="pill text-xs">
                  {symbol}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
