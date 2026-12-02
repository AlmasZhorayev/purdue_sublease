"use client";

import { useMemo, useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import { LISTINGS } from "@/data/listings";
import { effectiveCost } from "@/lib/matching";
import { evaluateListing } from "@/lib/scam-flags";
import { UNIT_LABEL, type RoommateGender, type UnitType } from "@/lib/types";

type Sort = "newest" | "price" | "safest";

const ALL = LISTINGS.map((l) => ({ listing: l, risk: evaluateListing(l) }));

export function ListingsBrowser() {
  const [maxPrice, setMaxPrice] = useState(1300);
  const [unit, setUnit] = useState<UnitType | "any">("any");
  const [gender, setGender] = useState<RoommateGender | "any">("any");
  const [availableFrom, setAvailableFrom] = useState("");
  const [furnishedOnly, setFurnishedOnly] = useState(false);
  const [approvedOnly, setApprovedOnly] = useState(false);
  const [hideRisky, setHideRisky] = useState(false);
  const [sort, setSort] = useState<Sort>("newest");

  const results = useMemo(() => {
    const r = ALL.filter(({ listing: l, risk }) => {
      if (effectiveCost(l) > maxPrice) return false;
      if (unit !== "any" && l.unitType !== unit) return false;
      if (gender !== "any" && l.roommateGender !== gender && l.roommateGender !== "none") return false;
      if (availableFrom && l.startDate > availableFrom) return false;
      if (furnishedOnly && !l.furnished) return false;
      if (approvedOnly && l.leaseTransfer !== "approved") return false;
      if (hideRisky && (risk.level === "high" || risk.level === "caution")) return false;
      return true;
    });
    return r.sort((a, b) =>
      sort === "price"
        ? effectiveCost(a.listing) - effectiveCost(b.listing)
        : sort === "safest"
          ? a.risk.score - b.risk.score
          : a.listing.postedDaysAgo - b.listing.postedDaysAgo,
    );
  }, [maxPrice, unit, gender, availableFrom, furnishedOnly, approvedOnly, hideRisky, sort]);

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 lg:sticky lg:top-24">
        <Field label={`Max all-in cost: $${maxPrice}/mo`}>
          <input
            type="range"
            min={400}
            max={1300}
            step={25}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
        </Field>
        <Field label="Unit type">
          <select value={unit} onChange={(e) => setUnit(e.target.value as UnitType | "any")} className={selectCls}>
            <option value="any">Any</option>
            {(Object.keys(UNIT_LABEL) as UnitType[]).map((u) => (
              <option key={u} value={u}>
                {UNIT_LABEL[u]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Roommates">
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as RoommateGender | "any")}
            className={selectCls}
          >
            <option value="any">Any</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="mixed">Mixed</option>
          </select>
        </Field>
        <Field label="Move in by">
          <input
            type="date"
            value={availableFrom}
            onChange={(e) => setAvailableFrom(e.target.value)}
            className={selectCls}
          />
        </Field>
        <div className="space-y-2 text-sm">
          <Check checked={furnishedOnly} onChange={setFurnishedOnly} label="Furnished only" />
          <Check checked={approvedOnly} onChange={setApprovedOnly} label="Lease office approved only" />
          <Check checked={hideRisky} onChange={setHideRisky} label="Hide flagged listings" />
        </div>
      </aside>

      <section>
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-zinc-600">
            {results.length} of {ALL.length} listings
          </span>
          <label className="flex items-center gap-2 text-zinc-600">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={selectCls + " w-auto"}>
              <option value="newest">Newest</option>
              <option value="price">Lowest all-in cost</option>
              <option value="safest">Fewest flags</option>
            </select>
          </label>
        </div>
        {results.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500">
            No listings match these filters.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {results.map(({ listing, risk }) => (
              <ListingCard key={listing.id} listing={listing} risk={risk} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const selectCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-amber-500 focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-zinc-800">{label}</span>
      {children}
    </label>
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-zinc-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-amber-500"
      />
      {label}
    </label>
  );
}
