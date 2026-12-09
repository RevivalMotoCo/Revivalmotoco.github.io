const enquiryMailbox = "info@revivalmotoco.co.uk";

for (const form of document.querySelectorAll("form[data-email-subject]")) {
  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector("[data-email-status]");
  const copy = form.querySelector("[data-email-copy]");

  form.addEventListener("submit", event => {
    event.preventDefault();

    const lines = [];
    for (const [name, value] of new FormData(form)) {
      if (typeof value === "string" && value.trim()) {
        lines.push(name + ": " + value.trim());
      }
    }

    copy.value = lines.join("\r\n\r\n");
    copy.hidden = false;
    status.hidden = false;

    const subject = encodeURIComponent(form.dataset.emailSubject);
    const body = encodeURIComponent(copy.value);
    const draft = "mailto:" + enquiryMailbox + "?subject=" + subject + "&body=" + body;

    if (draft.length > 1800) {
      status.textContent = "Your details are ready to copy below. Use the email link above and paste them into your message.";
      return;
    }

    status.textContent = "Tap Send in your email app. If no draft opens, copy your details below and use the email link above.";
    window.location.href = draft;
  });

  submit.disabled = false;
}
