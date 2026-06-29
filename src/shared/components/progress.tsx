import { cn, clamp } from "@/shared/lib/format";

const fillGradient: Record<string, string> = {
  info:     "from-blue-500 to-indigo-400",
  positive: "from-emerald-500 to-teal-400",
  warning:  "from-amber-400 to-orange-400",
  negative: "from-rose-500 to-pink-500",
};

export function ProgressBar({
  value,
  className,
  tone = "info",
}: {
  value: number;
  className?: string;
  tone?: "info" | "positive" | "warning" | "negative";
}) {
  const width = Math.round(clamp(value) * 100);
  const gradient = fillGradient[tone];

  return (
    <div className={cn("relative h-2 overflow-hidden rounded-full bg-white/[0.08] dark:bg-white/[0.06]", className)}>
      {/* track fill */}
      <div
        className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out", gradient)}
        style={{ width: width + "%" }}
      />
      {/* subtle gloss */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
    </div>
  );
}

export function RangeBar({
  low,
  high,
  current,
}: {
  low: number;
  high: number;
  current: number;
}) {
  const position = clamp((current - low) / Math.max(high - low, 1));
  const pct = Math.round(position * 100);
  const tone = pct >= 66 ? "from-emerald-500 to-teal-400" : pct >= 33 ? "from-amber-400 to-orange-400" : "from-rose-500 to-pink-500";

  return (
    <div className="space-y-3">
      <div className="relative h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
        {/* filled portion */}
        <div
          className={cn("absolute inset-y-0 left-0 rounded-full bg-gradient-to-r opacity-50", tone)}
          style={{ width: pct + "%" }}
        />
        {/* marker */}
        <div
          className="absolute top-1/2 z-10 h-4 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]"
          style={{ left: `calc(${pct}% - 3px)` }}
        />
      </div>
      <div className="flex justify-between font-mono text-[11px] text-slate-500">
        <span>{low.toFixed(2)}</span>
        <span className="text-slate-300">Current: {current.toFixed(2)}</span>
        <span>{high.toFixed(2)}</span>
      </div>
    </div>
  );
}
