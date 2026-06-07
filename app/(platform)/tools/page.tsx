import { CalculatorHub } from "@/components/tools/calculator-hub";

export default function ToolsPage() {
  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Financial tools</div>
        <h1 className="section-title mt-3 text-4xl font-semibold">Useful calculators, not filler features</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          EMI, lump-sum investment, and SIP calculators turn the platform into a practical
          finance workspace rather than only a market tracker.
        </p>
      </section>
      <CalculatorHub />
    </div>
  );
}
