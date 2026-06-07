export const formatCurrency = (
  value: number,
  currency = "USD",
  locale = "en-US"
) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "INR" ? 2 : 2
  }).format(value);

export const formatCompactNumber = (value: number) =>
  new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);

export const formatPercent = (value: number) =>
  `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;

export const impactTone = (value: "Positive" | "Negative" | "Neutral") => {
  if (value === "Positive") return "text-emerald-600 bg-emerald-500/10";
  if (value === "Negative") return "text-rose-600 bg-rose-500/10";
  return "text-slate-600 bg-slate-500/10";
};
