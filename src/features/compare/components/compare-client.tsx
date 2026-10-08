"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2, Plus, X, GitCompare, Sparkles } from "lucide-react";
import { Badge, StateBadge } from "@/shared/components/badge";
import { requestAnalysis, saveAnalysis, saveRecentTicker } from "@/shared/lib/api";
import { cn, formatCompactCurrency, formatCurrency, formatNumber, formatPercent } from "@/shared/lib/format";
import type { StockAnalysis } from "@/shared/types/analysis";

type Metric = {
  label: string;
  value: (item: StockAnalysis) => number | string;
  format?: (value: number | string, item: StockAnalysis) => string;
  higherIsBetter?: boolean;
};

const metrics: Metric[] = [
  { label: "Current Price", value: (item) => item.market_value.current_price, format: (value, item) => formatCurrency(Number(value), item.company_overview.currency) },
  { label: "Market Cap", value: (item) => item.market_value.market_cap, format: (value, item) => formatCompactCurrency(Number(value), item.company_overview.currency), higherIsBetter: true },
  { label: "P/E Ratio", value: (item) => item.fundamental_analysis.pe_ratio, format: (value) => formatNumber(Number(value)), higherIsBetter: false },
  { label: "Revenue Growth", value: (item) => item.fundamental_analysis.revenue_growth_yoy, format: (value) => formatPercent(Number(value)), higherIsBetter: true },
  { label: "Gross Margin", value: (item) => item.fundamental_analysis.gross_margin, format: (value) => formatPercent(Number(value)), higherIsBetter: true },
  { label: "RSI (14)", value: (item) => item.technical_analysis.rsi_14, format: (value) => formatNumber(Number(value), 1) },
  { label: "Sentiment", value: (item) => item.sentiment_analysis.sentiment_score, format: (value) => formatNumber(Number(value), 2), higherIsBetter: true },
  { label: "Risk Score", value: (item) => item.manipulation_detection.risk_score, format: (value) => formatNumber(Number(value), 2), higherIsBetter: false },
  { label: "Confidence", value: (item) => item.metadata.confidence_score, format: (value) => formatPercent(Number(value)), higherIsBetter: true }
];

function highlight(metric: Metric, value: number | string, all: StockAnalysis[]) {
  if (metric.higherIsBetter === undefined || typeof value !== "number") return "";
  const values = all.map((item) => metric.value(item)).filter((item): item is number => typeof item === "number");
  if (values.length <= 1) return "";
  const target = metric.higherIsBetter ? Math.max(...values) : Math.min(...values);
  return value === target ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400 font-semibold" : "";
}

