import { getAlerts, getPlatformHealth, getStockOverview, getUserProfile } from "@/lib/services/finance-service";

export default async function AdminPage() {
  const [health, user, stocks, alerts] = await Promise.all([
    getPlatformHealth(),
    getUserProfile(),
    getStockOverview(),
    getAlerts()
  ]);

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Admin panel</div>
            <h1 className="section-title mt-3 text-4xl font-semibold">Platform operations overview</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              A foundation for monitoring users, content, API usage, and data-source health.
            </p>
          </div>
          <span className="pill text-xs">{user.role.toUpperCase()}</span>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="panel rounded-[28px] p-6">
          <div className="text-sm text-slate-500 dark:text-slate-400">Tracked users</div>
          <div className="section-title mt-2 text-3xl font-semibold">1</div>
        </div>
        <div className="panel rounded-[28px] p-6">
          <div className="text-sm text-slate-500 dark:text-slate-400">Assets indexed</div>
          <div className="section-title mt-2 text-3xl font-semibold">{stocks.stocks.length}</div>
        </div>
        <div className="panel rounded-[28px] p-6">
          <div className="text-sm text-slate-500 dark:text-slate-400">Alerts configured</div>
          <div className="section-title mt-2 text-3xl font-semibold">{alerts.length}</div>
        </div>
      </section>

      <section className="panel rounded-[30px] p-6">
        <h2 className="section-title text-2xl font-semibold">API and adapter health</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {health.apiSources.map((source) => (
            <div key={source.name} className="rounded-[24px] bg-slate-50/70 p-5 dark:bg-slate-900/60">
              <div className="font-semibold">{source.name}</div>
              <div className="mt-2 text-sm text-slate-500 dark:text-slate-400">{source.status}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
