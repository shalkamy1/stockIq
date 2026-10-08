"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BrainCircuit, CandlestickChart, DatabaseZap, FileSearch, GitCompareArrows, Loader2, LogIn, LogOut, Menu, Network, Radar, ShieldAlert, Sparkles, TrendingUp, X } from "lucide-react";
import { NeuralGlobe } from "@/features/landing/components/neural-globe";
import { requestAnalysis, saveAnalysis, saveRecentTicker } from "@/shared/lib/api";
import { useAuth } from "@/shared/context/AuthContext";
import { cn } from "@/shared/lib/format";

const logos = ["Bloomberg", "Yahoo Finance", "News API", "SEC EDGAR", "Nasdaq", "NYSE", "Tadawul", "EGX"];

const lifecycle = [
  { label: "Ingest", icon: DatabaseZap },
  { label: "Normalize", icon: Network },
  { label: "Analyze", icon: CandlestickChart },
  { label: "Detect", icon: Radar },
  { label: "Explain", icon: BrainCircuit },
  { label: "Compare", icon: GitCompareArrows }
];

const features = [
  {
    eyebrow: "Market value engine",
    title: "Gather institutional-grade context",
    body: "Unify current price, enterprise value, volume, beta, and 52-week range into a single view built for fast analyst review.",
    icon: CandlestickChart,
    caption: "Market Snapshot",
    align: "left"
  },
  {
    eyebrow: "Technical intelligence",
    title: "Scale advanced signal annotations",
    body: "Translate RSI, MACD, trend, and moving average relationships into compact visual signals without burying the decision-maker in raw tables.",
    icon: TrendingUp,
    caption: "Signal Detection",
    align: "right"
  },
  {
    eyebrow: "Risk surveillance",
    title: "Expose manipulation patterns early",
    body: "Bring volume anomalies, price spikes, unusual options activity, and insider pattern scores into one readable risk meter.",
    icon: ShieldAlert,
    caption: "Risk Meter",
    align: "left"
  },
  {
    eyebrow: "Narrative extraction",
    title: "Collect market sentiment at speed",
    body: "Convert news, pasted text, and topic clusters into sentiment scores that sit beside the numbers instead of in a separate research note.",
    icon: FileSearch,
    caption: "Sentiment Surface",
    align: "right"
  }
];

function MiniDashboard({ variant }: { variant: number }) {
  return (
    <div className="relative overflow-hidden rounded-[8px] border border-white/10 bg-[linear-gradient(135deg,#f0abfc,#93c5fd)] p-4 shadow-[0_0_80px_rgba(59,130,246,0.18)]">
      <div className="rounded-[7px] border border-slate-900/10 bg-slate-950 p-4 text-white">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></div>
          <div className="font-mono text-[10px] uppercase text-slate-500">stockiq</div>
        </div>
        {variant % 2 === 0 ? (
          <div className="space-y-4">
            <div className="h-3 w-28 rounded bg-cyan-300/70" />
            <div className="grid grid-cols-3 gap-2">{[72, 54, 88].map((height, index) => <div key={index} className="rounded bg-white/5 p-2"><div className="h-2 w-10 rounded bg-white/20" /><div className="mt-5 rounded bg-blue-400" style={{ height }} /></div>)}</div>
            <div className="grid grid-cols-5 gap-1">{Array.from({ length: 20 }).map((_, index) => <span key={index} className={cn("h-3 rounded", index % 4 === 0 ? "bg-fuchsia-400" : index % 3 === 0 ? "bg-cyan-300" : "bg-white/10")} />)}</div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded bg-white/5 p-3"><div className="mb-3 h-2 w-24 rounded bg-white/20" /><div className="h-24 rounded border border-fuchsia-300/30 bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.45),transparent_60%)]" /></div>
            {["Volume anomaly", "Options pressure", "Insider pattern"].map((item, index) => <div key={item} className="flex items-center justify-between rounded bg-white/5 px-3 py-2"><span className="text-xs text-slate-300">{item}</span><span className={cn("h-2 w-14 rounded", index === 0 ? "bg-emerald-300" : index === 1 ? "bg-amber-300" : "bg-rose-400")} /></div>)}
          </div>
        )}
      </div>
      <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-cyan-300/30 blur-2xl" />
    </div>
  );
}

