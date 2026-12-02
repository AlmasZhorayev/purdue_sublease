# Scam-flag rules

Each rule adds to a listing's risk score. Flags are shown to seekers in plain language. We never hide a listing silently. Implemented in [`src/lib/scam-flags.ts`](../src/lib/scam-flags.ts).

| Flag | Signal | Severity |
| --- | --- | --- |
| `PRICE_FAR_BELOW_MARKET` | Rent is more than 35% below the median for comparable units (same unit type) | High |
| `NO_LEASE_OFFICE_TRANSFER` | Lister says the transfer isn't allowed, or the status is unknown | Medium |
| `PAYMENT_BEFORE_TOUR` | Asks for a deposit or rent before a tour or before the lease office approves | High |
| `RISKY_PAYMENT_METHOD` | Wire transfer, gift cards, crypto, or Zelle (hard to reverse) | High |
| `CANT_SHOW_UNIT` | Lister is "abroad" or otherwise can't arrange any viewing, including a video tour | Medium |
| `REUSED_MEDIA` | Photo hash or listing text matches another listing or a known scam | High |
| `UNVERIFIED_LISTER` | No verified Purdue email | Low |
| `OFF_PLATFORM_PUSH` | Pushes the seeker to move to WhatsApp, text, or email right away | Low |
| `USER_REPORTS` | One or more reports from other users | Medium |

Venmo and Cash App aren't flagged on their own, since students use them all the time. They still matter when paired with other flags.

## Scoring

- Points per flag: **high 40**, **medium 20**, **low 8**.
- Risk level: **0** no flags · **1–14** minor · **15–39** use caution · **40+** high risk.
- Matching subtracts **half the risk score, capped at 80**, so heavily flagged listings sink to the bottom of results.

## Demo limitations

- The market median comes only from the sample listings. The real app should add Purdue OCH listings and public rent data, and compare only units within ~0.5 mi.
- Signals like "pays before tour" and "reused photos" are hand-set in the sample data. In the real app they'd come from the listing form, message analysis, and photo hashing.

## Open questions

- Should we reach out to leasing offices to confirm transfer status directly?
- How should a user report be weighted against a lister's verification and history?
