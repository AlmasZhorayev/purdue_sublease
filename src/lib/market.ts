import { LISTINGS } from "@/data/listings";
import type { Listing } from "@/lib/types";

function median(values: number[]) {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/**
 * Median rent of comparable listings (same unit type), excluding the listing itself.
 * The real app would also use Purdue OCH listings and public rent data, and weight by distance.
 */
export function marketRent(listing: Listing, all: Listing[] = LISTINGS) {
  const comps = all.filter((l) => l.id !== listing.id && l.unitType === listing.unitType).map((l) => l.rent);
  const m = median(comps);
  if (m === null) return null;
  return { median: Math.round(m), comparables: comps.length, ratio: listing.rent / m };
}
