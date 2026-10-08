"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Loader2,
  Pause,
  Play,
  Radio,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wifi,
  WifiOff,
  Zap,
} from "lucide-react";
import { cn } from "@/shared/lib/format";
import { getSampleAnalysis } from "@/shared/lib/sample-data";
import type { StockAnalysis } from "@/shared/types/analysis";

// ── Types ──────────────────────────────────────────────────────────────────

type Recommendation = "BUY" | "SELL" | "HOLD";

interface LiveCard {
  ticker: string;
  price: number;
  recommendation: Recommendation;
  confidence: number;
  technical_details: string;
  sentiment_score: number;
  risk_level: string;
  reasoning: string;
  fair_value?: {
    consensus: number | null;
    upside_pct: number;
    estimates: Record<string, number>;
  };
  timestamp: string;
}

type ConnectionStatus = "connecting" | "connected" | "simulated" | "disconnected" | "error";

// ── Helpers ────────────────────────────────────────────────────────────────

function sentimentLabel(score: number) {
  if (score > 0.2) return "Positive";
  if (score < -0.2) return "Negative";
  return "Neutral";
}

function timeAgo(iso: string) {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 5) return "just now";
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

function generateCardFromAnalysis(analysis: StockAnalysis): LiveCard {
  const price = analysis.market_value.current_price;
  const rsi = analysis.technical_analysis.rsi_14;
  const trend = analysis.technical_analysis.trend;
  const rec: Recommendation = rsi > 68 ? "SELL" : rsi < 42 ? "BUY" : (trend === "bullish" ? "BUY" : "HOLD");
  const confidence = Math.round(analysis.metadata.confidence_score * 100);
  const fairValueConsensus = rec === "BUY" ? price * 1.18 : rec === "SELL" ? price * 0.86 : price * 1.03;

  return {
    ticker: analysis.company_overview.ticker,
    price,
    recommendation: rec,
    confidence,
    technical_details: `RSI ${rsi.toFixed(1)} • ${trend.toUpperCase()} • SMA20 $${analysis.technical_analysis.sma_20}`,
    sentiment_score: analysis.sentiment_analysis.sentiment_score,
    risk_level: analysis.manipulation_detection.risk_level.toUpperCase(),
    reasoning: analysis.fundamental_analysis.interpretation || analysis.technical_analysis.interpretation,
    fair_value: {
      consensus: Number(fairValueConsensus.toFixed(2)),
      upside_pct: Number((((fairValueConsensus - price) / price) * 100).toFixed(1)),
      estimates: {
        DCF: Number((fairValueConsensus * 1.02).toFixed(2)),
        Multiples: Number((fairValueConsensus * 0.98).toFixed(2))
      }
    },
    timestamp: new Date().toISOString()
  };
}

// Initial seed tickers for static live dashboard
const DEFAULT_SEED_TICKERS = ["NVDA", "AAPL", "TSLA", "MSFT", "AMZN", "2222.SR", "ETEL.CA"];

// ── Sub-components ─────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: ConnectionStatus }) {
  const map: Record<ConnectionStatus, { label: string; color: string; icon: typeof Wifi }> = {
    connecting:   { label: "Connecting…",        color: "text-amber-400",   icon: Loader2  },
    connected:    { label: "Backend Live",       color: "text-emerald-400", icon: Radio    },
    simulated:    { label: "Simulated Live Feed",color: "text-cyan-400 font-mono", icon: Radio },
    disconnected: { label: "Offline",            color: "text-slate-400",   icon: WifiOff  },
    error:        { label: "Offline Mode",       color: "text-cyan-400",    icon: Sparkles },
  };
  const { label, color, icon: Icon } = map[status];
  return (
    <div className={cn("flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold", color)}>
      <Icon size={12} className={status === "connecting" ? "animate-spin" : status === "connected" || status === "simulated" ? "animate-pulse" : ""} />
      {label}
    </div>
  );
}

function RecommendationBadge({ rec }: { rec: Recommendation }) {
  const styles: Record<Recommendation, string> = {
    BUY:  "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
    SELL: "bg-rose-400/15 text-rose-300 border-rose-400/30",
    HOLD: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider", styles[rec])}>
      {rec}
    </span>
  );
}

