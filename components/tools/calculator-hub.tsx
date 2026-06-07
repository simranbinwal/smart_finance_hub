"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/utils/format";

const calculateEmi = (principal: number, annualRate: number, tenureMonths: number) => {
  const monthlyRate = annualRate / 12 / 100;
  if (!monthlyRate) return principal / Math.max(tenureMonths, 1);
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  return (principal * monthlyRate * factor) / (factor - 1);
};

const calculateFutureValue = (investment: number, annualRate: number, years: number) =>
  investment * Math.pow(1 + annualRate / 100, years);

const calculateSip = (monthlyAmount: number, annualRate: number, years: number) => {
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;
  return (
    monthlyAmount *
    (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))
  );
};

export function CalculatorHub() {
  const [loan, setLoan] = useState({ principal: 2500000, rate: 8.6, months: 120 });
  const [investment, setInvestment] = useState({ amount: 150000, rate: 12, years: 5 });
  const [sip, setSip] = useState({ amount: 12000, rate: 11, years: 12 });

  const emi = useMemo(
    () => calculateEmi(loan.principal, loan.rate, loan.months),
    [loan]
  );
  const futureValue = useMemo(
    () => calculateFutureValue(investment.amount, investment.rate, investment.years),
    [investment]
  );
  const sipValue = useMemo(
    () => calculateSip(sip.amount, sip.rate, sip.years),
    [sip]
  );

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <section className="panel rounded-[28px] p-6">
        <div className="text-sm text-slate-500 dark:text-slate-400">EMI Calculator</div>
        <div className="section-title mt-2 text-3xl font-semibold">{formatCurrency(emi, "INR")}</div>
        <div className="mt-6 grid gap-3">
          <input
            type="number"
            value={loan.principal}
            onChange={(event) =>
              setLoan((current) => ({ ...current, principal: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Principal"
          />
          <input
            type="number"
            value={loan.rate}
            onChange={(event) =>
              setLoan((current) => ({ ...current, rate: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Annual rate"
          />
          <input
            type="number"
            value={loan.months}
            onChange={(event) =>
              setLoan((current) => ({ ...current, months: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Tenure in months"
          />
        </div>
      </section>

      <section className="panel rounded-[28px] p-6">
        <div className="text-sm text-slate-500 dark:text-slate-400">Investment Calculator</div>
        <div className="section-title mt-2 text-3xl font-semibold">
          {formatCurrency(futureValue, "INR")}
        </div>
        <div className="mt-6 grid gap-3">
          <input
            type="number"
            value={investment.amount}
            onChange={(event) =>
              setInvestment((current) => ({ ...current, amount: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Initial investment"
          />
          <input
            type="number"
            value={investment.rate}
            onChange={(event) =>
              setInvestment((current) => ({ ...current, rate: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Annual return"
          />
          <input
            type="number"
            value={investment.years}
            onChange={(event) =>
              setInvestment((current) => ({ ...current, years: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Years"
          />
        </div>
      </section>

      <section className="panel rounded-[28px] p-6">
        <div className="text-sm text-slate-500 dark:text-slate-400">SIP Calculator</div>
        <div className="section-title mt-2 text-3xl font-semibold">{formatCurrency(sipValue, "INR")}</div>
        <div className="mt-6 grid gap-3">
          <input
            type="number"
            value={sip.amount}
            onChange={(event) =>
              setSip((current) => ({ ...current, amount: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Monthly SIP amount"
          />
          <input
            type="number"
            value={sip.rate}
            onChange={(event) =>
              setSip((current) => ({ ...current, rate: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Expected annual return"
          />
          <input
            type="number"
            value={sip.years}
            onChange={(event) =>
              setSip((current) => ({ ...current, years: Number(event.target.value) || 0 }))
            }
            className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            placeholder="Investment years"
          />
        </div>
      </section>
    </div>
  );
}
