"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, History, Loader2, Search, Sparkles } from "lucide-react";
import { requestAnalysis, readRecentTickers, saveAnalysis, saveRecentTicker } from "@/shared/lib/api";
import { cn } from "@/shared/lib/format";

export function SearchPanel() {
  const router = useRouter();
  const [ticker, setTicker] = useState("AAPL");
  const [text, setText] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setRecent(readRecentTickers());
  }, []);

  async function analyze(nextTicker = ticker) {
    const normalized = nextTicker.trim();
    if (!normalized) {
      setError("Enter a ticker symbol to begin analysis.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await requestAnalysis({ ticker: normalized, text: text.trim() || undefined });
      saveAnalysis(result);
      saveRecentTicker(result.company_overview.ticker);
      setRecent(readRecentTickers());
      router.push("/analysis/" + encodeURIComponent(result.company_overview.ticker));
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Unable to complete analysis.");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void analyze();
  }

  return (
    <div className="terminal-grid min-h-screen bg-black px-4 py-6 sm:py-8 md:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1200px] gap-6 sm:gap-8 xl:grid-cols-[1fr_420px]">
        <section className="flex flex-col justify-center min-h-0 xl:min-h-[calc(100vh-64px)] py-4 xl:py-0">
          <div className="max-w-3xl">
            <div className="mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-tag border border-blue-400/30 bg-blue-400/10 px-3 py-2 font-mono text-xs uppercase text-blue-200">
              <Sparkles size={14} />
              AI equity intelligence
            </div>
            <h1 className="text-3xl sm:text-5xl font-light text-white md:text-6xl">Stock analysis with manipulation-risk context.</h1>
            <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-lg leading-6 sm:leading-8 text-slate-300">Search a ticker, enrich it with optional news text, and review market value, fundamentals, technicals, sentiment, and anomaly risk in one professional dashboard.</p>
          </div>
        </section>

        <section className="flex items-center">
          <form onSubmit={onSubmit} className="w-full rounded-card border border-white/10 bg-white/[0.045] p-4 sm:p-5">
            <label htmlFor="ticker" className="text-xs sm:text-sm text-slate-300">Ticker symbol or Company Name (English / Arabic)</label>
            <div className="mt-2.5 flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input id="ticker" value={ticker} onChange={(event) => setTicker(event.target.value)} placeholder="e.g. AAPL, المصرية للاتصالات..." className="h-11 sm:h-12 w-full rounded-card border border-white/10 bg-black pl-10 pr-3 text-sm text-white outline-none transition focus:border-blue-400" />
              </div>
              <button type="submit" disabled={loading} className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-card bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? <Loader2 className="animate-spin" size={18} /> : <ArrowRight size={18} />}
                Analyze
              </button>
            </div>

            <label htmlFor="news" className="mt-4 sm:mt-5 block text-xs sm:text-sm text-slate-300">Optional news or text</label>
            <textarea id="news" value={text} onChange={(event) => setText(event.target.value)} rows={5} placeholder="Paste article text, analyst notes, or market commentary for sentiment context." className="mt-2.5 w-full resize-none rounded-card border border-white/10 bg-black p-3 text-xs sm:text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" />

            {error ? <div className="mt-4 rounded-card border border-rose-400/30 bg-rose-400/10 p-3 text-xs sm:text-sm text-rose-200">{error}</div> : null}

            {loading ? (
              <div className="mt-4 space-y-3">
                <div className="h-4 w-2/3 rounded-tag bg-white/10" />
                <div className="h-4 w-5/6 rounded-tag bg-white/10" />
                <div className="h-20 rounded-card bg-white/10" />
              </div>
            ) : null}

            <div className="mt-5 sm:mt-6 border-t border-white/10 pt-4 sm:pt-5">
              <div className="mb-2.5 flex items-center gap-2 text-xs sm:text-sm text-slate-400"><History size={16} />Recent searches</div>
              <div className="flex flex-wrap gap-2">
                {(recent.length ? recent : ["AAPL", "TSLA", "NVDA"]).map((item) => (
                  <button key={item} type="button" onClick={() => { setTicker(item); void analyze(item); }} className={cn("rounded-tag border px-3 py-1.5 font-mono text-xs uppercase transition", item === ticker ? "border-blue-400 bg-blue-400/10 text-blue-200" : "border-white/10 text-slate-300 hover:border-blue-400/50")}>{item}</button>
                ))}
              </div>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
