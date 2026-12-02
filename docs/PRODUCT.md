# Product overview

## One-liner

A matching and trust layer for Purdue subleases. It shows seekers the listings that actually fit them and flags the ones that look like scams.

## Who it's for

- **Listers:** students leaving early for study abroad, co-op, internships, or graduation who need someone to take over their lease. Many will pay incentives such as cash or a monthly rent contribution.
- **Seekers:** students who need short-term housing, often one semester, and want something close to their classes, within budget, and safe to commit to.

## Market context

- Spring subleases flood Facebook groups, Reddit, GroupMe, and Discord every year.
- The Facebook groups are overrun with spam and scammers. The r/Purdue moderators created r/PurdueHousing to give housing posts a cleaner home.
- Purdue's official Off-Campus Housing site already hosts sublease and lease-takeover listings (example: a spring 2026 lease takeover at Alight).

## Positioning

We **don't** compete on having listings. Purdue OCH and the subreddits already have those. We compete on:

1. **Matching:** ranking by fit, not by recency.
2. **Trust:** visible scam flags and verification.

If an idea doesn't improve matching or trust, it's out of scope for now.

## Listing schema (draft)

| Field | Type | Notes |
| --- | --- | --- |
| `startDate` / `endDate` | date | Sublease term |
| `monthlyRent` | money | What the subletter pays |
| `listerIncentive` | money / text | e.g. "$150/mo toward rent", "$500 one-time" |
| `deposit` | money | |
| `utilitiesIncluded` | enum[] | water, electric, gas, internet, trash |
| `utilitiesEstimate` | money | Monthly estimate if not included |
| `furnished` | bool | |
| `address` / `geo` | text / point | Used for distance and comparable-price checks |
| `unitType` | enum | studio, 1BR, room in 2BR/3BR/4BR… |
| `roommateCount` | int | |
| `roommateGender` | enum | female, male, mixed, no preference |
| `leaseOfficeTransfer` | enum | approved, in progress, not allowed, unknown |
| `photos` | image[] | Hashed to detect reuse |
| `listerVerified` | bool | Purdue email verified |

## Matching (v1 idea)

Score each listing for each seeker as a weighted sum:

- **Date overlap** (hard filter + partial credit)
- **Price vs. budget**, with incentives counted as a reduction in effective rent
- **Commute time** to the seeker's chosen buildings
- **Roommate gender / count** preferences (hard filter where specified)
- **Utilities and furnished** preferences
- **Trust score** (penalty for scam flags)

Show the top reasons alongside each match.

## Success metrics

- % of seekers who contact at least one match within 48h
- % of listings with a lease-office-approved transfer
- Reported scams per 100 listings (should trend down)