function ConfidenceMeter({ value }: { value: number }) {
  const pct = Math.min(100, Math.max(0, value));
  const color = pct >= 70 ? "bg-emerald-400" : pct >= 40 ? "bg-amber-400" : "bg-rose-400";
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-slate-400">
        <span>AI Confidence</span>
        <span className="font-mono font-semibold text-white">{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div className={cn("h-full rounded-full transition-all duration-500", color)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function CardMetric({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/[0.06] last:border-0">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={cn("text-xs font-semibold", accent ? "text-cyan-300 font-mono" : "text-white")}>{value}</span>
    </div>
  );
}

function RecommendationCard({ card }: { card: LiveCard }) {
  const rec = card.recommendation as Recommendation;
  const borderTop = rec === "BUY" ? "border-t-emerald-400" : rec === "SELL" ? "border-t-rose-400" : "border-t-amber-400";
  const glow      = rec === "BUY" ? "shadow-emerald-400/10" : rec === "SELL" ? "shadow-rose-400/10" : "shadow-amber-400/10";
  const sentScore = typeof card.sentiment_score === "number" ? card.sentiment_score : 0;

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-md",
        "border-t-2 transition-all duration-300 hover:-translate-y-1",
        borderTop, `shadow-lg ${glow}`,
        "animate-in fade-in slide-in-from-bottom-3 duration-500"
      )}
    >
      {/* Glow accent */}
      <div className="pointer-events-none absolute -top-12 left-1/2 h-24 w-32 -translate-x-1/2 rounded-full blur-2xl opacity-20"
        style={{ background: rec === "BUY" ? "#34d399" : rec === "SELL" ? "#f87171" : "#fbbf24" }} />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-mono text-2xl font-bold text-white">{card.ticker}</div>
          <div className="mt-0.5 font-mono text-lg font-semibold text-slate-300">
            ${card.price.toFixed(2)}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <RecommendationBadge rec={rec} />
          <Link
            href={`/analysis/${encodeURIComponent(card.ticker)}`}
            className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-cyan-400/50 hover:text-cyan-300"
            title="Open full analysis"
          >
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* Confidence */}
      <ConfidenceMeter value={card.confidence} />

      {/* Metrics */}
      <div>
        <CardMetric label="Technicals"  value={card.technical_details || "N/A"} />
        <CardMetric
          label="Sentiment"
          value={`${sentimentLabel(sentScore)} (${sentScore >= 0 ? "+" : ""}${sentScore.toFixed(2)})`}
        />
        <CardMetric label="Risk Level"  value={card.risk_level || "N/A"} />
        {card.fair_value?.consensus != null && (
          <CardMetric
            label="Fair Value"
            value={`$${card.fair_value.consensus.toFixed(2)} (${card.fair_value.upside_pct >= 0 ? "+" : ""}${card.fair_value.upside_pct.toFixed(1)}%)`}
            accent
          />
        )}
      </div>

      {/* Reasoning */}
      {card.reasoning && (
        <p className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-xs leading-relaxed text-slate-300 italic line-clamp-3">
          {card.reasoning}
        </p>
      )}

      {/* Timestamp */}
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
        <span className="flex items-center gap-1"><Sparkles size={10} className="text-cyan-400" /> StockIQ Agent</span>
        <span>{timeAgo(card.timestamp)}</span>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] py-20 text-center">
      <BrainCircuit size={40} className="text-slate-600" />
      <p className="mt-5 text-sm font-medium text-slate-500">No live recommendations yet.</p>
      <p className="mt-2 text-xs text-slate-600">
        Trigger an on-demand analysis below or enable live simulated streaming.
      </p>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────

