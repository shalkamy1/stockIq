import type * as React from "react";
import { cn, stateClasses } from "@/shared/lib/format";

export function Badge({
  children,
  tone = "info",
  className,
}: {
  children: React.ReactNode;
  tone?: "info" | "state" | "neutral";
  className?: string;
}) {
  const toneClass =
    tone === "info"
      ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
      : tone === "neutral"
      ? "border-white/10 bg-white/[0.05] text-slate-400"
      : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] leading-none",
        toneClass,
        className
      )}
    >
      {children}
    </span>
  );
}

export function StateBadge({ value }: { value: string }) {
  return (
    <Badge tone="state" className={stateClasses(value)}>
      {value}
    </Badge>
  );
}
