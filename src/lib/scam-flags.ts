// Scam-flag codes stored on Listing.riskFlags. Rules are described in docs/SCAM_FLAGS.md;
// the detection logic itself is not implemented yet.

export type Severity = "low" | "medium" | "high";

export const SCAM_FLAGS = {
  PRICE_FAR_BELOW_MARKET: { severity: "high", label: "Price is far below similar units nearby" },
  NO_LEASE_OFFICE_TRANSFER: { severity: "medium", label: "Lease office hasn't approved the transfer" },
  PAYMENT_BEFORE_TOUR: { severity: "high", label: "Asks for money before a tour or lease approval" },
  RISKY_PAYMENT_METHOD: { severity: "high", label: "Asks for wire, gift cards, crypto, or P2P payment" },
  CANT_SHOW_UNIT: { severity: "medium", label: "Lister can't arrange any viewing" },
  REUSED_MEDIA: { severity: "high", label: "Photos or text appear in other listings" },
  UNVERIFIED_LISTER: { severity: "low", label: "Lister hasn't verified a Purdue email" },
  OFF_PLATFORM_PUSH: { severity: "low", label: "Pushes you to move the chat off the platform" },
  USER_REPORTS: { severity: "medium", label: "Reported by other users" },
} as const satisfies Record<string, { severity: Severity; label: string }>;

export type ScamFlag = keyof typeof SCAM_FLAGS;
