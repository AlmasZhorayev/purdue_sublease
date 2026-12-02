import { RISK_LABEL, type RiskLevel } from "@/lib/scam-flags";

const STYLES: Record<RiskLevel, string> = {
  clear: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  low: "bg-zinc-100 text-zinc-700 ring-zinc-200",
  caution: "bg-amber-50 text-amber-800 ring-amber-300",
  high: "bg-red-50 text-red-700 ring-red-300",
};

const ICON: Record<RiskLevel, string> = { clear: "✓", low: "•", caution: "!", high: "⚠" };

export function RiskBadge({ level, count }: { level: RiskLevel; count?: number }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STYLES[level]}`}
    >
      <span aria-hidden>{ICON[level]}</span>
      {RISK_LABEL[level]}
      {count && level !== "clear" ? ` · ${count}` : ""}
    </span>
  );
}
