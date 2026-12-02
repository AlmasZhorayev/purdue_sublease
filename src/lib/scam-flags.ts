// Scam-flag rules. Thresholds are described in docs/SCAM_FLAGS.md.

import { marketRent } from "@/lib/market";
import type { Listing } from "@/lib/types";

export type Severity = "low" | "medium" | "high";

export const SCAM_FLAGS = {
  PRICE_FAR_BELOW_MARKET: {
    severity: "high",
    label: "Price far below market",
    why: "Scammers post unrealistically cheap units to get people to pay quickly without asking questions.",
  },
  NO_LEASE_OFFICE_TRANSFER: {
    severity: "medium",
    label: "No lease office approval",
    why: "Without an approved sublease or lease transfer you have no agreement with the landlord and may not be allowed to live there.",
  },
  PAYMENT_BEFORE_TOUR: {
    severity: "high",
    label: "Wants money before a tour",
    why: "Legitimate subletters let you see the unit (in person or by video) before taking a deposit.",
  },
  RISKY_PAYMENT_METHOD: {
    severity: "high",
    label: "Hard-to-reverse payment",
    why: "Wire transfers, gift cards, crypto, and Zelle are nearly impossible to recover once sent.",
  },
  CANT_SHOW_UNIT: {
    severity: "medium",
    label: "Can't show the unit",
    why: "\"I'm abroad, I'll mail the keys\" is one of the most common rental scam scripts.",
  },
  REUSED_MEDIA: {
    severity: "high",
    label: "Photos found in other listings",
    why: "Copied photos usually mean the lister doesn't control the unit.",
  },
  UNVERIFIED_LISTER: {
    severity: "low",
    label: "Unverified lister",
    why: "This lister hasn't confirmed a Purdue email address.",
  },
  OFF_PLATFORM_PUSH: {
    severity: "low",
    label: "Pushes you off the platform",
    why: "Moving to WhatsApp or private email right away removes the record of what was promised.",
  },
  USER_REPORTS: {
    severity: "medium",
    label: "Reported by users",
    why: "Other students have reported this listing.",
  },
} as const satisfies Record<string, { severity: Severity; label: string; why: string }>;

export type ScamFlag = keyof typeof SCAM_FLAGS;

export type FlagHit = { code: ScamFlag; severity: Severity; label: string; why: string; detail: string };
export type RiskLevel = "clear" | "low" | "caution" | "high";
export type RiskReport = { flags: FlagHit[]; score: number; level: RiskLevel };

const POINTS: Record<Severity, number> = { low: 8, medium: 20, high: 40 };
const PRICE_RATIO_THRESHOLD = 0.65; // more than 35% below the median
const RISKY_METHODS = ["wire transfer", "gift cards", "crypto", "zelle"];

export function evaluateListing(l: Listing): RiskReport {
  const hits: FlagHit[] = [];
  const hit = (code: ScamFlag, detail: string) => hits.push({ code, ...SCAM_FLAGS[code], detail });

  const market = marketRent(l);
  if (market && market.ratio < PRICE_RATIO_THRESHOLD) {
    const pct = Math.round((1 - market.ratio) * 100);
    hit("PRICE_FAR_BELOW_MARKET", `$${l.rent}/mo is ${pct}% below the $${market.median} median for similar units.`);
  }
  if (l.leaseTransfer === "not_allowed" || l.leaseTransfer === "unknown") {
    hit(
      "NO_LEASE_OFFICE_TRANSFER",
      l.leaseTransfer === "not_allowed"
        ? "The lister says the building won't approve a sublease."
        : "The lister hasn't said whether the leasing office will approve this.",
    );
  }
  if (l.signals.paymentBeforeTour) hit("PAYMENT_BEFORE_TOUR", "Asks for a deposit before you've seen the unit.");
  const risky = l.signals.paymentMethods.filter((m) => RISKY_METHODS.includes(m.toLowerCase()));
  if (risky.length) hit("RISKY_PAYMENT_METHOD", `Asks for payment by ${risky.join(" / ")}.`);
  if (!l.signals.canShowUnit) hit("CANT_SHOW_UNIT", "No in-person or video tour offered.");
  if (l.signals.reusedMedia) hit("REUSED_MEDIA", "Listing photos match another listing posted elsewhere.");
  if (!l.lister.verified) hit("UNVERIFIED_LISTER", "No verified @purdue.edu email.");
  if (l.signals.offPlatformPush) hit("OFF_PLATFORM_PUSH", "Asks to continue on WhatsApp or private email.");
  if (l.signals.reports > 0) {
    hit("USER_REPORTS", `${l.signals.reports} report${l.signals.reports > 1 ? "s" : ""} from other users.`);
  }

  const order: Record<Severity, number> = { high: 0, medium: 1, low: 2 };
  hits.sort((a, b) => order[a.severity] - order[b.severity]);

  const score = hits.reduce((s, h) => s + POINTS[h.severity], 0);
  const level: RiskLevel = score >= 40 ? "high" : score >= 15 ? "caution" : score > 0 ? "low" : "clear";
  return { flags: hits, score, level };
}

export const RISK_LABEL: Record<RiskLevel, string> = {
  clear: "No flags",
  low: "Minor flag",
  caution: "Use caution",
  high: "High risk",
};
