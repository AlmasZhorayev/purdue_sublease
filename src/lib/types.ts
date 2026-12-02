export type UnitType = "studio" | "1br" | "room";
export type RoommateGender = "female" | "male" | "mixed" | "none";
export type LeaseTransfer = "approved" | "in_progress" | "not_allowed" | "unknown";
export type Utility = "water" | "electric" | "gas" | "internet" | "trash";

export type Listing = {
  id: string;
  title: string;
  property: string;
  area: string;
  lat: number;
  lng: number;
  unitType: UnitType;
  bedroomsInUnit: number;
  roommateCount: number;
  roommateGender: RoommateGender;
  startDate: string; // ISO date
  endDate: string; // ISO date
  rent: number; // USD per month
  incentive: number; // USD per month the lister pays toward rent
  incentiveNote?: string;
  deposit: number;
  utilitiesIncluded: Utility[];
  utilitiesEstimate: number; // USD per month for utilities not included
  furnished: boolean;
  leaseTransfer: LeaseTransfer;
  lister: { name: string; verified: boolean; reason: string };
  description: string;
  postedDaysAgo: number;
  // Signals the scam-flag rules look at. In the real app these come from the
  // listing form, message analysis, photo hashing, and user reports.
  signals: {
    paymentBeforeTour: boolean;
    paymentMethods: string[];
    canShowUnit: boolean;
    offPlatformPush: boolean;
    reusedMedia: boolean;
    reports: number;
  };
};

export const UNIT_LABEL: Record<UnitType, string> = {
  studio: "Studio",
  "1br": "1 bedroom",
  room: "Room in shared unit",
};

export const GENDER_LABEL: Record<RoommateGender, string> = {
  female: "Female roommates",
  male: "Male roommates",
  mixed: "Mixed roommates",
  none: "No roommates",
};

export const TRANSFER_LABEL: Record<LeaseTransfer, string> = {
  approved: "Lease office approved",
  in_progress: "Lease office approval in progress",
  not_allowed: "Lease office won't approve",
  unknown: "Lease office status unknown",
};

export const ALL_UTILITIES: Utility[] = ["water", "electric", "gas", "internet", "trash"];
