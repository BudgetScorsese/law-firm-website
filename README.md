# Kravat & Rose PLLC — case-funnel site (Horace Mann + St. George's)

Static site + one Vercel serverless function. No build step, no dependencies —
deployable to Vercel as-is.

```
index.html            Firm root page (links both investigations)
horace-mann/          Horace Mann School landing page   (campaign_group "NY Horace Mann")
st-georges/           St. George's School landing page  (campaign_group "RI St Georges")
assets/site.js        ONE config block: tracking IDs, phone number, lead capture
assets/styles.css     Shared styling
api/lead.js           POST /api/lead → email alert + optional pipeline webhook
ads/CAMPAIGNS.md      Full Google Ads launch spec (keywords, negatives, RSAs, tracking)
```

## Launch checklist

1. **Domain** — decide the domain (recommended: one neutral firm domain, e.g.
   `kravatroselaw.com`, with `/horace-mann/` and `/st-georges/` paths — avoids trademark
   exposure from putting a school's name in a domain). Replace `__DOMAIN__` in the three
   HTML files (canonical/OG tags).
2. **Firm identity** — replace `__FIRM_ADDRESS__` in the three footers with the firm's
   principal office address (required for attorney advertising).
3. **Vercel** — import this repo, add the domain, set env vars:
   - `RESEND_API_KEY` — from resend.com (verify the sending domain)
   - `LEAD_ALERT_TO` — defaults to robertrose417@gmail.com; comma-separate to add more
   - `LEAD_ALERT_FROM` — e.g. `Kravat & Rose Intake <leads@kravatroselaw.com>`
   - `LEAD_WEBHOOK_URL` — optional; point at the SPM lead webhook to keep the dashboard
     unified (payload carries `campaign_group`, `source_page`, `utm_*`, `gclid`,
     `device_category`, `instrument_position` — same schema as SPM_leads_live)
   - On **preview** deployments set `LEAD_DRY_RUN=1` so test submits never deliver
     (same discipline as the NYC funnel: never run a live qualified submit on preview).
4. **Phone number** — provision a tracking number (CallRail recommended; Windsor has a
   CallRail connector for reporting later). Put it in `assets/site.js`
   (`phoneE164`, `phoneDisplay`). Until then all phone CTAs auto-hide and the site runs
   form-only — safe to launch without it.
5. **Tracking IDs** — fill in `assets/site.js`: `ga4Id`, `awId`, `awFormLabel`,
   `awCallLabel`, optional `clarityId`. Setup steps in `ads/CAMPAIGNS.md`.
6. **Test** — on a preview deploy with `LEAD_DRY_RUN=1`: submit hero + bottom forms on
   both pages, confirm in function logs that payloads differ only by
   `instrument_position`, correct `source_page`/`campaign_group` on each, and gclid/utm
   passthrough works (append `?gclid=TEST&utm_source=google` to the URL first).
7. **Go live** — merge, then run ONE real submit on production, confirm the email alert
   arrives, then launch ads per `ads/CAMPAIGNS.md` (created paused → verify → enable).

## Compliance notes (read before launch)

- Both pages carry: "Attorney Advertising", prior-results disclaimer, no-attorney-client-
  relationship language, not-affiliated-with-the-school disclaimer, RAINN crisis line,
  and TCPA-style contact consent on every form.
- Every factual claim about the schools is hedged to publicly reported sources and cited
  on-page. No individuals are named. Keep it that way.
- St. George's is in Rhode Island — confirm admission/local-counsel arrangements before
  signing RI cases (footer already carries the associated-local-counsel line).
- These pages are intentionally **separate** from the SSS-attributed nycabuseclaims.com
  property and its scope rules. Do not cross-link the two properties.
