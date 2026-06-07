import { CurrencyConverter } from "@/components/currency/currency-converter";
import { getCurrencyPairs, getUserProfile } from "@/lib/services/finance-service";

export default async function CurrencyPage() {
  const [pairs, user] = await Promise.all([getCurrencyPairs(), getUserProfile()]);

  return (
    <div className="space-y-6">
      <section className="panel rounded-[32px] p-7">
        <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Currency converter</div>
        <h1 className="section-title mt-3 text-4xl font-semibold">Cross-border rate visibility</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Convert major pairs instantly, save favorites, and visualize recent exchange movement.
        </p>
      </section>
      <CurrencyConverter
        pairs={pairs}
        favorites={user.preferences.favoriteCurrencies}
      />
    </div>
  );
}
