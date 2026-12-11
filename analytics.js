// dataLayer + Google Tag Manager loader. Loaded in <head> right after config.js.
// Events pushed by the page (never include name/phone — ad platforms forbid PII):
//   cta_click      { cta_location }  a "1:1 맞춤 제안받기" link to #apply was clicked
//   generate_lead  { form_id }       the Apps Script endpoint confirmed the row was saved (script.js)
(() => {
  window.dataLayer = window.dataLayer || [];
  const gtmId = (window.LANDING_CONFIG || {}).gtmId;

  if (gtmId) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gtmId);
    document.head.appendChild(s);
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href="#apply"]');
    if (!a) return;
    let where;
    if (a.id === "entryPromoCta") where = "entry_popup";
    else if (a.classList.contains("header-apply")) where = "header";
    else if (a.classList.contains("mobile")) where = "mobile_header";
    // Region popups on the growth map, e.g. "gumiDialog".
    else where = (a.closest("[id]") || {}).id || "unknown";
    window.dataLayer.push({ event: "cta_click", cta_location: where });
  });
})();
