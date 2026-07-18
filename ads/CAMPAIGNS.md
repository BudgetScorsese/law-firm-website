# Google Ads launch spec — Kravat & Rose (Horace Mann + St. George's)

Ready to execute via Windsor (`google_ads` account **LAW-ClergyClaim-Robert**, 203-817-1393)
as soon as budgets and final URLs are confirmed. Create everything **paused**, verify
conversion tracking with a test, then enable.

Design notes carried over from the existing operation's data:

- IL lesson #12 says facility-name keywords muddy intent on *hub* campaigns — but these are
  single-institution campaigns where the school name IS the case. The fix is not avoiding the
  school name; it's **pairing the school name with intent modifiers** (abuse, lawsuit, lawyer,
  settlement) and aggressively negating the school's non-case traffic.
- Only converting NY search terms are "lawyer" terms → H1s and ad copy lead with "Sexual
  Abuse Lawyers", not "claims".

---

## Campaign 1: `KR — Horace Mann CSA`

- **Type:** Search only (no Display expansion, no search partners initially)
- **Geo:** United States (alumni are nationwide); bid-up observation on NY/NJ/CT metro
- **Budget:** suggest $60/day to start
- **Bidding:** Maximize Clicks with $15 max CPC ceiling → switch to Max Conversions once ≥15 conversions
- **Final URL:** `https://<domain>/horace-mann/`
- **Tracking template (campaign level):**
  `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=kr_horace_mann&utm_term={keyword}&utm_content={creative}`

### Ad group A — Case intent (primary)
Phrase/exact:
- [horace mann abuse]
- [horace mann sexual abuse]
- [horace mann school abuse]
- [horace mann abuse lawyer]
- [horace mann abuse lawsuit]
- [horace mann lawsuit]
- [horace mann settlement]
- [horace mann sexual abuse settlement]
- "horace mann school scandal"
- "horace mann abuse victims"
- "horace mann survivors"

### Ad group B — Article/era intent (lower bid)
- "horace mann prep school predators"
- "horace mann new york times abuse"
- "horace mann teacher abuse 1970s"
- "horace mann teacher abuse 1980s"

### Negative keywords (campaign level) — CRITICAL
**Horace Mann Educators Corporation is a large insurance company sharing the name.**
- insurance, auto insurance, car insurance, life insurance, annuity, retirement,
  agent, claims phone number, policy, login, payment, careers, jobs
- admissions, tuition, apply, application, ranking, uniform, calendar, employment
- basketball, football, baseball, schedule, score, athletics tickets
- horace mann elementary, horace mann middle school (other districts nationwide share the name —
  add more from the search-terms report in week 1)

### RSA (both ad groups; pin H1 pos 1)
Headlines:
1. Horace Mann Abuse Lawyers *(pin 1)*
2. Were You Abused at Horace Mann?
3. Confidential Free Case Review
4. Speak Directly With an Attorney
5. No Fee Unless We Recover
6. Time Limits Are Case-Specific
7. It May Not Be Too Late to File
8. Decades-Old Abuse May Qualify
9. Kravat & Rose PLLC
10. You Talk to a Lawyer, Not a Call Center
11. 100% Confidential Consultation
12. Former HM Students: Know Your Rights

Descriptions:
1. Decades of abuse at Horace Mann were documented by investigators. Find out where you stand — free and confidential.
2. An attorney personally reviews every inquiry. No call centers, no pressure, no fee unless we recover for you.
3. New York law has changed for survivors. Don't assume it's too late — get a case-specific time-limit review.
4. Confidential consultation for Horace Mann survivors nationwide. Kravat & Rose PLLC. Attorney Advertising.

---

## Campaign 2: `KR — St Georges RI CSA`

- **Type:** Search only
- **Geo:** United States; bid-up observation on RI/MA/CT/NY
- **Budget:** suggest $40/day to start (smaller alumni base than HM)
- **Bidding:** Maximize Clicks with $15 max CPC ceiling → Max Conversions at ≥15 conversions
- **Final URL:** `https://<domain>/st-georges/`
- **Tracking template:**
  `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=kr_st_georges&utm_term={keyword}&utm_content={creative}`

### Ad group A — Case intent (primary)
- [st george's school abuse]
- [st georges school abuse]
- [st george's school sexual abuse]
- [st georges school lawsuit]
- [st george's school settlement]
- [st georges school rhode island abuse]
- "st george's school scandal"
- "st georges middletown abuse"
- "st george's school survivors"

### Ad group B — Era/report intent (lower bid)
- "st george's school investigation report"
- "st georges boarding school abuse 1970s"
- "st georges boarding school abuse 1980s"

### Negative keywords (campaign level) — CRITICAL
**"St. George" collides with a Utah city, a Caribbean university, hospitals, and churches.**
- utah, st george utah
- university, st george's university, grenada, medical school, vet school
- hospital, st george's hospital, london
- church, parish, mass times, orthodox
- admissions, tuition, apply, ranking, uniform, jobs, careers, dragons (mascot merch),
  hockey, sailing schedule

### RSA (both ad groups; pin H1 pos 1)
Headlines:
1. St. George's School Abuse Lawyers *(pin 1)*
2. Abused at St. George's in RI?
3. Confidential Free Case Review
4. Speak Directly With an Attorney
5. No Fee Unless We Recover
6. RI Extended Abuse Time Limits
7. Many Can File Until Age 53
8. 1970s–80s Abuse May Still Qualify
9. Kravat & Rose PLLC
10. You Talk to a Lawyer, Not a Call Center
11. We Work With Survivors Nationwide
12. It's Not Too Late to Ask

Descriptions:
1. The school's own 2016 investigation reported more than 60 survivors. Find out where you stand — free and confidential.
2. Rhode Island extended its time limits for child sexual abuse claims. Get a case-specific review from an attorney.
3. An attorney personally reviews every inquiry. No call centers, no pressure, no fee unless we recover for you.
4. Confidential consultation for St. George's survivors nationwide. Kravat & Rose PLLC. Attorney Advertising.

---

## Conversion tracking (both campaigns)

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
- Daily: search-terms report → harvest negatives (insurance/admissions bleed will be the main leak).
- Alert if CTR < 3% on Ad group A (school-name + intent should run well above that).
- Do not judge CPR before ~$1,500 spend per campaign; IL/NYC benchmarks: Mode A ~$1,500–1,700,
  ceiling ~$3,000–3,500 all-in per retained case.
