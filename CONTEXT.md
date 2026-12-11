# Context

Public marketing landing page for 야우린, aimed at clinics (병의원). Static files at the repo root,
served by GitHub Pages (legacy build from `main` /). Jekyll's default excludes dot-directories,
so `.claude/` and `.agents/` are not served.

- **Lead (상담 신청)**: a row in the leads Google Sheet, written by `apps-script/Code.gs` (a web app
  bound to that sheet). The page posts `x-www-form-urlencoded` to the URL in `config.js` — keep it a
  CORS simple request; Apps Script cannot answer preflight.
- The Apps Script URL is public by design. Validation, honeypot (`website`), and formula-injection
  escaping live server-side in `Code.gs`.
- **Tracking**: `analytics.js` (in `<head>`) creates `dataLayer`, loads GTM only when `config.js`
  `gtmId` is set, and pushes `cta_click`; `script.js` pushes `generate_lead` after the endpoint
  confirms the save. Event contract is in README.md. Never push name/phone to `dataLayer`.
