import Link from "next/link";
import { ListingCard } from "@/components/ListingCard";
import { LISTINGS, getListing } from "@/data/listings";
import { DEFAULT_PREFS, rankListings } from "@/lib/matching";
import { evaluateListing, SCAM_FLAGS } from "@/lib/scam-flags";

export default function Home() {
  const reports = LISTINGS.map((l) => ({ l, r: evaluateListing(l) }));
  const flagged = reports.filter(({ r }) => r.level === "high" || r.level === "caution").length;
  const withIncentive = LISTINGS.filter((l) => l.incentive > 0).length;
  const approved = LISTINGS.filter((l) => l.leaseTransfer === "approved").length;

  const scamExample = getListing("l18")!;
  const topMatch = rankListings(LISTINGS, DEFAULT_PREFS)[0];

  return (
    <main>
      {/* Hero */}
      <section className="border-b border-zinc-200 bg-gradient-to-b from-amber-50 to-transparent">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Spring 2027 subleases</p>
            <h1 className="mt-3 text-5xl font-bold leading-tight tracking-tight text-zinc-900">
              Subleases that fit you.
              <br />
              Scams flagged before you pay.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">
              Tell us your dates, budget, and the buildings you go to. We rank every sublease by how well it fits,
              and warn you about listings that look like scams.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/match"
                className="rounded-xl bg-zinc-900 px-6 py-3 font-semibold text-white shadow-sm hover:bg-zinc-700"
              >
                Find my match
              </Link>
              <Link
                href="/listings"
                className="rounded-xl border border-zinc-300 bg-white px-6 py-3 font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                Browse all {LISTINGS.length} listings
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Stat value={LISTINGS.length} label="sample listings" />
            <Stat value={flagged} label="flagged as risky" tone="red" />
            <Stat value={approved} label="lease office approved" tone="green" />
            <Stat value={withIncentive} label="listers paying toward rent" tone="amber" />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold tracking-tight">The problem</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card title="Posts everywhere, structure nowhere">
            Every spring, students leaving for study abroad, co-ops, or graduation flood Facebook, Reddit, and
            GroupMe with free-text posts. You can&apos;t filter by dates, price, or distance to class.
          </Card>
          <Card title="Scammers follow the demand">
            The Facebook housing groups got so overrun with spam and scams that r/Purdue&apos;s moderators set up
            r/PurdueHousing just for housing posts.
          </Card>
          <Card title="Listings already exist">
            Purdue&apos;s official Off-Campus Housing site already hosts subleases. Another listings board isn&apos;t
            the answer. <strong>Matching and trust are.</strong>
          </Card>
        </div>
      </section>

      {/* Matching */}
      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Ranked by fit, not by who posted last</h2>
            <ul className="mt-6 space-y-4 text-zinc-700">
              <Point title="Dates">How much of your semester the sublease actually covers.</Point>
              <Point title="True cost">Rent minus what the lister pays you, plus utilities not included.</Point>
              <Point title="Commute">Walking time to the buildings you pick, like WALC, ARMS, or Lawson.</Point>
              <Point title="Fit">Roommate gender, furnished or not, and utilities included.</Point>
              <Point title="Trust">Risky listings drop down the list, or you can hide them.</Point>
            </ul>
            <Link href="/match" className="mt-8 inline-block font-semibold text-amber-700 hover:underline">
              Try the matcher →
            </Link>
          </div>
          <div>
            <p className="mb-2 text-sm text-zinc-500">
              Top match for spring dates, a ${DEFAULT_PREFS.budget}/mo budget, and classes in{" "}
              {DEFAULT_PREFS.buildings.join(" + ")}:
            </p>
            <ListingCard
              listing={topMatch.listing}
              risk={topMatch.risk}
              match={{ rank: 1, score: topMatch.score, pros: topMatch.pros, cons: topMatch.cons }}
            />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <h2 className="text-3xl font-bold tracking-tight">Scam flags, explained in plain language</h2>
        <p className="mt-3 max-w-2xl text-zinc-600">
          Each listing is checked against rules based on common rental-scam patterns. We never hide listings
          without telling you. We show the flag and explain why it matters.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.1fr]">
          <ListingCard listing={scamExample} risk={evaluateListing(scamExample)} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {Object.entries(SCAM_FLAGS).map(([code, f]) => (
              <li key={code} className="rounded-xl border border-zinc-200 bg-white p-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      f.severity === "high" ? "bg-red-500" : f.severity === "medium" ? "bg-amber-500" : "bg-zinc-400"
                    }`}
                  />
                  <span className="text-sm font-semibold">{f.label}</span>
                </div>
                <p className="mt-1 text-xs leading-5 text-zinc-600">{f.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label, tone }: { value: number; label: string; tone?: "red" | "green" | "amber" }) {
  const color =
    tone === "red" ? "text-red-600" : tone === "green" ? "text-emerald-700" : tone === "amber" ? "text-amber-700" : "text-zinc-900";
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className={`text-4xl font-bold ${color}`}>{value}</div>
      <div className="mt-1 text-sm text-zinc-600">{label}</div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <h3 className="font-semibold text-zinc-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600">{children}</p>
    </div>
  );
}

function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-400 text-xs font-bold">✓</span>
      <span>
        <strong className="text-zinc-900">{title}.</strong> {children}
      </span>
    </li>
  );
}