export function CompareClient() {
  const [inputs, setInputs] = useState(["AAPL", "TSLA", "NVDA"]);
  const [items, setItems] = useState<StockAnalysis[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateInput(index: number, value: string) {
    setInputs((current) => current.map((item, itemIndex) => itemIndex === index ? value.toUpperCase() : item));
  }

  function addTicker() {
    setInputs((current) => current.length >= 3 ? current : [...current, ""]);
  }

  function removeTicker(index: number) {
    setInputs((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  async function compare(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const tickers = Array.from(new Set(inputs.map((item) => item.trim().toUpperCase()).filter(Boolean))).slice(0, 3);
    if (!tickers.length) {
      setError("Enter at least one ticker to compare.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const results = await Promise.all(tickers.map((ticker) => requestAnalysis({ ticker })));
      results.forEach((result) => {
        saveAnalysis(result);
        saveRecentTicker(result.company_overview.ticker);
      });
      setItems(results);
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Unable to compare these tickers.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-slate-50 py-10 transition-colors duration-300 dark:bg-black">
      {/* Glow Effects (Same as Home Page) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_12%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_20%_25%,rgba(139,92,246,0.08),transparent_35%)] dark:bg-[radial-gradient(circle_at_72%_14%,rgba(52,252,255,0.14),transparent_24%),radial-gradient(circle_at_18%_24%,rgba(168,85,247,0.12),transparent_28%)]" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 space-y-6 sm:space-y-8">
        <header className="space-y-2 sm:space-y-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <GitCompare size={14} />
            Side-by-Side Intelligence
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
            Compare Equities
          </h1>
          <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Load up to three tickers to view and compare valuations, growth metrics, market sentiment, technical momentum, and risk scores side-by-side.
          </p>
        </header>

        {/* Input Form */}
        <form onSubmit={compare} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-white/[0.06] dark:bg-zinc-950/40">
          <div className="grid gap-3 sm:grid-cols-3">
            {inputs.map((value, index) => (
              <div key={index} className="flex gap-2">
                <input
                  value={value}
                  onChange={(event) => updateInput(index, event.target.value)}
                  placeholder="e.g. AAPL"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 font-mono text-sm font-semibold uppercase text-slate-900 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-white/[0.08] dark:bg-black/60 dark:text-white dark:focus:border-cyan-300 dark:focus:bg-black"
                />
                {inputs.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeTicker(index)}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-400 transition-colors hover:border-rose-200 hover:text-rose-500 dark:border-white/[0.08] dark:hover:border-rose-500/30"
                    aria-label="Remove ticker"
                  >
                    <X size={16} />
                  </button>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 flex-1 sm:flex-initial justify-center items-center gap-2 rounded-xl bg-blue-600 px-6 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-blue-700 disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-cyan-100"
            >
              {loading ? <Loader2 className="animate-spin" size={14} /> : null}
              Compare
            </button>
            <button
              type="button"
              onClick={addTicker}
              disabled={inputs.length >= 3}
              className="inline-flex h-11 flex-1 sm:flex-initial justify-center items-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-semibold uppercase tracking-wider text-slate-600 transition-all hover:bg-slate-50 disabled:opacity-40 dark:border-white/[0.08] dark:text-slate-200 dark:hover:bg-white/[0.04]"
            >
              <Plus size={15} />
              Add Ticker
            </button>
          </div>
          {error ? (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/50 p-3 text-xs font-medium text-rose-600 dark:border-rose-400/20 dark:bg-rose-400/8 dark:text-rose-200">
              {error}
            </div>
          ) : null}
        </form>

        {/* Results Matrix */}
        {items.length ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/[0.06] dark:bg-zinc-950/20">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/[0.08]">
                    <th className="p-4 sm:p-5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 min-w-[140px] sm:w-[240px]">
                      Metric Details
                    </th>
                    {items.map((item) => (
                      <th
                        key={item.company_overview.ticker}
                        className="border-l border-slate-200 p-4 sm:p-5 dark:border-white/[0.08] min-w-[160px]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-mono text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                              {item.company_overview.ticker}
                            </div>
                            <div className="mt-1 text-xs text-slate-500 max-w-[140px] truncate">
                              {item.company_overview.name}
                            </div>
                          </div>
                          <Link
                            href={"/analysis/" + item.company_overview.ticker}
                            className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-all hover:bg-slate-50 hover:text-blue-600 dark:border-white/[0.08] dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-cyan-300"
                            aria-label="Open full analysis"
                          >
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1">
                          <StateBadge value={item.technical_analysis.trend} />
                          <StateBadge value={item.manipulation_detection.risk_level} />
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/[0.08]">
                  {metrics.map((metric) => (
                    <tr
                      key={metric.label}
                      className="group transition-colors hover:bg-slate-50/50 dark:hover:bg-white/[0.01]"
                    >
                      <td className="p-3.5 sm:p-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
                        {metric.label}
                      </td>
                      {items.map((item) => {
                        const raw = metric.value(item);
                        const highlightedClass = highlight(metric, raw, items);
                        return (
                          <td
                            key={item.company_overview.ticker + metric.label}
                            className={cn(
                              "border-l border-slate-200 p-3.5 sm:p-4 font-mono text-xs text-slate-900 dark:border-white/[0.08] dark:text-white",
                              highlightedClass
                            )}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span>{metric.format ? metric.format(raw, item) : String(raw)}</span>
                              {highlightedClass && (
                                <Sparkles size={11} className="text-emerald-500 dark:text-emerald-400 opacity-60 shrink-0" />
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-sm dark:border-white/[0.06] dark:bg-zinc-950/40">
            <Badge tone="neutral">Ready</Badge>
            <p className="mt-4 text-xs sm:text-sm font-medium text-slate-500">
              Run a comparison above to populate the metric analysis table.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
