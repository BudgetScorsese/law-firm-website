/* Vercel serverless function: POST /api/lead
 *
 * Delivery targets (all controlled by environment variables — see README.md):
 *   RESEND_API_KEY   — Resend key; enables instant email alerts
 *   LEAD_ALERT_TO    — comma-separated recipients (default robertrose417@gmail.com)
 *   LEAD_ALERT_FROM  — verified sender, e.g. "Kravat & Rose Intake <leads@yourdomain.com>"
 *   LEAD_WEBHOOK_URL — optional; full lead JSON is POSTed here (SPM pipeline webhook)
 *   LEAD_DRY_RUN     — set to "1" on preview deploys: log only, never deliver
 */

const REQUIRED = ["name"];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "method_not_allowed" });
  }

  let lead = req.body;
  if (typeof lead === "string") {
    try { lead = JSON.parse(lead); } catch { lead = null; }
  }
  if (!lead || typeof lead !== "object") {
    return res.status(400).json({ success: false, error: "bad_payload" });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success, deliver nothing.
  if (lead.company) return res.status(200).json({ success: true });

  for (const k of REQUIRED) {
    if (!lead[k]) return res.status(400).json({ success: false, error: "missing_" + k });
  }
  if (!lead.phone && !lead.email) {
    return res.status(400).json({ success: false, error: "missing_contact" });
  }

  const record = {
    ...lead,
    received_at: new Date().toISOString(),
    ip: (req.headers["x-forwarded-for"] || "").split(",")[0].trim(),
    user_agent: req.headers["user-agent"] || ""
  };

  if (process.env.LEAD_DRY_RUN === "1") {
    console.log("LEAD_DRY_RUN payload:", JSON.stringify(record));
    return res.status(200).json({ success: true, delivered: { dry_run: true } });
  }

  const delivered = { email: false, webhook: false };
  const problems = [];

  // --- email alert ---------------------------------------------------------
  if (process.env.RESEND_API_KEY) {
    try {
      const to = (process.env.LEAD_ALERT_TO || "robertrose417@gmail.com")
        .split(",").map(s => s.trim()).filter(Boolean);
      const from = process.env.LEAD_ALERT_FROM || "Kravat & Rose Intake <onboarding@resend.dev>";
      const subject = `NEW LEAD — ${record.campaign_group || "Unknown campaign"} — ${record.name}`;
      const rows = Object.entries(record)
        .filter(([, v]) => v !== "" && v != null)
        .map(([k, v]) => `<tr><td style="padding:4px 10px;color:#666;white-space:nowrap">${escapeHtml(k)}</td>` +
                         `<td style="padding:4px 10px"><b>${escapeHtml(String(v))}</b></td></tr>`)
        .join("");
      const html =
        `<h2 style="font-family:Georgia,serif">New intake lead — ${escapeHtml(record.campaign_group || "")}</h2>` +
        `<p style="font-family:Arial,sans-serif">Reply window matters — leads convert best inside the first hour.</p>` +
        `<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`;

      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ from, to, subject, html })
      });
      if (r.ok) delivered.email = true;
      else problems.push("email_status_" + r.status);
    } catch (e) {
      problems.push("email_error");
      console.error("lead email failed:", e);
    }
  }

  // --- pipeline webhook ----------------------------------------------------
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      if (r.ok) delivered.webhook = true;
      else problems.push("webhook_status_" + r.status);
    } catch (e) {
      problems.push("webhook_error");
      console.error("lead webhook failed:", e);
    }
  }

  const anyConfigured = Boolean(process.env.RESEND_API_KEY || process.env.LEAD_WEBHOOK_URL);
  const anyDelivered = delivered.email || delivered.webhook;

  // Always log the full record so no lead is ever lost even on delivery failure —
  // recoverable from Vercel function logs.
  console.log("LEAD_RECORD:", JSON.stringify(record), "delivered:", JSON.stringify(delivered), "problems:", problems.join(",") || "none");

  if (!anyConfigured) {
    // Misconfiguration: fail loudly so test submits during setup get noticed.
    return res.status(500).json({ success: false, error: "no_delivery_configured" });
  }
  if (!anyDelivered) {
    return res.status(502).json({ success: false, error: problems.join(",") || "delivery_failed" });
  }
  return res.status(200).json({ success: true, delivered });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