function FeatureBlock({ feature, index }: { feature: (typeof features)[number]; index: number }) {
  const Icon = feature.icon;
  const copy = (
    <div className="max-w-md">
      <div className="mb-5 inline-grid h-9 w-9 place-items-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-cyan-200"><Icon size={18} /></div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">{feature.eyebrow}</div>
      <h3 className="mt-3 text-3xl font-light leading-tight text-white md:text-4xl">{feature.title}</h3>
      <p className="mt-5 text-sm leading-7 text-slate-400">{feature.body}</p>
      <Link href="/compare" className="mt-7 inline-flex items-center gap-2 border-b border-white/20 pb-2 text-sm text-white transition hover:border-cyan-300 hover:text-cyan-200">Explore module <ArrowRight size={15} /></Link>
    </div>
  );
  const visual = <div><MiniDashboard variant={index} /><div className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-slate-600">{feature.caption}</div></div>;

  return (
    <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
      {/* On mobile always show copy first, then visual */}
      <div className="md:hidden flex flex-col gap-8">{copy}{visual}</div>
      <div className="hidden md:contents">
        {feature.align === "left" ? <>{copy}{visual}</> : <>{visual}{copy}</>}
      </div>
    </section>
  );
}

export function StockLanding() {
  const router = useRouter();
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const [ticker, setTicker] = useState("AAPL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = ticker.trim().toUpperCase();
    if (!normalized) {
      setError("Enter a ticker symbol.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await requestAnalysis({ ticker: normalized });
      saveAnalysis(result);
      saveRecentTicker(result.company_overview.ticker);
      router.push("/analysis/" + encodeURIComponent(result.company_overview.ticker));
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Unable to start analysis.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_72%_14%,rgba(52,252,255,0.14),transparent_24%),radial-gradient(circle_at_18%_24%,rgba(168,85,247,0.12),transparent_28%)]" />
      <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6">
        
        {/* Header */}
        <header className="relative z-40 flex items-center justify-between py-6 text-sm">
          <Link href="/" className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(52,252,255,0.9)]" />StockIQ
          </Link>
          
          <nav className="hidden items-center gap-8 text-xs text-slate-400 md:flex">
            <a href="#lifecycle" className="hover:text-white transition">Lifecycle</a>
            <a href="#features" className="hover:text-white transition">Signals</a>
            <Link href="/compare" className="hover:text-white transition">Compare</Link>
            <Link href="/dashboard" className="hover:text-white flex items-center gap-1.5 transition">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Feed
            </Link>
            <Link href="/analysis/AAPL" className="hover:text-white transition">Dashboard</Link>
          </nav>
          
          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-300">
                  {user.full_name || user.email.split("@")[0]}
                </span>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10 transition"
                >
                  <LogOut size={12} /> Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal("login")}
                className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition"
              >
                <LogIn size={13} /> Sign In
              </button>
            )}
            <Link href="/compare" className="rounded-full border border-white/20 px-4 py-2 text-xs text-white transition hover:border-cyan-300/70">Explore tools</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 md:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Mobile Overlay */}
          {mobileMenuOpen && (
            <div className="absolute left-0 right-0 top-16 z-50 rounded-2xl border border-white/10 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl md:hidden animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col gap-3 font-mono text-xs uppercase tracking-wider text-slate-300">
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-xl bg-white/[0.05] p-3 text-cyan-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live AI Signals
                </Link>
                <Link href="/compare" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white/[0.03] p-3">
                  Compare Stocks
                </Link>
                <Link href="/analysis/AAPL" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white/[0.03] p-3">
                  Sample Dashboard (AAPL)
                </Link>
                <a href="#lifecycle" onClick={() => setMobileMenuOpen(false)} className="p-3">
                  Lifecycle
                </a>
                <a href="#features" onClick={() => setMobileMenuOpen(false)} className="p-3">
                  Signals
                </a>

                <div className="my-1 h-px bg-white/10" />

                {isAuthenticated && user ? (
                  <div className="flex flex-col gap-2 pt-2">
                    <span className="text-xs text-slate-400 px-1">{user.email}</span>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center justify-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 py-2.5 text-xs text-rose-300"
                    >
                      <LogOut size={14} /> Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      openAuthModal("login");
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/30"
                  >
                    <LogIn size={14} /> Sign In
                  </button>
                )}
              </nav>
            </div>
          )}
        </header>

        {/* Hero */}
        <section className="py-8 sm:py-12 md:py-20">
          {/* Mobile: stacked layout with globe below */}
          <div className="flex flex-col gap-8 md:hidden">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                <Sparkles size={14} className="text-cyan-300" /> Terminal-grade AI equity analysis
              </div>
              <h1 className="text-4xl font-light leading-[1.05] tracking-[-0.04em] sm:text-5xl">
                <span className="bg-gradient-to-r from-fuchsia-300 via-cyan-200 to-blue-400 bg-clip-text text-transparent">Valuation easy.</span>
                <br />With AI.
              </h1>
              <p className="mt-5 text-sm leading-7 text-slate-400">
                Detect risk, explain market structure, and turn fundamentals, technicals, sentiment, and anomaly signals into a single investor-ready workflow.
              </p>
              <form onSubmit={submit} className="mt-7 flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2">
                <input
                  value={ticker}
                  onChange={(event) => setTicker(event.target.value.toUpperCase())}
                  className="h-11 min-w-0 flex-1 bg-transparent px-4 font-mono text-sm uppercase text-white outline-none placeholder:text-slate-600"
                  placeholder="AAPL, TSLA, NVDA..."
                />
                <button
                  disabled={loading}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-black transition hover:bg-cyan-100 disabled:opacity-60"
                >
                  {loading ? <Loader2 className="animate-spin" size={16} /> : null}
                  Analyze Stock
                </button>
              </form>
              {error ? <div className="mt-4 text-sm text-rose-300">{error}</div> : null}
            </div>
            {/* Globe on mobile — fixed explicit size so Three.js can measure it */}
            <div className="relative mx-auto h-[280px] w-[280px] xs:h-[320px] xs:w-[320px]">
              <div className="absolute inset-0 rounded-full bg-cyan-300/10 blur-3xl" />
              <NeuralGlobe />
            </div>
          </div>

          {/* Desktop: side-by-side */}
          <div className="hidden md:grid md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                <Sparkles size={14} className="text-cyan-300" /> Terminal-grade AI equity analysis
              </div>
              <h1 className="max-w-3xl text-6xl font-light leading-[1.05] tracking-[-0.04em] lg:text-8xl">
                <span className="bg-gradient-to-r from-fuchsia-300 via-cyan-200 to-blue-400 bg-clip-text text-transparent">Valuation easy.</span>
                <br />With AI.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-7 text-slate-400">
                Detect risk, explain market structure, and turn fundamentals, technicals, sentiment, and anomaly signals into a single investor-ready workflow.
              </p>
              <form onSubmit={submit} className="mt-9 flex gap-2 rounded-full border border-white/10 bg-white/[0.04] p-2">
                <input
                  value={ticker}
                  onChange={(event) => setTicker(event.target.value.toUpperCase())}
                  className="h-11 min-w-0 flex-1 bg-transparent px-5 font-mono text-sm uppercase text-white outline-none placeholder:text-slate-600"
                  placeholder="AAPL, TSLA, NVDA..."
                />
                <button
                  disabled={loading}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-black transition hover:bg-cyan-100 disabled:opacity-60"
                >
                  {loading ? <Loader2 className="animate-spin" size={16} /> : null}
                  Analyze Stock
                </button>
              </form>
              {error ? <div className="mt-4 text-sm text-rose-300">{error}</div> : null}
            </div>
            <div className="relative h-[420px] lg:h-[560px]">
              <div className="absolute inset-0 rounded-full bg-cyan-300/10 blur-3xl" />
              <NeuralGlobe />
            </div>
          </div>
        </section>

        {/* Logos */}
        <section className="border-y border-white/10 py-6 sm:py-8">
          <div className="grid grid-cols-2 gap-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 sm:grid-cols-4 lg:grid-cols-8">
            {logos.map((logo) => <div key={logo} className="transition hover:text-slate-300">{logo}</div>)}
          </div>
        </section>

        {/* Lifecycle */}
        <section id="lifecycle" className="py-12 sm:py-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">ML development</div>
          <h2 className="mt-3 text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">Market-centric intelligence lifecycle</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">From raw market feeds to risk-aware decision surfaces, every stage is designed to reduce analyst drag and expose the signals that matter.</p>
          <div className="mt-8 rounded-[8px] border border-white/10 p-3 sm:mt-10 sm:p-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {lifecycle.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="group relative min-h-32 sm:skew-x-[-10deg] rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/50 hover:bg-cyan-300/10">
                    <div className="sm:skew-x-[10deg]">
                      <div className="text-xs text-slate-500">0{index + 1}</div>
                      <Icon className="mt-4 text-cyan-200 sm:mt-6" size={30} />
                      <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300">{item.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div id="features">
          {features.map((feature, index) => <FeatureBlock key={feature.title} feature={feature} index={index} />)}
        </div>

        {/* Call to action */}
        <section className="my-12 rounded-2xl border border-white/10 bg-[#171717] p-6 sm:my-16 sm:p-12">
          <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-[1fr_420px]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Investor workflow</div>
              <h2 className="mt-2 text-2xl font-light tracking-[-0.03em] text-white sm:text-4xl">Interested in AI risk intelligence for your market desk?</h2>
            </div>
            <form onSubmit={submit} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/40 p-2 sm:flex-row sm:rounded-full">
              <input
                value={ticker}
                onChange={(event) => setTicker(event.target.value.toUpperCase())}
                className="h-11 min-w-0 flex-1 bg-transparent px-4 font-mono text-sm uppercase text-white outline-none"
                placeholder="Enter Ticker..."
              />
              <button disabled={loading} className="h-11 rounded-xl bg-white px-6 text-sm font-bold text-black sm:rounded-full">
                Start analysis
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
