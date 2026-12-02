import Link from "next/link";
import { RiskBadge } from "@/components/RiskBadge";
import { money, shortDate } from "@/lib/format";
import { effectiveCost } from "@/lib/matching";
import type { RiskReport } from "@/lib/scam-flags";
import { GENDER_LABEL, UNIT_LABEL, type Listing } from "@/lib/types";

type Props = {
  listing: Listing;
  risk: RiskReport;
  match?: { score: number; pros: string[]; cons: string[]; rank: number };
};

export function ListingCard({ listing: l, risk, match }: Props) {
  const cost = effectiveCost(l);
  return (
    <Link
      href={`/listings/${l.id}`}
      className={`group flex flex-col gap-3 rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        risk.level === "high" ? "border-red-200" : "border-zinc-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            {UNIT_LABEL[l.unitType]} · {l.area}
          </p>
          <h3 className="mt-1 font-semibold leading-snug text-zinc-900 group-hover:text-amber-700">{l.title}</h3>
        </div>
        {match && (
          <div className="flex shrink-0 flex-col items-center rounded-xl bg-zinc-900 px-3 py-1.5 text-white">
            <span className="text-lg font-bold leading-none">{match.score}</span>
            <span className="text-[10px] uppercase tracking-wide text-zinc-300">match</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-2xl font-bold text-zinc-900">{money(l.rent)}</span>
        <span className="text-sm text-zinc-500">/mo</span>
        {cost !== l.rent && <span className="text-sm text-zinc-600">{money(cost)} all-in</span>}
        {l.incentive > 0 && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
            −{money(l.incentive)}/mo from lister
          </span>
        )}
      </div>

      <p className="text-sm text-zinc-600">
        {shortDate(l.startDate)} – {shortDate(l.endDate)} · {GENDER_LABEL[l.roommateGender]}
        {l.furnished ? " · Furnished" : ""}
      </p>

      {match && (
        <ul className="space-y-1 text-sm">
          {match.pros.slice(0, 3).map((p) => (
            <li key={p} className="flex gap-2 text-emerald-800">
              <span aria-hidden>✓</span>
              {p}
            </li>
          ))}
          {match.cons.slice(0, 2).map((c) => (
            <li key={c} className="flex gap-2 text-red-700">
              <span aria-hidden>✕</span>
              {c}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
        <RiskBadge level={risk.level} count={risk.flags.length} />
        {risk.flags.slice(0, 2).map((f) => (
          <span key={f.code} className="text-xs text-zinc-500">
            {f.label}
          </span>
        ))}
      </div>
    </Link>
  );
}
