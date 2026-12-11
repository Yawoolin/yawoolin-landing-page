// Google Apps Script web app URL that appends form submissions to the Google Sheet.
// Empty string = not connected yet: the form validates but tells the visitor it cannot accept yet.
// Setup: README.md, section "구글 시트 연결".
window.LANDING_CONFIG = {
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbz-Vr3fnzZm1oxhgZTvRuBbnRjUWCAaJ0Htklmn09taGqmAmSsGUbeohqgMhFgwfg6I/exec",
  // Google Tag Manager container ID, e.g. "GTM-ABC1234". Empty = GTM is not loaded;
  // dataLayer events are still pushed (harmless) so nothing else changes when the ID is added.
  gtmId: "",
};
