/* Kravat & Rose PLLC — shared site runtime
 * One file controls tracking IDs, phone, and lead capture for every page.
 * Fill in the config block below before launch (see README.md launch checklist).
 */
(function () {
  "use strict";

  // ---------------------------------------------------------------- config --
  var CONFIG = {
    // Analytics / conversion tracking (leave "" to disable that tag)
    ga4Id: "",          // e.g. "G-XXXXXXXXXX"
    awId: "",           // Google Ads account tag, e.g. "AW-XXXXXXXXXX"
    awFormLabel: "",    // conversion label for form submits, e.g. "AbCdEfGhIj"
    awCallLabel: "",    // conversion label for phone clicks
    clarityId: "",      // optional Microsoft Clarity project id

    // Intake phone — leave both "" until the tracking number is provisioned.
    // Phone CTAs stay hidden automatically while these are empty, so the
    // site is safe to launch form-only and add the number later.
    phoneE164: "",      // e.g. "+16465550100"
    phoneDisplay: ""    // e.g. "(646) 555-0100"
  };
  window.KR_CONFIG = CONFIG;

  // ----------------------------------------------------------- attribution --
  // Mirrors the SPM_leads_live.csv schema: utm_*, gclid, fbclid,
  // device_category, source_page, campaign_group, instrument_position.
  var ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];

  function readParams() {
    var out = {};
    var qs = new URLSearchParams(window.location.search);
    ATTR_KEYS.forEach(function (k) {
      var v = qs.get(k);
      if (v) out[k] = v;
    });
    return out;
  }

  function storedAttribution() {
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("kr_attr") || "{}"); } catch (e) { /* ignore */ }
    var fresh = readParams();
    var merged = Object.assign({}, saved, fresh);
    try { sessionStorage.setItem("kr_attr", JSON.stringify(merged)); } catch (e) { /* ignore */ }
    return merged;
  }

  function deviceCategory() {
    var ua = navigator.userAgent;
    if (/tablet|ipad/i.test(ua)) return "tablet";
    if (/mobi|android|iphone/i.test(ua)) return "mobile";
    return "desktop";
  }

  var ATTR = storedAttribution();

  // ------------------------------------------------------------------ tags --
  function loadGtag() {
    var first = CONFIG.ga4Id || CONFIG.awId;
    if (!first) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + first;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    if (CONFIG.ga4Id) window.gtag("config", CONFIG.ga4Id);
    if (CONFIG.awId) window.gtag("config", CONFIG.awId);
  }

  function loadClarity() {
    if (!CONFIG.clarityId) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CONFIG.clarityId);
  }

  function fireConversion(label, extra) {
    if (!window.gtag) return;
    if (CONFIG.ga4Id) window.gtag("event", extra && extra.ga4Event || "generate_lead", extra || {});
    if (CONFIG.awId && label) {
      window.gtag("event", "conversion", { send_to: CONFIG.awId + "/" + label });
    }
  }

  // ----------------------------------------------------------------- phone --
  function wirePhone() {
    var blocks = document.querySelectorAll("[data-kr-phone-block]");
    if (!CONFIG.phoneE164) {
      blocks.forEach(function (el) { el.hidden = true; });
      return;
    }
    blocks.forEach(function (el) { el.hidden = false; });
    document.querySelectorAll("[data-kr-phone-link]").forEach(function (a) {
      a.href = "tel:" + CONFIG.phoneE164;
      a.addEventListener("click", function () {
        fireConversion(CONFIG.awCallLabel, { ga4Event: "phone_click" });
      });
    });
    document.querySelectorAll("[data-kr-phone-text]").forEach(function (el) {
      el.textContent = CONFIG.phoneDisplay || CONFIG.phoneE164;
    });
  }

  // ----------------------------------------------------------------- forms --
  function wireForms() {
    document.querySelectorAll("form[data-kr-lead]").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var btn = form.querySelector("button[type=submit]");
        var errEl = form.querySelector(".form-error");
        if (errEl) errEl.style.display = "none";

        var data = {};
        new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });

        if (!data.name || !(data.phone || data.email)) {
          if (errEl) {
            errEl.textContent = "Please include your name and a phone number or email so we can reach you.";
            errEl.style.display = "block";
          }
          return;
        }

        var payload = Object.assign({}, ATTR, data, {
          event_type: "Form",
          campaign_group: form.dataset.campaignGroup || "",
          source_page: form.dataset.sourcePage || "",
          instrument_position: form.dataset.instrumentPosition || "",
          device_category: deviceCategory(),
          page_url: window.location.href.split("#")[0],
          consent_text: (form.querySelector(".consent") || {}).textContent || "",
          submitted_at: new Date().toISOString()
        });

        if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…"; }

        fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (resp) {
            if (resp && resp.success) {
              var card = form.closest(".lead-card") || form.parentElement;
              form.style.display = "none";
              var thanks = card && card.querySelector(".thanks");
              if (thanks) thanks.style.display = "block";
              fireConversion(CONFIG.awFormLabel, {
                ga4Event: "generate_lead",
                source_page: payload.source_page,
                instrument_position: payload.instrument_position
              });
            } else {
              throw new Error((resp && resp.error) || "send_failed");
            }
          })
          .catch(function () {
            if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Submit"; }
            if (errEl) {
              errEl.textContent = "Something went wrong sending your information. Please try again" +
                (CONFIG.phoneDisplay ? " or call us at " + CONFIG.phoneDisplay + "." : ".");
              errEl.style.display = "block";
            }
          });
      });
    });
  }

  // ------------------------------------------------------------------ init --
  document.addEventListener("DOMContentLoaded", function () {
    loadGtag();
    loadClarity();
    wirePhone();
    wireForms();
    var y = document.querySelector("[data-kr-year]");
    if (y) y.textContent = String(new Date().getFullYear());
  });
})();
