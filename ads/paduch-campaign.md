# Google Ads launch spec — Kravat & Rose (Dr. Darius Paduch)

Ready to execute via Windsor (`google_ads` account **LAW-ClergyClaim-Robert**, 203-817-1393)
as soon as budget and final URL are confirmed. Create everything **paused**, verify
conversion tracking with a test, then enable.

Design notes carried over from the existing operation's data:

- Same principle as the school campaigns: the perpetrator's name IS the case, so don't avoid
  it — **pair "paduch" with intent modifiers** (abuse, lawsuit, lawyer, settlement, victims,
  trial) and aggressively negate the non-case traffic. For a physician, the bleed is medical:
  his research publications, and appointment/review-site queries from patients of other
  urologists with similar searches.
- Only converting NY search terms are "lawyer" terms → H1 and ad copy lead with "Abuse
  Lawyers", not "claims".
- Audience is overwhelmingly male survivors; copy must not imply anything shame-inducing.
  Keep headlines neutral-clinical + confidentiality-forward.

---

## Campaign 1: `KR — Paduch CSA`

- **Type:** Search only (no Display expansion, no search partners initially)
- **Geo:** United States (former patients have scattered); bid-up observation on NY metro
  + Long Island (Nassau/Suffolk)
- **Budget:** suggest $50/day to start
- **Bidding:** Maximize Clicks with $15 max CPC ceiling → switch to Max Conversions once ≥15 conversions
- **Final URL:** `https://kravatroselaw.com/paduch/`
- **Tracking template (campaign level):**
  `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=kr_paduch&utm_term={keyword}&utm_content={creative}`

### Ad group A — Case intent (primary)
Phrase/exact:
- [darius paduch]
- [dr paduch]
- [paduch abuse]
- [darius paduch abuse]
- [dr paduch sexual abuse]
- [paduch lawsuit]
- [darius paduch lawsuit]
- [paduch abuse lawyer]
- [paduch settlement]
- [paduch victims]
- "darius paduch victims"
- "paduch abuse survivors"

### Ad group B — Trial/institution intent (lower bid)
- [darius paduch trial]
- [paduch trial]
- "paduch convicted"
- "darius paduch cornell"
- "paduch weill cornell abuse"
- "paduch northwell"
- "paduch northwell lawsuit"
- "cornell urologist abuse"
- "northwell urologist abuse"

### Negative keywords (campaign level) — CRITICAL
**Paduch published extensively as a urology researcher, and generic urology queries are
appointment-seekers, not survivors.**
- pubmed, google scholar, publication, publications, research, researchgate, study, journal,
  citation, cme, conference, abstract
- appointment, book appointment, urologist near me, reviews, ratings, healthgrades, zocdoc,
  vitals, npi, office, accepting patients, insurance accepted
- vasectomy, fertility clinic, infertility treatment (treatment-seeker intent — refine from
  the week-1 search-terms report before negating more medical terms)
- obituary

### RSA (both ad groups; pin H1 pos 1)
Headlines (all ≤30 chars):
1. Dr. Paduch Abuse Lawyers *(pin 1)*
2. Abused by Dr. Darius Paduch?
3. Confidential Free Case Review
4. Talk Directly With an Attorney
5. No Fee Unless We Recover
6. Time Limits Are Case-Specific
7. It May Not Be Too Late to File
8. Many Survivors Are Men & Boys
9. Kravat & Rose PLLC
10. 100% Confidential Consultation
11. Cornell & Northwell Patients
12. Pseudonym Filings Possible

Descriptions (all ≤90 chars):
1. Convicted in 2024 of abusing patients, per court records. Free, confidential case review.
2. An attorney personally reviews every inquiry. No call centers, no fee unless we recover.
3. His patients included boys and men. Coming forward is confidential. You set the pace.
4. Confidential case reviews for former patients. Kravat & Rose PLLC. Attorney Advertising.

---

## Conversion tracking

1. In Google Ads: create conversion actions
   - `KR Form Lead` — category Submit lead form, count One, 90-day click window → copy the
     conversion ID + label into `assets/site.js` (`awId`, `awFormLabel`).
   - `KR Phone Click` — category Phone call lead → `awCallLabel`.
   - Optional once the tracking number exists: `Calls from ads` (call extension) ≥60s.
2. In GA4: create a property (or add a stream to an existing one) for the new domain,
   mark `generate_lead` as a key event, link to the Ads account → `ga4Id` in `site.js`.
3. Verify with Tag Assistant + a `LEAD_DRY_RUN=1` preview submit **before** enabling the
   campaign (same never-live-submit-on-preview discipline as the NYC funnel).

## Week-1 optimization loop
- Daily: search-terms report → harvest negatives (research-paper and appointment/review
  bleed will be the main leak).
- Alert if CTR < 3% on Ad group A (perpetrator-name + intent should run well above that).
- Do not judge CPR before ~$1,500 spend; IL/NYC benchmarks: Mode A ~$1,500–1,700,
  ceiling ~$3,000–3,500 all-in per retained case.
