"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { AnalysisDashboard } from "@/features/analysis/components/analysis-dashboard";
import { DashboardSkeleton } from "@/shared/components/skeleton";
import { readAnalysis, requestAnalysis, saveAnalysis, saveRecentTicker } from "@/shared/lib/api";
import type { StockAnalysis } from "@/shared/types/analysis";

export function AnalysisPageClient({ ticker }: { ticker: string }) {
  const normalized = decodeURIComponent(ticker).toUpperCase();
  const [data, setData] = useState<StockAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    const cached = readAnalysis(normalized);
    if (cached) {
      setData(cached);
      setLoading(false);
    } else {
      requestAnalysis({ ticker: normalized })
        .then((result) => {
          if (!isMounted) return;
          saveAnalysis(result);
          saveRecentTicker(result.company_overview.ticker);
          setData(result);
        })
        .catch((issue) => {
          if (!isMounted) return;
          setError(issue instanceof Error ? issue.message : "Unable to load analysis.");
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    }

    return () => {
      isMounted = false;
    };
  }, [normalized]);

  if (loading) return <DashboardSkeleton />;

  if (error || !data) {
    return (
      <div className="grid min-h-screen place-items-center bg-black p-6 text-white">
        <div className="max-w-lg rounded-card border border-rose-400/30 bg-rose-400/10 p-6 text-center">
          <AlertCircle className="mx-auto text-rose-300" size={36} />
          <h1 className="mt-4 text-2xl font-light">Analysis unavailable</h1>
          <p className="mt-3 text-sm leading-6 text-rose-100">{error || "No analysis data was returned for this ticker."}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2 rounded-card border border-white/10 px-4 py-2 text-sm"><ArrowLeft size={16} />Search</Link>
            <button onClick={() => { setLoading(true); setError(null); requestAnalysis({ ticker: normalized }).then(setData).catch((err) => setError(err.message)).finally(() => setLoading(false)); }} className="inline-flex items-center gap-2 rounded-card bg-blue-600 px-4 py-2 text-sm"><RefreshCw size={16} />Retry</button>
          </div>
        </div>
      </div>
    );
  }

  return <AnalysisDashboard data={data} />;
}
