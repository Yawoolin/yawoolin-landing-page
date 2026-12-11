// Consultation form: posts to the Apps Script endpoint in config.js, which appends a row to the Google Sheet.
(() => {
  const form = document.getElementById("apply");
  const status = document.getElementById("status");
  const button = form.querySelector('button[type="submit"]');
  const endpoint = (window.LANDING_CONFIG || {}).sheetEndpoint;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!endpoint) {
      status.textContent = "현재 온라인 접수 준비 중입니다. 잠시 후 다시 시도해 주세요.";
      return;
    }

    const data = new FormData(form);
    // x-www-form-urlencoded is a CORS "simple request": no preflight, which Apps Script cannot answer.
    const body = new URLSearchParams({
      hospital: data.get("hospital") || "",
      name: data.get("name") || "",
      phone: data.get("phone") || "",
      privacy_consent: data.get("privacy_consent") || "",
      website: data.get("website") || "",
      page: location.href,
      referrer: document.referrer,
    });

    button.disabled = true;
    status.textContent = "접수 중입니다…";
    try {
      const res = await fetch(endpoint, { method: "POST", body });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "rejected");
      form.reset();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead", form_id: "apply" });
      status.textContent = "접수되었습니다. 담당자가 곧 연락드리겠습니다.";
    } catch (err) {
      console.error(err);
      status.textContent = "접수에 실패했습니다. 잠시 후 다시 시도해 주세요.";
    } finally {
      button.disabled = false;
    }
  });
})();

document
  .querySelectorAll("[data-contact]")
  .forEach((b) =>
    b.addEventListener(
      "click",
      () =>
        (document.getElementById("contactStatus").textContent =
          b.dataset.contact + " 연결 정보가 아직 등록되지 않았습니다."),
    ),
  );
