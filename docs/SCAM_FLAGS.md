# Scam-flag rules (draft)

Each rule adds to a listing's risk score. Flags are shown to seekers in plain language. We never hide a listing silently.

| Flag | Signal | Severity |
| --- | --- | --- |
| `PRICE_FAR_BELOW_MARKET` | Rent is more than ~35% below the median for comparable units (same type, within ~0.5 mi) | High |
| `NO_LEASE_OFFICE_TRANSFER` | Lister says the transfer isn't approved, isn't allowed, or is unknown | Medium |
| `PAYMENT_BEFORE_TOUR` | Asks for a deposit or rent before a tour or before the lease office approves | High |
| `RISKY_PAYMENT_METHOD` | Wire, gift cards, crypto, or a P2P app to someone who isn't the leasing office | High |
| `CANT_SHOW_UNIT` | Lister is "abroad" or otherwise unable to arrange any viewing, including a video tour | Medium |
| `REUSED_MEDIA` | Photo hash or listing text matches another listing or a known scam | High |
| `UNVERIFIED_LISTER` | No verified Purdue email | Low |
| `OFF_PLATFORM_PUSH` | Pushes the seeker to move to WhatsApp, text, or email right away | Low |
| `USER_REPORTS` | One or more reports from other users | Scales with count |

## Open questions

- Where does market-rate data come from? (Purdue OCH listings, our own listings, public rent data)
- Should we reach out to leasing offices to confirm transfer status directly?