export function LiveDashboard() {
  const [cards, setCards] = useState<Map<string, LiveCard>>(() => {
    // Populate initial sample cards
    const initialMap = new Map<string, LiveCard>();
    DEFAULT_SEED_TICKERS.forEach((t) => {
      const data = getSampleAnalysis(t);
      initialMap.set(t, generateCardFromAnalysis(data));
    });
    return initialMap;
  });

  const [status, setStatus] = useState<ConnectionStatus>("simulated");
  const [isSimulating, setIsSimulating] = useState(true);
  const [ticker, setTicker] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<{ id: number; message: string; kind: "info" | "success" | "error" }[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const toastId = useRef(0);

  // Toast helper
  const toast = useCallback((message: string, kind: "info" | "success" | "error" = "info") => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, message, kind }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500);
  }, []);

  // WebSocket attempt with automatic silent static fallback
  const connect = useCallback(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!apiBase) {
      setStatus("simulated");
      return;
    }

    try {
      const wsUrl = apiBase.replace(/^http/, "ws").replace(/\/$/, "") + "/api/ws";
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("connected");
        toast("Connected to live backend feed.", "success");
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data as string);
          if (data.type === "recommendation") {
            setCards((prev) => new Map(prev).set(data.ticker, data as LiveCard));
            toast(`Live alert for ${data.ticker}: ${data.recommendation}`, "success");
          }
        } catch {
          // ignore
        }
      };

      ws.onerror = () => {
        setStatus("simulated");
      };

      ws.onclose = () => {
        setStatus("simulated");
      };
    } catch {
      setStatus("simulated");
    }
  }, [toast]);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
    };
  }, [connect]);

  // Periodic Simulated Real-time Signals Stream (when offline / static mode)
  useEffect(() => {
    if (!isSimulating || status === "connected") return;

    const streamPool = ["NVDA", "AAPL", "TSLA", "MSFT", "AMZN", "GOOGL", "META", "2222.SR", "ETEL.CA"];
    
    const interval = setInterval(() => {
      const randomSymbol = streamPool[Math.floor(Math.random() * streamPool.length)];
      const analysis = getSampleAnalysis(randomSymbol);
      
      // Slightly randomize price for live pulse feeling
      const priceDelta = (Math.random() - 0.48) * 1.5;
      analysis.market_value.current_price = Number((analysis.market_value.current_price + priceDelta).toFixed(2));
      
      const newCard = generateCardFromAnalysis(analysis);

      setCards((prev) => new Map(prev).set(newCard.ticker, newCard));
      toast(`Simulated Signal for ${newCard.ticker}: ${newCard.recommendation} @ $${newCard.price.toFixed(2)}`, "info");
    }, 6000);

    return () => clearInterval(interval);
  }, [isSimulating, status, toast]);

  // On-demand analysis trigger (100% works static offline)
  async function runAnalysis() {
    const sym = ticker.trim().toUpperCase();
    if (!sym) return;
    setAnalyzing(true);
    setAnalyzeError(null);
    toast(`Running AI market intelligence for ${sym}…`);

    try {
      // Simulate real-time model analysis delay
      await new Promise((resolve) => setTimeout(resolve, 650));
      
      const analysis = getSampleAnalysis(sym);
      const newCard = generateCardFromAnalysis(analysis);

      setCards((prev) => new Map(prev).set(newCard.ticker, newCard));
      toast(`Signal generated for ${newCard.ticker}: ${newCard.recommendation}`, "success");
      setTicker("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Analysis failed";
      setAnalyzeError(msg);
      toast(`Failed: ${msg}`, "error");
    } finally {
      setAnalyzing(false);
    }
  }

  const sortedCards = Array.from(cards.values()).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Background glows */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_72%_14%,rgba(52,252,255,0.08),transparent_24%),radial-gradient(circle_at_18%_24%,rgba(168,85,247,0.07),transparent_28%)]" />

      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6 pb-20">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] py-4 sm:py-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <ArrowLeft size={16} />
            </Link>
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                <Activity size={10} />
                Real-time Intelligence
              </div>
              <h1 className="mt-0.5 text-xl sm:text-2xl font-bold text-white">Live AI Signal Dashboard</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <StatusBadge status={status} />
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              {isSimulating ? <Pause size={12} className="text-amber-400" /> : <Play size={12} className="text-emerald-400" />}
              {isSimulating ? "Pause Feed" : "Resume Feed"}
            </button>
          </div>
        </header>

        {/* Stats strip */}
        <div className="my-5 sm:my-6 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          {[
            { label: "Total Signals",  value: String(sortedCards.length),    icon: Sparkles  },
            { label: "BUY signals",    value: String(sortedCards.filter(c => c.recommendation === "BUY").length),  icon: TrendingUp   },
            { label: "SELL signals",   value: String(sortedCards.filter(c => c.recommendation === "SELL").length), icon: TrendingDown },
            { label: "HOLD signals",   value: String(sortedCards.filter(c => c.recommendation === "HOLD").length), icon: ShieldAlert  },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-3.5 sm:px-4 py-3 backdrop-blur-md">
              <Icon size={16} className="shrink-0 text-slate-500" />
              <div>
                <div className="font-mono text-lg sm:text-xl font-bold text-white">{value}</div>
                <div className="text-[10px] sm:text-[11px] text-slate-500">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Analysis trigger */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Zap size={16} className="shrink-0 text-cyan-400" />
            <span>On-demand signal generator:</span>
          </div>
          <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && void runAnalysis()}
              placeholder="e.g. NVDA, MSFT, أرامكو, المصرية للاتصالات..."
              className="h-10 min-w-0 w-full flex-1 rounded-xl border border-white/10 bg-black/50 px-3.5 text-sm text-white outline-none focus:border-cyan-400/50 placeholder:text-slate-600"
            />
            <button
              onClick={() => void runAnalysis()}
              disabled={analyzing || !ticker.trim()}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 text-xs font-bold text-black shadow-lg shadow-cyan-500/20 transition hover:opacity-90 disabled:opacity-50"
            >
              {analyzing ? <Loader2 size={14} className="animate-spin text-black" /> : <Zap size={14} className="text-black" />}
              Analyze Stock
            </button>
          </div>
          {analyzeError && (
            <p className="w-full text-xs text-rose-400 mt-1">{analyzeError}</p>
          )}
        </div>

        {/* Cards grid */}
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {sortedCards.length === 0 ? <EmptyState /> : sortedCards.map((card) => (
            <RecommendationCard key={card.ticker} card={card} />
          ))}
        </div>
      </div>

      {/* Toast notifications */}
      <div className="fixed bottom-5 left-5 flex flex-col gap-2 z-50 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-2xl backdrop-blur-xl transition-all animate-in fade-in slide-in-from-bottom-2 duration-300",
              t.kind === "success" ? "border-emerald-400/30 bg-emerald-950/80 text-emerald-200" :
              t.kind === "error"   ? "border-rose-400/30 bg-rose-950/80 text-rose-200" :
                                     "border-cyan-400/30 bg-slate-900/90 text-cyan-200"
            )}
          >
            {t.kind === "success" ? <CheckCircle2 size={14} className="text-emerald-400" /> : t.kind === "error" ? <AlertCircle size={14} className="text-rose-400" /> : <Activity size={14} className="text-cyan-400" />}
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
