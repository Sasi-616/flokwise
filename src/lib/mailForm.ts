const SUPPORT_EMAIL = "support@flokwise.in";

/**
 * The site is served as static files, so there is no server to receive forms.
 * Submitting opens the visitor's email app with the message ready to send.
 */
export function mailForm(
  form: HTMLFormElement | null,
  subject: string,
  status: HTMLElement | null,
) {
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const body = [...new FormData(form)]
      .filter(([, value]) => typeof value === "string" && value.trim())
      .map(([key, value]) => {
        const label = key.charAt(0).toUpperCase() + key.slice(1);
        return `${label}: ${value}`;
      })
      .join("\n");

    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status?.classList.remove("hidden");
  });
}
