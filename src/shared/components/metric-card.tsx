import type * as React from "react";
import { cn } from "@/shared/lib/format";

type Tone = "neutral" | "positive" | "warning" | "negative" | "info";

const toneConfig: Record<Tone, { border: string; bg: string; value: string; dot: string }> = {
  neutral:  { border: "border-white/10",        bg: "bg-white/[0.04]",    value: "text-white",       dot: "bg-slate-400" },
  positive: { border: "border-emerald-400/25",   bg: "bg-emerald-400/8",   value: "text-emerald-300", dot: "bg-emerald-400" },
  warning:  { border: "border-amber-300/25",     bg: "bg-amber-300/8",     value: "text-amber-200",   dot: "bg-amber-300" },
  negative: { border: "border-rose-400/25",      bg: "bg-rose-400/8",      value: "text-rose-300",    dot: "bg-rose-400" },
  info:     { border: "border-blue-400/25",      bg: "bg-blue-400/8",      value: "text-blue-200",    dot: "bg-blue-400" },
};

export function MetricCard({
  label,
  value,
  helper,
  tone = "neutral",
  icon: Icon,
}: {
  label: string;
  value: React.ReactNode;
  helper?: React.ReactNode;
  tone?: Tone;
  icon?: React.ElementType;
}) {
  const cfg = toneConfig[tone];

  return (
    <div
      className={cn(
        "card-hover group relative overflow-hidden rounded-xl border p-5",
        cfg.border,
        cfg.bg
      )}
    >
      {/* Subtle top accent line */}
      <div className={cn("absolute inset-x-0 top-0 h-px opacity-60", cfg.dot.replace("bg-", "bg-"))} />

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500 dark:text-slate-500">
            {label}
          </div>
          <div className={cn("mt-3 break-words font-mono text-2xl font-medium leading-none tracking-tight", cfg.value)}>
            {value}
          </div>
          {helper ? (
            <div className="mt-2.5 text-[11px] leading-none text-slate-500">{helper}</div>
          ) : null}
        </div>

        {Icon ? (
          <span className={cn("mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border", cfg.border, cfg.bg)}>
            <Icon size={15} className={cfg.value} />
          </span>
        ) : (
          <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", cfg.dot)} />
        )}
      </div>
    </div>
  );
}
