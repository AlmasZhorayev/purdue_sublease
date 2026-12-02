"use client";

import { useMemo, useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import { BUILDINGS } from "@/data/buildings";
import { LISTINGS } from "@/data/listings";
import { DEFAULT_PREFS, rankListings, type SeekerPrefs } from "@/lib/matching";
import { UNIT_LABEL, type UnitType } from "@/lib/types";

export function Matcher() {
  const [prefs, setPrefs] = useState<SeekerPrefs>(DEFAULT_PREFS);
  const set = <K extends keyof SeekerPrefs>(k: K, v: SeekerPrefs[K]) => setPrefs((p) => ({ ...p, [k]: v }));
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const matches = useMemo(() => rankListings(LISTINGS, prefs), [prefs]);
  const excluded = LISTINGS.length - matches.length;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr]">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="h-fit space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 lg:sticky lg:top-24"
      >
        <div className="grid grid-cols-2 gap-3">
          <Field label="Move in">
            <input type="date" value={prefs.startDate} onChange={(e) => set("startDate", e.target.value)} className={inputCls} />
          </Field>
          <Field label="Move out">
            <input type="date" value={prefs.endDate} onChange={(e) => set("endDate", e.target.value)} className={inputCls} />
          </Field>
        </div>

        <Field label={`Budget: $${prefs.budget}/mo all-in`}>
          <input
            type="range"
            min={400}
            max={1300}
            step={10}
            value={prefs.budget}
            onChange={(e) => set("budget", Number(e.target.value))}
            className="w-full accent-amber-500"
          />
          <span className="text-xs text-zinc-500">Rent minus lister incentive, plus utilities not included.</span>
        </Field>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-zinc-800">Buildings you go to</legend>
          <div className="flex flex-wrap gap-1.5">
            {BUILDINGS.map((b) => (
              <Chip
                key={b.code}
                active={prefs.buildings.includes(b.code)}
                onClick={() => set("buildings", toggle(prefs.buildings, b.code))}
                title={b.name}
              >
                {b.code}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-zinc-800">Unit types</legend>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(UNIT_LABEL) as UnitType[]).map((u) => (
              <Chip
                key={u}
                active={prefs.unitTypes.includes(u)}
                onClick={() => set("unitTypes", toggle(prefs.unitTypes, u))}
              >
                {UNIT_LABEL[u]}
              </Chip>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Roommate gender">
            <select
              value={prefs.gender}
              onChange={(e) => set("gender", e.target.value as SeekerPrefs["gender"])}
              className={inputCls}
            >
              <option value="any">No preference</option>
              <option value="female">Female only</option>
              <option value="male">Male only</option>
            </select>
          </Field>
          <Field label="Furnished">
            <select
              value={prefs.furnished}
              onChange={(e) => set("furnished", e.target.value as SeekerPrefs["furnished"])}
              className={inputCls}
            >
              <option value="any">Either</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </Field>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700">
          <input
            type="checkbox"
            checked={prefs.hideHighRisk}
            onChange={(e) => set("hideHighRisk", e.target.checked)}
            className="h-4 w-4 accent-amber-500"
          />
          Hide high-risk listings
        </label>

        <button
          type="button"
          onClick={() => setPrefs(DEFAULT_PREFS)}
          className="text-sm font-medium text-zinc-500 hover:text-zinc-900"
        >
          Reset
        </button>
      </form>

      <section>
        <div className="mb-4 text-sm text-zinc-600">
          {matches.length} matches{excluded > 0 && ` · ${excluded} filtered out by dates, budget, unit type, or roommates`}
        </div>
        {matches.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500">
            Nothing fits yet. Try raising your budget or widening your dates.
          </p>
        ) : (
          <ol className="grid gap-4 md:grid-cols-2">
            {matches.map((m, i) => (
              <li key={m.listing.id}>
                <ListingCard
                  listing={m.listing}
                  risk={m.risk}
                  match={{ score: m.score, pros: m.pros, cons: m.cons, rank: i + 1 }}
                />
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-amber-500 focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-zinc-800">{label}</span>
      {children}
    </label>
  );
}

function Chip({
  active,
  onClick,
  title,
  children,
}: {
  active: boolean;
  onClick: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={active}
      className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset transition ${
        active ? "bg-zinc-900 text-white ring-zinc-900" : "bg-white text-zinc-700 ring-zinc-300 hover:bg-zinc-50"
      }`}
    >
      {children}
    </button>
  );
}
