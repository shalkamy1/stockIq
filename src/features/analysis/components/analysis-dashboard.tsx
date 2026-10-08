"use client";

import type * as React from "react";
import { Activity, AlertTriangle, BarChart3, Building2, CheckCircle2, CircleDollarSign, FileText, Gauge, Newspaper, ShieldAlert, TrendingDown, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge, StateBadge } from "@/shared/components/badge";
import { CircularScore } from "@/shared/components/circular-score";
import { MetricCard } from "@/shared/components/metric-card";
import { ProgressBar, RangeBar } from "@/shared/components/progress";
import { cn, countryFlag, formatCompactCurrency, formatCompactNumber, formatCurrency, formatDateTime, formatNumber, formatPercent, scoreColor, stateClasses } from "@/shared/lib/format";
import type { StockAnalysis } from "@/shared/types/analysis";

function Section({ title, eyebrow, icon: Icon, children }: { title: string; eyebrow: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Icon size={13} />
            {eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white md:text-3xl">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function Interpretation({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 text-sm leading-relaxed text-blue-950 shadow-sm dark:border-blue-500/20 dark:bg-blue-500/5 dark:text-blue-100">
      <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        <FileText size={13} />
        AI Interpretation
      </div>
      {children}
    </div>
  );
}

function BooleanFlag({ label, active }: { label: string; active: boolean }) {
  return (
    <div className={cn("flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all", active ? "border-rose-200 bg-rose-50/50 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/8 dark:text-rose-200" : "border-emerald-200 bg-emerald-50/50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/8 dark:text-emerald-200")}>
      <span>{label}</span>
      {active ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
    </div>
  );
}

function MovingAverageRow({ label, value, price }: { label: string; value: number; price: number }) {
  const above = price >= value;
  return (
    <div className="grid grid-cols-[90px_1fr_90px] items-center gap-3 text-sm">
      <span className="font-mono text-slate-500 dark:text-slate-400">{label}</span>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10">
        <div className={cn("h-full rounded-full transition-all duration-500", above ? "bg-emerald-500 dark:bg-emerald-400" : "bg-rose-500 dark:bg-rose-400")} style={{ width: Math.min(100, Math.max(12, (value / Math.max(price, value)) * 100)) + "%" }} />
      </div>
      <span className={cn("text-right font-mono font-semibold", above ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{formatNumber(value)}</span>
    </div>
  );
}

export function AnalysisDashboard({ data }: { data: StockAnalysis }) {
  const company = data.company_overview;
  const market = data.market_value;
  const fundamental = data.fundamental_analysis;
  const technical = data.technical_analysis;
  const sentiment = data.sentiment_analysis;
  const manipulation = data.manipulation_detection;
  const metadata = data.metadata;
  const currency = company.currency || "USD";
  const macdBullish = technical.macd >= technical.macd_signal;
  const rsiTone = technical.rsi_14 < 30 ? "text-emerald-600 dark:text-emerald-400" : technical.rsi_14 > 70 ? "text-rose-600 dark:text-rose-400" : "text-amber-600 dark:text-amber-300";
  const revenueData = [
    { name: "Revenue TTM", value: fundamental.revenue_ttm / 1000000000 },
    { name: "Growth YoY %", value: fundamental.revenue_growth_yoy * 100 }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 py-6 sm:py-10 transition-colors duration-300 dark:bg-black px-3 sm:px-6 md:px-8 lg:px-10">
      {/* Glow Effects (Same as Home Page) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_12%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_20%_25%,rgba(139,92,246,0.08),transparent_35%)] dark:bg-[radial-gradient(circle_at_72%_14%,rgba(52,252,255,0.14),transparent_24%),radial-gradient(circle_at_18%_24%,rgba(168,85,247,0.12),transparent_28%)]" />

      <div className="relative mx-auto max-w-[1400px] space-y-6 sm:space-y-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.035] md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{company.exchange}</Badge>
                <Badge tone="neutral">{countryFlag(company.country)}</Badge>
                <Badge tone="neutral">{company.sector}</Badge>
              </div>
              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">{company.name}</h1>
              <div className="mt-2 font-mono text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400">{company.ticker}</div>
              <p className="mt-4 max-w-3xl text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-350">{company.description}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 dark:border-white/10 dark:bg-black/60">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Building2 size={15} />
                Company Profile
              </div>
              <dl className="mt-4 space-y-3 sm:space-y-4 text-xs sm:text-sm">
                <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-450">Industry</dt><dd className="text-right font-semibold text-slate-950 dark:text-white">{company.industry}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-450">Country</dt><dd className="font-mono font-semibold text-slate-950 dark:text-white">{company.country}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-450">Currency</dt><dd className="font-mono font-semibold text-slate-950 dark:text-white">{currency}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-450">Confidence</dt><dd className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{formatPercent(metadata.confidence_score)}</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <Section title="Market Value" eyebrow="Section B" icon={CircleDollarSign}>
          <div className="grid gap-3 sm:gap-4 grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Current Price" value={formatCurrency(market.current_price, currency)} tone="info" />
            <MetricCard label="Market Cap" value={formatCompactCurrency(market.market_cap, currency)} />
            <MetricCard label="Enterprise Value" value={formatCompactCurrency(market.enterprise_value, currency)} />
            <MetricCard label="Beta" value={formatNumber(market.beta, 2)} helper={market.beta > 1 ? "Above-market volatility" : "Below-market volatility"} tone={market.beta > 1.5 ? "warning" : "neutral"} />
          </div>
          <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-355">
                <span>52-week range</span>
                <span className="font-mono font-bold text-slate-950 dark:text-white">{formatCurrency(market.current_price, currency)}</span>
              </div>
              <RangeBar low={market["52_week_low"]} high={market["52_week_high"]} current={market.current_price} />
            </div>
            <MetricCard label="Average Volume" value={formatCompactNumber(market.average_volume)} helper="Rolling market liquidity" />
          </div>
        </Section>

        <Section title="Fundamental Analysis" eyebrow="Section C" icon={BarChart3}>
          <div className="grid gap-3 sm:gap-4 grid-cols-2 xl:grid-cols-5">
            <MetricCard label="P/E Ratio" value={formatNumber(fundamental.pe_ratio)} />
            <MetricCard label="Forward P/E" value={formatNumber(fundamental.forward_pe)} />
            <MetricCard label="PEG Ratio" value={formatNumber(fundamental.peg_ratio)} tone={fundamental.peg_ratio > 2.5 ? "warning" : "neutral"} />
            <MetricCard label="ROE" value={formatPercent(fundamental.roe)} tone="positive" />
            <MetricCard label="Debt / Equity" value={formatNumber(fundamental.debt_to_equity)} tone={fundamental.debt_to_equity > 2 ? "warning" : "neutral"} />
          </div>
          <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Revenue TTM and YoY growth</div>
              <div className="h-56 sm:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid stroke="rgba(128,128,128,0.15)" vertical={false} />
                    <XAxis dataKey="name" stroke="#64748b" tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "rgba(128,128,128,0.06)" }} contentStyle={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, color: "#fff" }} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Margins</div>
              <div className="mt-5 space-y-4 sm:space-y-5">
                <div><div className="mb-2 flex justify-between text-xs sm:text-sm font-medium"><span>Gross Margin</span><span className="font-mono font-semibold">{formatPercent(fundamental.gross_margin)}</span></div><ProgressBar value={fundamental.gross_margin} tone="positive" /></div>
                <div><div className="mb-2 flex justify-between text-xs sm:text-sm font-medium"><span>Net Margin</span><span className="font-mono font-semibold">{formatPercent(fundamental.net_margin)}</span></div><ProgressBar value={fundamental.net_margin} tone="info" /></div>
                <div><div className="mb-2 flex justify-between text-xs sm:text-sm font-medium"><span>Current Ratio</span><span className="font-mono font-semibold">{formatNumber(fundamental.current_ratio)}</span></div><ProgressBar value={Math.min(fundamental.current_ratio / 3, 1)} tone="warning" /></div>
              </div>
            </div>
          </div>
          <Interpretation>{fundamental.interpretation}</Interpretation>
        </Section>

        <Section title="Technical Analysis" eyebrow="Section D" icon={Activity}>
          <div className="grid gap-5 xl:grid-cols-[320px_1fr_360px]">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex items-center justify-between"><span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">RSI 14</span><span className={cn("font-mono text-xl sm:text-2xl font-bold", rsiTone)}>{formatNumber(technical.rsi_14, 1)}</span></div>
              <ProgressBar value={technical.rsi_14 / 100} tone={technical.rsi_14 > 70 ? "negative" : technical.rsi_14 < 30 ? "positive" : "warning"} className="h-3" />
              <div className="mt-3 flex justify-between font-mono text-[10px] sm:text-xs text-slate-400"><span>Oversold</span><span>Neutral</span><span>Overbought</span></div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex items-center justify-between"><span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Moving averages vs current price</span><span className="font-mono font-bold text-slate-950 dark:text-white">{formatCurrency(market.current_price, currency)}</span></div>
              <div className="space-y-4">
                <MovingAverageRow label="SMA 20" value={technical.sma_20} price={market.current_price} />
                <MovingAverageRow label="SMA 50" value={technical.sma_50} price={market.current_price} />
                <MovingAverageRow label="SMA 200" value={technical.sma_200} price={market.current_price} />
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="flex items-center justify-between"><span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Trend</span><StateBadge value={technical.trend} /></div>
              <div className="mt-5 flex items-center gap-3">
                {macdBullish ? <TrendingUp className="text-emerald-600 dark:text-emerald-400" /> : <TrendingDown className="text-rose-600 dark:text-rose-400" />}
                <div><div className="font-mono text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">{formatNumber(technical.macd_histogram, 2)}</div><div className="text-xs text-slate-450 dark:text-slate-400">MACD histogram</div></div>
              </div>
              <div className={cn("mt-4 inline-flex rounded-xl border px-2.5 py-1 font-mono text-[10px] font-bold uppercase", macdBullish ? stateClasses("bullish") : stateClasses("bearish"))}>{macdBullish ? "Bullish signal" : "Bearish signal"}</div>
            </div>
          </div>
          <Interpretation>{technical.interpretation}</Interpretation>
        </Section>

        <Section title="Sentiment Analysis" eyebrow="Section E" icon={Newspaper}>
          <div className="grid gap-5 lg:grid-cols-[260px_1fr_320px]">
            <div className="grid place-items-center rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]"><CircularScore value={sentiment.sentiment_score} label="Sentiment" /></div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="flex items-center justify-between"><span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Overall sentiment</span><StateBadge value={sentiment.overall_sentiment} /></div>
              <div className="mt-5 flex flex-wrap gap-2">{sentiment.top_topics.map((topic) => <Badge key={topic} tone="neutral">{topic}</Badge>)}</div>
              <p className="mt-5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">{sentiment.interpretation}</p>
            </div>
            <MetricCard label="News Count Analyzed" value={formatNumber(sentiment.news_count_analyzed, 0)} helper="Items included in sentiment model" tone="info" />
          </div>
        </Section>

        <Section title="Manipulation Risk Score" eyebrow="Section F" icon={ShieldAlert}>
          <div className="grid gap-5 xl:grid-cols-[300px_1fr]">
            <div className="grid place-items-center rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]"><CircularScore value={manipulation.risk_score} label="Risk" inverse size="lg" /></div>
            <div className="space-y-4 sm:space-y-5">
              <div className="grid gap-3 grid-cols-2 sm:grid-cols-2 md:grid-cols-4">
                <BooleanFlag label="Volume Anomaly" active={manipulation.volume_anomaly} />
                <BooleanFlag label="Price Spike" active={manipulation.price_spike_detected} />
                <BooleanFlag label="Options Activity" active={manipulation.unusual_options_activity} />
                <BooleanFlag label="Insider Pattern" active={manipulation.insider_pattern_score > 0.5} />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">Risk level</span><StateBadge value={manipulation.risk_level} /></div>
                <div className="mt-4"><ProgressBar value={manipulation.risk_score} tone={manipulation.risk_score > 0.66 ? "negative" : manipulation.risk_score > 0.35 ? "warning" : "positive"} className="h-3" /></div>
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">{manipulation.explanation}</p>
                {manipulation.flags.length ? <div className="mt-4 flex flex-wrap gap-2">{manipulation.flags.map((flag) => <Badge key={flag} className="border-amber-500/20 bg-amber-500/8 text-amber-600 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">{flag}</Badge>)}</div> : null}
              </div>
            </div>
          </div>
        </Section>

        <Section title="Metadata" eyebrow="Section G" icon={Gauge}>
          <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2">
                <div><div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">Data sources</div><div className="flex flex-wrap gap-2">{metadata.data_sources.map((source) => <Badge key={source}>{source}</Badge>)}</div></div>
                <div><div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">Extracted keywords</div><div className="flex flex-wrap gap-2">{metadata.keywords_extracted.map((keyword) => <Badge key={keyword} tone="neutral">{keyword}</Badge>)}</div></div>
                <div><div className="text-xs font-bold uppercase tracking-wider text-slate-500">Analysis timestamp</div><div className="mt-1.5 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">{formatDateTime(metadata.analysis_timestamp)}</div></div>
                <div><div className="text-xs font-bold uppercase tracking-wider text-slate-500">Timeframe</div><div className="mt-1.5 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">{metadata.timeframe}</div></div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex justify-between text-xs sm:text-sm font-semibold"><span className="text-slate-600 dark:text-slate-300">Confidence score</span><span className={cn("font-mono", scoreColor(metadata.confidence_score))}>{formatPercent(metadata.confidence_score)}</span></div>
              <ProgressBar value={metadata.confidence_score} tone="positive" className="h-3" />
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}
