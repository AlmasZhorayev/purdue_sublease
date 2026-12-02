import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiskBadge } from "@/components/RiskBadge";
import { LISTINGS, getListing } from "@/data/listings";
import { longDate, money } from "@/lib/format";
import { commuteTable } from "@/lib/geo";
import { marketRent } from "@/lib/market";
import { effectiveCost } from "@/lib/matching";
import { evaluateListing } from "@/lib/scam-flags";
import { ALL_UTILITIES, GENDER_LABEL, TRANSFER_LABEL, UNIT_LABEL } from "@/lib/types";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/listings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const l = getListing(id);
  return { title: l ? `${l.title} · Purdue Sublease` : "Listing not found" };
}

export default async function ListingPage({ params }: PageProps<"/listings/[id]">) {
  const { id } = await params;
  const l = getListing(id);
  if (!l) notFound();

  const risk = evaluateListing(l);
  const market = marketRent(l);
  const commutes = commuteTable(l.lat, l.lng).sort((a, b) => a.walk - b.walk);
  const cost = effectiveCost(l);
  const isRisky = risk.level === "high" || risk.level === "caution";

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <Link href="/listings" className="text-sm font-medium text-zinc-500 hover:text-zinc-900">
        ← All listings
      </Link>

      {risk.level === "high" && (
        <div className="mt-4 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-800">
          <strong>Warning:</strong> this listing has {risk.flags.length} scam flags. Don&apos;t send money until
          you&apos;ve seen the unit and confirmed the sublease with the leasing office.
        </div>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <header>
            <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
              {UNIT_LABEL[l.unitType]} · {l.property} · {l.area}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">{l.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <RiskBadge level={risk.level} count={risk.flags.length} />
              <span className="text-sm text-zinc-500">
                Posted {l.postedDaysAgo === 0 ? "today" : `${l.postedDaysAgo} days ago`}
              </span>
            </div>
          </header>

          <p className="leading-7 text-zinc-700">{l.description}</p>

          <section>
            <h2 className="text-lg font-semibold">Details</h2>
            <dl className="mt-3 grid grid-cols-1 gap-x-8 gap-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-sm sm:grid-cols-2">
              <Detail term="Dates">
                {longDate(l.startDate)} – {longDate(l.endDate)}
              </Detail>
              <Detail term="Lease office">{TRANSFER_LABEL[l.leaseTransfer]}</Detail>
              <Detail term="Roommates">
                {l.roommateCount === 0 ? "None" : `${l.roommateCount} · ${GENDER_LABEL[l.roommateGender]}`}
              </Detail>
              <Detail term="Furnished">{l.furnished ? "Yes" : "No"}</Detail>
              <Detail term="Deposit">{money(l.deposit)}</Detail>
              <Detail term="Payment">{l.signals.paymentMethods.join(", ")}</Detail>
              <Detail term="Utilities">
                <div className="flex flex-wrap gap-1.5">
                  {ALL_UTILITIES.map((u) => (
                    <span
                      key={u}
                      className={`rounded-full px-2 py-0.5 text-xs capitalize ${
                        l.utilitiesIncluded.includes(u)
                          ? "bg-emerald-50 text-emerald-800"
                          : "bg-zinc-100 text-zinc-400 line-through"
                      }`}
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </Detail>
              <Detail term="Tours">{l.signals.canShowUnit ? "In person or video" : "Not offered"}</Detail>
            </dl>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Walking time to campus</h2>
            <p className="text-sm text-zinc-500">Estimated from distance. Bike times shown in gray.</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {commutes.map(({ building, walk, bike }) => (
                <li key={building.code} className="rounded-xl border border-zinc-200 bg-white px-4 py-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-semibold">{building.code}</span>
                    <span className={walk <= 12 ? "font-semibold text-emerald-700" : walk <= 20 ? "text-zinc-800" : "text-red-700"}>
                      {walk} min
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span className="truncate pr-2">{building.name}</span>
                    <span className="shrink-0">🚲 {bike}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Trust check</h2>
            {risk.flags.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
                No scam flags. The price is in line with similar units, the lister is verified, and the lease office
                has approved the sublease.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {risk.flags.map((f) => (
                  <li
                    key={f.code}
                    className={`rounded-2xl border p-4 ${
                      f.severity === "high"
                        ? "border-red-200 bg-red-50"
                        : f.severity === "medium"
                          ? "border-amber-200 bg-amber-50"
                          : "border-zinc-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold">{f.label}</span>
                      <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{f.severity}</span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-800">{f.detail}</p>
                    <p className="mt-1 text-sm text-zinc-600">{f.why}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold">{money(l.rent)}</span>
              <span className="text-zinc-500">/mo rent</span>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <Row label="Rent" value={money(l.rent)} />
              {l.incentive > 0 && <Row label="Lister pays you" value={`−${money(l.incentive)}`} good />}
              {l.utilitiesEstimate > 0 && <Row label="Utilities (est.)" value={`+${money(l.utilitiesEstimate)}`} />}
              <div className="border-t border-zinc-200 pt-2">
                <Row label="All-in per month" value={money(cost)} bold />
              </div>
            </dl>
            {l.incentiveNote && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">“{l.incentiveNote}”</p>}
            {market && (
              <p className="mt-3 text-xs text-zinc-500">
                Median rent for similar units: {money(market.median)} ({market.comparables} comparables).
                {market.ratio < 0.65 && <span className="font-semibold text-red-700"> Suspiciously low.</span>}
              </p>
            )}
            <button
              disabled
              className="mt-4 w-full cursor-not-allowed rounded-xl bg-zinc-900 py-3 font-semibold text-white opacity-60"
              title="Messaging is not part of the demo"
            >
              Message {l.lister.name} (demo)
            </button>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{l.lister.name}</span>
              {l.lister.verified ? (
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  ✓ Purdue verified
                </span>
              ) : (
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-600">Unverified</span>
              )}
            </div>
            <p className="mt-1 text-zinc-600">{l.lister.reason}</p>
          </div>

          <div className={`rounded-2xl border p-5 text-sm ${isRisky ? "border-red-200 bg-red-50" : "border-zinc-200 bg-white"}`}>
            <h3 className="font-semibold">Before you pay anything</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-zinc-700">
              <li>Tour the unit in person or by live video.</li>
              <li>Call the leasing office yourself and confirm the sublease.</li>
              <li>Sign the office&apos;s sublease or transfer form.</li>
              <li>Pay through the office portal or a method you can dispute.</li>
            </ol>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-zinc-500">{term}</dt>
      <dd className="mt-0.5 font-medium text-zinc-900">{children}</dd>
    </div>
  );
}

function Row({ label, value, good, bold }: { label: string; value: string; good?: boolean; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={bold ? "font-semibold" : "text-zinc-600"}>{label}</dt>
      <dd className={`${bold ? "font-bold" : ""} ${good ? "text-emerald-700" : ""}`}>{value}</dd>
    </div>
  );
}
