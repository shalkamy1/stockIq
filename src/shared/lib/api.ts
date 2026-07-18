import { getSampleAnalysis } from "@/shared/lib/sample-data";
import type { AnalyzeRequest, StockAnalysis } from "@/shared/types/analysis";

const DEFAULT_ENDPOINT = "/api/analyze/full";

export async function requestAnalysis({ ticker, text }: AnalyzeRequest): Promise<StockAnalysis> {
  const normalizedTicker = ticker.trim().toUpperCase();
  if (!normalizedTicker) {
    throw new Error("Enter a ticker before running analysis.");
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
  const endpointPath = process.env.NEXT_PUBLIC_ANALYSIS_ENDPOINT || DEFAULT_ENDPOINT;

  // Fall back to sample data when no backend URL is configured (dev / demo mode)
  if (!baseUrl) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return getSampleAnalysis(normalizedTicker);
  }

  // Build URL — also pass ticker as query param so the backend can read it either way
  const url = `${baseUrl}${endpointPath}?ticker=${encodeURIComponent(normalizedTicker)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ticker: normalizedTicker, text }),
  });

  if (!response.ok) {
    const fallback = await response.text().catch(() => "");
    let detail = fallback;
    try {
      const json = JSON.parse(fallback);
      detail = json.detail || fallback;
    } catch {
      // ignore
    }
    throw new Error(detail || "Analysis request failed. Check the ticker or try again.");
  }

  const data = await response.json();

  // The backend returns market_value with "52_week_high" / "52_week_low" keys.
  // Pydantic serialises Field(alias=...) using the alias by default, so we get
  // the correct keys on the wire — but verify and normalise just in case.
  if (data.market_value) {
    if (data.market_value.week_52_high !== undefined && data.market_value["52_week_high"] === undefined) {
      data.market_value["52_week_high"] = data.market_value.week_52_high;
      data.market_value["52_week_low"]  = data.market_value.week_52_low;
    }
  }

  return data as StockAnalysis;
}

const cacheKey = (ticker: string) => "stock-analysis:" + ticker.trim().toUpperCase();

export function saveAnalysis(data: StockAnalysis) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(cacheKey(data.company_overview.ticker), JSON.stringify(data));
}

export function readAnalysis(ticker: string): StockAnalysis | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(cacheKey(ticker));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StockAnalysis;
  } catch {
    window.sessionStorage.removeItem(cacheKey(ticker));
    return null;
  }
}

export function saveRecentTicker(ticker: string) {
  if (typeof window === "undefined") return;
  const normalized = ticker.trim().toUpperCase();
  if (!normalized) return;
  const existing = readRecentTickers().filter((item) => item !== normalized);
  window.localStorage.setItem("recent-tickers", JSON.stringify([normalized, ...existing].slice(0, 8)));
}

export function readRecentTickers() {
  if (typeof window === "undefined") return [] as string[];
  const raw = window.localStorage.getItem("recent-tickers");
  if (!raw) return [] as string[];
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [] as string[];
  }
}
