const enquiryMailbox = "info@revivalmotoco.co.uk";

for (const form of document.querySelectorAll("form[data-email-subject]")) {
  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector("[data-email-status]");
  const details = form.querySelector("[data-email-copy]");
  const actions = form.querySelector("[data-email-actions]");
  const openEmail = form.querySelector("[data-email-open]");
  const copy = form.querySelector("[data-email-copy-button]");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const lines = [];
    for (const [name, value] of new FormData(form)) {
      if (typeof value === "string" && value.trim()) {
        lines.push(name + ": " + value.trim());
      }
    }

    details.value = lines.join("\r\n\r\n");
    const recipient = "mailto:" + enquiryMailbox;
    const subject = encodeURIComponent(form.dataset.emailSubject);
    const draft = recipient + "?subject=" + subject + "&body=" + encodeURIComponent(details.value);
    openEmail.href = draft.length <= 1800 ? draft : recipient + "?subject=" + subject;
    status.textContent = draft.length <= 1800
      ? "Your details are ready. Open the draft and tap Send, or copy the details into your usual email app."
      : "Your details are ready to copy. Paste them into a new email to " + enquiryMailbox + ".";
    details.hidden = false;
    actions.hidden = false;
    status.hidden = false;
    openEmail.focus();
  });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(details.value);
      status.textContent = "Copied. Paste your details into an email to " + enquiryMailbox + ".";
    } catch {
      details.focus();
      details.select();
      status.textContent = "Your details are selected. Copy them and paste them into an email to " + enquiryMailbox + ".";
    }
  });

  submit.disabled = false;
}
