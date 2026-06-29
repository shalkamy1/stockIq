import { cn, clamp } from "@/shared/lib/format";

function getColor(score: number, inverse: boolean) {
  if (inverse) {
    if (score >= 0.66) return { stroke: "#fb7185", glow: "rgba(251,113,133,0.35)" };
    if (score >= 0.35) return { stroke: "#facc15", glow: "rgba(250,204,21,0.28)" };
    return { stroke: "#34d399", glow: "rgba(52,211,153,0.28)" };
  }
  if (score >= 0.66) return { stroke: "#34d399", glow: "rgba(52,211,153,0.28)" };
  if (score >= 0.35) return { stroke: "#facc15", glow: "rgba(250,204,21,0.28)" };
  return { stroke: "#fb7185", glow: "rgba(251,113,133,0.35)" };
}

export function CircularScore({
  value,
  label,
  inverse = false,
  size = "md",
}: {
  value: number;
  label: string;
  inverse?: boolean;
  size?: "md" | "lg";
}) {
  const score = clamp(value);
  const { stroke, glow } = getColor(score, inverse);

  const dim = size === "lg" ? 176 : 128;
  const radius = (dim / 2) * 0.78;
  const strokeWidth = size === "lg" ? 10 : 8;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * score;

  const cx = dim / 2;
  const cy = dim / 2;

  return (
    <div
      className={cn("relative", size === "lg" ? "h-44 w-44" : "h-32 w-32")}
      style={{ filter: `drop-shadow(0 0 16px ${glow})` }}
    >
      <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} className="absolute inset-0 -rotate-90">
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Fill */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          style={{ transition: "stroke-dasharray 0.8s ease" }}
        />
      </svg>

      {/* Inner content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className={cn("font-mono font-semibold leading-none tabular-nums text-white", size === "lg" ? "text-3xl" : "text-2xl")}>
          {(score * 100).toFixed(0)}
        </div>
        <div className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-slate-500">
          {label}
        </div>
      </div>
    </div>
  );
}
