"use client";

import { useState } from "react";
import { AlertRule } from "@/types/finance";

type AlertsPanelProps = {
  initialAlerts: AlertRule[];
};

export function AlertsPanel({ initialAlerts }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [symbol, setSymbol] = useState("AAPL");
  const [price, setPrice] = useState(250);
  const [type, setType] = useState<"price" | "news">("price");

  const addAlert = () => {
    setAlerts((current) => [
      {
        id: `local-${current.length + 1}`,
        symbol,
        targetPrice: type === "price" ? price : undefined,
        type,
        status: "active"
      },
      ...current
    ]);
  };

  const triggerDemoNotification = async () => {
    if (!("Notification" in window)) return;

    const permission =
      Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();

    if (permission === "granted") {
      new Notification("Smart Finance Hub alert", {
        body: `${symbol} ${type === "price" ? `reached ${price}` : "has a new market headline"}`
      });
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="panel rounded-[28px] p-6">
        <h2 className="section-title text-2xl font-semibold">Create alert</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Use this as the UI foundation for price and news alerts, then persist the rules
          with Prisma when you connect auth.
        </p>
        <div className="mt-6 grid gap-3">
          <input
            value={symbol}
            onChange={(event) => setSymbol(event.target.value.toUpperCase())}
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Ticker symbol"
          />
          <select
            value={type}
            onChange={(event) => setType(event.target.value as "price" | "news")}
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
          >
            <option value="price">Price alert</option>
            <option value="news">News alert</option>
          </select>
          {type === "price" ? (
            <input
              type="number"
              value={price}
              onChange={(event) => setPrice(Number(event.target.value) || 0)}
              className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
              placeholder="Target price"
            />
          ) : null}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={addAlert}
              className="rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white"
            >
              Save alert
            </button>
            <button
              type="button"
              onClick={triggerDemoNotification}
              className="rounded-2xl border border-slate-300/40 px-5 py-3 text-sm font-semibold dark:border-slate-700"
            >
              Browser notification test
            </button>
          </div>
        </div>
      </section>

      <section className="panel rounded-[28px] p-6">
        <h2 className="section-title text-2xl font-semibold">Active rules</h2>
        <div className="mt-5 space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-2xl border border-slate-200/10 bg-slate-50/60 px-4 py-4 dark:bg-slate-900/60"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{alert.symbol}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {alert.type === "price"
                      ? `Notify at ${alert.targetPrice}`
                      : "Notify on related headlines"}
                  </div>
                </div>
                <span
                  className={`pill text-xs ${
                    alert.status === "active"
                      ? "text-emerald-600"
                      : "text-orange-500"
                  }`}
                >
                  {alert.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
