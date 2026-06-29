import { getSampleAnalysis } from "@/shared/lib/sample-data";
import type { AnalyzeRequest, StockAnalysis } from "@/shared/types/analysis";

const DEFAULT_ENDPOINT = "/analyze";

export async function requestAnalysis({ ticker, text }: AnalyzeRequest): Promise<StockAnalysis> {
  const normalizedTicker = ticker.trim().toUpperCase();
  if (!normalizedTicker) {
    throw new Error("Enter a ticker before running analysis.");
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
  const endpoint = process.env.NEXT_PUBLIC_ANALYSIS_ENDPOINT || DEFAULT_ENDPOINT;

  if (!baseUrl) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return getSampleAnalysis(normalizedTicker);
  }

  const response = await fetch(baseUrl + endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ ticker: normalizedTicker, text })
  });

  if (!response.ok) {
    const fallback = await response.text().catch(() => "");
    throw new Error(fallback || "Analysis request failed. Check the ticker or try again.");
  }

  return response.json() as Promise<StockAnalysis>;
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
