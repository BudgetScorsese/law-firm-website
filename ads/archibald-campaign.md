# Google Ads launch spec — Kravat & Rose (Archibald / Rockefeller)

Ready to execute via Windsor (`google_ads` account **LAW-ClergyClaim-Robert**, 203-817-1393)
as soon as budget and final URL are confirmed. Create everything **paused**, verify
conversion tracking with a test, then enable.

Design notes:

- Same single-institution logic as HM/St. George's: the doctor's and hospital's names ARE the
  case, so pair `archibald` / `rockefeller` with **intent modifiers** (abuse, lawsuit, lawyer,
  settlement, victims, growth study) and aggressively negate non-case traffic.
- Audience is older (men in their 50s–80s) and smaller than the school campaigns — start at a
  lower budget and expect lower volume but high intent.
- **Compliance:** Archibald died in 2007 and was **never criminally charged or convicted**.
  No ad copy, keyword, or extension may state or imply a conviction or criminal finding —
  copy attributes everything to the university's acknowledgment ("The university acknowledged
  misconduct") or stays neutral ("Seen by Dr. Archibald?").

---

## Campaign: `KR — Archibald CSA`

- **Type:** Search only (no Display expansion, no search partners initially)
- **Geo:** United States (former patients are dispersed nationwide); bid-up observation on
  NY metro (NY/NJ/CT)
- **Budget:** suggest $30/day to start (older, smaller audience than HM/St. George's)
- **Bidding:** Maximize Clicks with $15 max CPC ceiling → switch to Max Conversions once ≥15 conversions
- **Final URL:** `https://kravatroselaw.com/archibald/`
- **Tracking template (campaign level):**
  `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=kr_archibald&utm_term={keyword}&utm_content={creative}`

### Ad group A — Case intent (primary)
Phrase/exact:
- [dr archibald abuse]
- [reginald archibald abuse]
- [archibald rockefeller abuse]
- [archibald abuse lawyer]
- [archibald abuse lawsuit]
- [rockefeller university abuse]
- [rockefeller hospital abuse]
- [rockefeller university abuse lawyer]
- [rockefeller university abuse lawsuit]
- [rockefeller university settlement]
- "reginald archibald victims"
- "archibald abuse victims"
- "rockefeller abuse survivors"

### Ad group B — Growth-study / era intent (lower bid)
- "rockefeller growth study abuse"
- "rockefeller university growth study"
- "dr archibald growth study"
- "rockefeller hospital growth study 1960s"
- "rockefeller hospital growth study 1970s"
- "archibald pediatric endocrinologist rockefeller"

### Negative keywords (campaign level) — CRITICAL
**"Archibald" is a common surname/first name, and "Rockefeller" collides with the family,
foundation, and Midtown landmarks.**
- Unrelated Archibalds: archibald cox, archibald motley, archibald macleish, nate archibald,
  archibald motors, archibald's, cartoon, netflix
- Genealogy / name intent: genealogy, ancestry, family tree, surname, meaning, origin,
  baby name
- Obituary-only intent: obituary, funeral, grave, memorial, death notice
- Rockefeller non-case traffic: rockefeller center, rockefeller plaza, christmas tree,
  ice skating, tickets, tours, rockefeller foundation, rockefeller family, nelson rockefeller,
  john d rockefeller, david rockefeller
- University non-case traffic: admissions, phd, graduate program, postdoc, faculty, jobs,
  careers, tuition, ranking, campus (harvest more from the search-terms report in week 1)

### RSA (both ad groups; pin H1 pos 1)
**Never imply conviction in ad copy — attribute to the university's acknowledgment only.**

Headlines (all ≤30 chars):
1. Rockefeller Abuse Lawyers *(pin 1)*
2. Seen by Dr. Archibald?
3. Confidential Free Case Review
4. Talk Directly With an Attorney
5. No Fee Unless We Recover
6. Time Limits Are Case-Specific
7. Decades-Old Abuse May Qualify
8. Kravat & Rose PLLC
9. 100% Confidential Consultation
10. No Call Centers, No Pressure
11. 1950s-70s Patients May Qualify
12. It's Not Too Late to Ask

Descriptions (all ≤90 chars):
1. The university acknowledged misconduct by Dr. Archibald. Find out where you stand.
2. An attorney personally reviews every inquiry. No call centers, no fee unless we recover.
3. New York's survivors' laws have allowed decades-old claims. Get a free time-limit review.
4. Confidential consultation for Rockefeller patients nationwide. Attorney Advertising.

---

## Conversion tracking

Same setup as CAMPAIGNS.md (both existing campaigns):

1. In Google Ads: create conversion actions
   - `KR Form Lead` — category Submit lead form, count One, 90-day click window → copy the
     conversion ID + label into `assets/site.js` (`awId`, `awFormLabel`).
   - `KR Phone Click` — category Phone call lead → `awCallLabel`.
   - Optional once the tracking number exists: `Calls from ads` (call extension) ≥60s.
2. In GA4: use the existing property/stream for the domain, mark `generate_lead` as a key
   event, link to the Ads account → `ga4Id` in `site.js`.
3. Verify with Tag Assistant + a `LEAD_DRY_RUN=1` preview submit **before** enabling the
   campaign (same never-live-submit-on-preview discipline as the NYC funnel).

## Week-1 optimization loop
- Daily: search-terms report → harvest negatives (Rockefeller Center/family and genealogy
  bleed will be the main leaks).
- Alert if CTR < 3% on Ad group A (name + intent should run well above that).
- Do not judge CPR before ~$1,000 spend (lower budget than the school campaigns); expect
  slower data accumulation at $30/day.
