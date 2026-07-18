# Google Ads launch spec — Kravat & Rose (Hadden)

Ready to execute via Windsor (`google_ads` account **LAW-ClergyClaim-Robert**, 203-817-1393)
as soon as budget and final URL are confirmed. Create everything **paused**, verify
conversion tracking with a test, then enable.

Design notes carried over from the existing operation's data:

- Same principle as the school campaigns: the perpetrator's name IS the case, so don't avoid
  it — **pair "hadden" with intent modifiers** (abuse, lawsuit, lawyer, settlement, victims,
  survivors, columbia) and aggressively negate non-case traffic (medical publications,
  appointment-seeking, unrelated Haddens).
- Only converting NY search terms are "lawyer" terms → H1 and ad copy lead with "Abuse
  Lawyers", not "claims".
- The Columbia fund deadline has passed — copy leans on "missed the fund ≠ out of options"
  because that is the highest-anxiety question in this audience.

---

## Campaign 1: `KR — Hadden CSA`

- **Type:** Search only (no Display expansion, no search partners initially)
- **Geo:** United States (former patients are nationwide); bid-up observation on NY/NJ/CT metro
- **Budget:** suggest $60/day to start
- **Bidding:** Maximize Clicks with $15 max CPC ceiling → switch to Max Conversions once ≥15 conversions
- **Final URL:** `https://kravatroselaw.com/hadden/`
- **Tracking template (campaign level):**
  `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=kr_hadden&utm_term={keyword}&utm_content={creative}`

### Ad group A — Case intent (primary)
Phrase/exact:
- [robert hadden abuse]
- [dr hadden abuse]
- [robert hadden lawsuit]
- [hadden lawsuit]
- [robert hadden lawyer]
- [hadden abuse lawyer]
- [robert hadden settlement]
- [hadden settlement columbia]
- [robert hadden victims]
- "hadden survivors"
- "dr hadden columbia abuse"
- "hadden abuse lawsuit"

### Ad group B — Institution intent (lower bid)
- "columbia university obgyn abuse"
- "columbia gynecologist abuse lawsuit"
- "columbia obgyn abuse settlement"
- "newyork presbyterian obgyn abuse"
- "columbia doctor abuse lawyer"

### Negative keywords (campaign level) — CRITICAL
**"Hadden" collides with other public figures and with routine medical/academic traffic.**
- obituary, obituaries, funeral
- publications, research, pubmed, study, journal, citation
- reviews, ratings, healthgrades, zocdoc
- appointment, book appointment, office hours, accepting patients
- hadden clark, briton hadden, hadden park, haddenham (unrelated Haddens/places —
  add more from the search-terms report in week 1)
- admissions, tuition, columbia apply, columbia ranking (university-intent bleed on Ad group B)

### RSA (both ad groups; pin H1 pos 1)
Headlines (all ≤30 chars):
1. Dr. Hadden Abuse Lawyers *(pin 1)*
2. Were You a Patient of Hadden?
3. Confidential Free Case Review
4. Speak Directly to an Attorney
5. No Fee Unless We Recover
6. Missed the Fund? Ask Anyway
7. Time Limits Are Case-Specific
8. It May Not Be Too Late to File
9. Kravat & Rose PLLC
10. Abused During Medical Care?
11. 100% Confidential Consultation
12. Hundreds Have Come Forward

Descriptions (all ≤90 chars):
1. Missed the Columbia settlement fund deadline? Your options may not be over. Free review.
2. An attorney reviews every inquiry personally. No call centers. No fee unless we recover.
3. New York and NYC laws may allow claims for decades-old abuse. Get a case-specific review.
4. Confidential help for former Hadden patients. Kravat & Rose PLLC. Attorney Advertising.

---

## Conversion tracking

1. In Google Ads: create conversion actions
   - `KR Form Lead` — category Submit lead form, count One, 90-day click window → copy the
     conversion ID + label into `assets/site.js` (`awId`, `awFormLabel`).
   - `KR Phone Click` — category Phone call lead → `awCallLabel`.
   - Optional once the tracking number exists: `Calls from ads` (call extension) ≥60s.
2. In GA4: create a property (or add a stream to an existing one) for the new domain,
   mark `generate_lead` as a key event, link to the Ads account → `ga4Id` in `site.js`.
3. Verify with Tag Assistant + a `LEAD_DRY_RUN=1` preview submit **before** enabling campaigns
   (same never-live-submit-on-preview discipline as the NYC funnel).

## Bing (later)
The Bing account is already named **Kravat & Rose PLLC** (151614741). Once Google search-term
data comes in (~2 weeks), import the winning structure rather than launching blind — IL data
shows Bing CPRs run ~1.8x Google.

## Week-1 optimization loop
- Daily: search-terms report → harvest negatives (medical-review/appointment bleed and
  unrelated Haddens will be the main leak).
- Alert if CTR < 3% on Ad group A (perpetrator-name + intent should run well above that).
- Do not judge CPR before ~$1,500 spend; IL/NYC benchmarks: Mode A ~$1,500–1,700,
  ceiling ~$3,000–3,500 all-in per retained case.
