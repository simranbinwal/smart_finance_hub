import { AlertsPanel } from "@/components/alerts/alerts-panel";
import { getAlerts } from "@/lib/services/finance-service";

export default async function AlertsPage() {
  const alerts = await getAlerts();

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Alerts and notifications</div>
        <h1 className="section-title mt-3 text-4xl font-semibold">Stay proactive</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Price alerts and news triggers are wired as a browser-first experience so the
          product already feels interactive before persistence is added.
        </p>
      </section>
      <AlertsPanel initialAlerts={alerts} />
    </div>
  );
}
