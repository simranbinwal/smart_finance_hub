import Link from "next/link";

const features = [
  "User system with preferences, watchlist, profile dashboard, and theme toggle",
  "Stock explorer with details, gainers, losers, sector heat, comparison, and trend signal",
  "Finance news aggregator with categories, impact tags, and related tickers",
  "Currency converter, crypto tracker, alerts, calculators, and admin panel"
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-pattern opacity-50" />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="panel fade-up rounded-[36px] p-8 lg:p-12">
          <div className="flex flex-wrap gap-3">
            <span className="pill text-xs uppercase tracking-[0.24em] text-slate-500">
              Full-stack finance platform
            </span>
            <span className="pill text-xs uppercase tracking-[0.24em] text-slate-500">
              Demo + live-ready services
            </span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="section-title max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl">
                Build a finance website that feels like a product, not a project demo.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                This scaffold gives you a sharp starting point for stocks, news, currency,
                crypto, calculators, alerts, and a personalized dashboard, all organized in
                a clean full-stack structure.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="rounded-2xl bg-teal-500 px-6 py-3 text-sm font-semibold text-white"
                >
                  Open dashboard
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-2xl border border-slate-300/40 px-6 py-3 text-sm font-semibold dark:border-slate-700"
                >
                  View auth flow
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={feature}
                  className="panel-strong fade-up rounded-[28px] p-5"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Feature {index + 1}
                  </div>
                  <div className="mt-2 text-lg font-semibold">{feature}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
