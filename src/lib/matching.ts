// Ranks listings for a seeker. Weights: dates 25, cost 30, commute 25, fit 20, minus a trust penalty
// of half the risk score (capped at 80).

import { BUILDING_BY_CODE } from "@/data/buildings";
import { walkMinutes } from "@/lib/geo";
import { evaluateListing, type RiskReport } from "@/lib/scam-flags";
import type { Listing, UnitType } from "@/lib/types";

export type SeekerPrefs = {
  startDate: string;
  endDate: string;
  budget: number; // max effective monthly cost (rent - incentive + utilities)
  buildings: string[];
  gender: "female" | "male" | "any";
  unitTypes: UnitType[];
  furnished: "yes" | "no" | "any";
  hideHighRisk: boolean;
};

export const DEFAULT_PREFS: SeekerPrefs = {
  startDate: "2027-01-11",
  endDate: "2027-05-08",
  budget: 700,
  buildings: ["WALC", "LWSN"],
  gender: "any",
  unitTypes: ["room", "studio", "1br"],
  furnished: "any",
  hideHighRisk: false,
};

export type Match = {
  listing: Listing;
  score: number;
  effectiveCost: number;
  avgWalk: number;
  coverage: number;
  risk: RiskReport;
  pros: string[];
  cons: string[];
};

const DAY = 86_400_000;
const days = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / DAY;
const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

export function effectiveCost(l: Listing) {
  return l.rent - l.incentive + l.utilitiesEstimate;
}

export function rankListings(listings: Listing[], prefs: SeekerPrefs): Match[] {
  const seekerDays = Math.max(1, days(prefs.startDate, prefs.endDate));
  const buildings = (prefs.buildings.length ? prefs.buildings : ["PMU"])
    .map((c) => BUILDING_BY_CODE[c])
    .filter(Boolean);

  const results: Match[] = [];

  for (const l of listings) {
    const pros: string[] = [];
    const cons: string[] = [];

    // Hard filters
    if (!prefs.unitTypes.includes(l.unitType)) continue;
    if (prefs.gender !== "any" && l.roommateGender !== "none" && l.roommateGender !== prefs.gender) continue;

    const overlapStart = Math.max(Date.parse(prefs.startDate), Date.parse(l.startDate));
    const overlapEnd = Math.min(Date.parse(prefs.endDate), Date.parse(l.endDate));
    const coverage = clamp((overlapEnd - overlapStart) / DAY / seekerDays);
    if (coverage < 0.5) continue;

    const cost = effectiveCost(l);
    if (cost > prefs.budget * 1.3) continue;

    const risk = evaluateListing(l);
    if (prefs.hideHighRisk && risk.level === "high") continue;

    // Dates (25)
    let dateScore = 25 * coverage;
    if (coverage >= 0.97) pros.push("Covers your full dates");
    else cons.push(`Covers ${Math.round(coverage * 100)}% of your dates (${fmtDate(l.startDate)} to ${fmtDate(l.endDate)})`);
    if (days(prefs.endDate, l.endDate) > 14) {
      dateScore -= 5;
      cons.push(`Lease runs to ${fmtDate(l.endDate)}, past your end date`);
    }

    // Cost (30)
    const costScore = cost <= prefs.budget ? 30 : 30 * clamp(1 - (cost - prefs.budget) / 200);
    if (cost <= prefs.budget) pros.push(`$${prefs.budget - cost} under budget ($${cost}/mo all-in)`);
    else cons.push(`$${cost - prefs.budget} over budget ($${cost}/mo all-in)`);
    if (l.incentive > 0) pros.push(`Lister pays $${l.incentive}/mo toward rent`);

    // Commute (25)
    const walks = buildings.map((b) => ({ code: b.code, min: walkMinutes(l.lat, l.lng, b) }));
    const avgWalk = Math.round(walks.reduce((s, w) => s + w.min, 0) / walks.length);
    const commuteScore = 25 * clamp(1 - (avgWalk - 8) / 27);
    const nearest = [...walks].sort((a, b) => a.min - b.min)[0];
    if (avgWalk <= 15) pros.push(`${nearest.min} min walk to ${nearest.code}`);
    else cons.push(`About ${avgWalk} min walk to your buildings`);

    // Fit (20)
    let fitScore = 0;
    if (prefs.furnished === "any" || (prefs.furnished === "yes") === l.furnished) {
      fitScore += 10;
      if (prefs.furnished === "yes") pros.push("Furnished");
    } else {
      cons.push(l.furnished ? "Furnished (you said unfurnished)" : "Unfurnished");
    }
    fitScore += Math.min(10, l.utilitiesIncluded.length * 2);
    if (l.utilitiesIncluded.length === 5) pros.push("All utilities included");

    // Trust
    // Penalty grows with the number and severity of flags, so a listing with many flags sinks to the bottom.
    const penalty = Math.min(80, Math.round(risk.score / 2));
    if (l.leaseTransfer === "approved") pros.push("Lease office already approved");
    if (risk.level === "high" || risk.level === "caution") cons.unshift(`${risk.flags.length} scam flag${risk.flags.length > 1 ? "s" : ""}`);

    const score = Math.round(clamp(dateScore + costScore + commuteScore + fitScore - penalty, 0, 100));
    results.push({ listing: l, score, effectiveCost: cost, avgWalk, coverage, risk, pros, cons });
  }

  return results.sort((a, b) => b.score - a.score);
}
