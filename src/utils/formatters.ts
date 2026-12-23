// Format a value that is already denominated in the requested currency.
export function formatCurrency(value: number, currency: string) {
  if (!Number.isFinite(value)) {
    return "Unavailable";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number) {
  if (!Number.isFinite(value)) {
    return "Unavailable";
  }
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

export function formatMarketCap(num: number, currency: string) {
  if (!Number.isFinite(num) || num <= 0) {
    return "Unavailable";
  }
  if (currency === "USD") {
    return `$${(num / 1000000).toFixed(2)}M`;
  }
  return `₹${(num / 10000000).toFixed(2)}Cr`;
}

export function formatPercentChange(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "Unavailable";
  }
  return `${Math.abs(value).toFixed(2)}%`;
}
