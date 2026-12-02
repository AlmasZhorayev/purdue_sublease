# Purdue Sublease

Find a trustworthy sublease near Purdue that fits your needs. This is a matching and trust layer for student subleases, not just another listings board.

## The problem

Every spring, sublease posts pile up in every channel. Students leave for study abroad, co-ops, or graduation, and some offer cash or rent help just to get out of a lease. The Purdue Facebook housing groups are so full of spam and scammers that the r/Purdue moderators set up a separate subreddit, r/PurdueHousing, for housing posts.

There are plenty of listings. What's missing:

- **Structure.** Posts are free text. You can't filter by dates, price, distance to your classes, roommate gender, or utilities.
- **Matching.** Students scroll through dozens of posts by hand to find one that fits.
- **Trust.** It's hard to tell a real sublease from a scam until money has already changed hands.

## Our edge (being honest)

[Purdue's official Off-Campus Housing site](https://offcampushousing.purdue.edu/) already hosts sublease and lease-takeover listings. Hosting listings alone gives us **no edge**. Our value has to come from:

1. **Matching.** We rank listings for each seeker by their dates, budget, the campus buildings they go to, roommate preferences, and utilities.
2. **Trust and scam flags.** We automatically flag risky listings, for example:
   - a price far below the market for comparable units nearby
   - no lease transfer or sublease approval through the leasing office
   - asking for a deposit or payment before a tour or before the lease office signs off
   - payment requested by wire, gift card, crypto, or Zelle to a stranger
   - a lister who can't or won't show the unit, or claims to be "out of the country"
   - reused photos or text seen in other listings

## Core features (planned)

| Area | What it does |
| --- | --- |
| Structured listings | Required fields: start/end dates, monthly rent, deposit, utilities included, furnished, address, roommate count and gender, lease-office transfer status, incentives (e.g. "$200/mo toward rent") |
| Distance to campus | Walking, bus, and bike time to the Purdue buildings the seeker picks |
| Seeker profiles | Dates, budget, buildings, roommate preferences, deal-breakers |
| Matching | Scored and ranked matches, with the reasons shown ("3 min walk to WALC, $40 under budget") |
| Scam flags | Rule-based risk signals shown on each listing, plus user reports |
| Verification | Purdue email verification, with an optional "lease office confirmed" badge |

## Tech stack

- **App:** Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- **Database:** PostgreSQL via Prisma 7 (`pg` driver adapter)
- **Auth:** Purdue email (`@purdue.edu`) magic link
- **Maps/distance:** a routing API for walk, bike, and bus times to campus buildings

## Running the demo

The demo runs on built-in sample data (23 fictional listings, a few of them deliberately scammy), so it needs **no database**.

```bash
npm install
npm run dev        # open http://localhost:3000
```

For a presentation, use the production build. It's faster and has no dev badge in the corner:

```bash
npm run build
npm start          # open http://localhost:3000
```

### Demo walkthrough (about 3 minutes)

1. **Home (`/`).** The problem, the honest pitch (Purdue OCH already lists subleases, so we compete on matching and trust), and live stats.
2. **Find my match (`/match`).** Change the budget slider, pick buildings (WALC, ARMS, ...) and roommate gender. Results re-rank live with a 0–100 score and the reasons for it.
3. **Point out the scams.** They land at the bottom with scores around 15. Tick "Hide high-risk listings" to drop them entirely.
4. **Open a flagged listing (`/listings/l18`).** Every flag is explained: price 62% below market, wire transfer, "I'm abroad, keys by mail."
5. **Open a good listing (`/listings/l01`).** All-in cost breakdown with the lister's $100/mo incentive, walking times, and "lease office approved."
6. **Browse (`/listings`).** Structured filters. Sorted by newest, the scams show up first because they were posted today, which is exactly why flags matter.

## Full setup (database)

The data model and Prisma client are ready for when listings move into PostgreSQL.

```bash
cp .env.example .env   # then set DATABASE_URL
npm run db:migrate     # create the tables
```

No local Postgres? `npx prisma dev` starts one in your terminal.

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run db:migrate` | Create and apply a migration after editing `prisma/schema.prisma` |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:studio` | Browse the database in Prisma Studio |

## Project layout

```
.
├── docs/                    # product notes, scam-flag rules
├── prisma/schema.prisma     # data model (User, Listing, SeekerProfile, Report)
└── src/
    ├── app/
    │   ├── page.tsx         # home / pitch
    │   ├── listings/        # browse + listing detail pages
    │   └── match/           # matcher
    ├── components/          # ListingCard, RiskBadge, header/footer
    ├── data/                # sample listings + campus buildings (demo only)
    ├── lib/
    │   ├── matching.ts      # match scoring
    │   ├── scam-flags.ts    # scam-flag rules + risk score
    │   ├── market.ts        # comparable-rent median
    │   ├── geo.ts           # walking / biking time estimates
    │   └── db.ts            # shared Prisma client (not used by the demo yet)
    └── generated/prisma/    # generated client (git-ignored)
```

## Docs

- [Product overview and pitch](docs/PRODUCT.md)
- [Scam-flag rules](docs/SCAM_FLAGS.md)
- [Contributing](CONTRIBUTING.md)

## Disclaimer

This is a student project. It is not affiliated with or endorsed by Purdue University. Always confirm a sublease with the property's leasing office before you pay anything.

## License

[MIT](LICENSE)
