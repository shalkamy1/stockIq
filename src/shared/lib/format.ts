export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

export function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: value >= 1000 ? 0 : 2
  }).format(value);
}

export function formatCompactCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 2
  }).format(value);
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2
  }).format(value);
}

export function formatNumber(value: number, digits = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits
  }).format(value);
}

export function formatPercent(value: number, digits = 1) {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: digits
  }).format(value);
}

export function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

export function countryFlag(country: string) {
  const normalized = country.toLowerCase();
  if (normalized.includes("usa") || normalized.includes("united states")) return "US";
  if (normalized.includes("japan")) return "JP";
  if (normalized.includes("canada")) return "CA";
  if (normalized.includes("uk") || normalized.includes("united kingdom")) return "GB";
  if (normalized.includes("germany")) return "DE";
  return country.slice(0, 2).toUpperCase();
}

export function scoreColor(score: number, inverse = false) {
  const value = clamp(score);
  const green = inverse ? value <= 0.35 : value >= 0.66;
  const red = inverse ? value >= 0.66 : value <= 0.35;
  if (green) return "text-emerald-400";
  if (red) return "text-rose-400";
  return "text-amber-300";
}

export function stateClasses(state: string) {
  const normalized = state.toLowerCase();
  if (["positive", "bullish", "low", "healthy", "safe"].some((word) => normalized.includes(word))) {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  }
  if (["negative", "bearish", "high", "critical", "risk"].some((word) => normalized.includes(word))) {
    return "border-rose-500/30 bg-rose-500/10 text-rose-300";
  }
  return "border-amber-500/30 bg-amber-500/10 text-amber-200";
}
