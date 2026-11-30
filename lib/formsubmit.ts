import { organization } from "@/lib/data/contact";

/*
 * Sends a form to OUAQT's inbox through FormSubmit, straight from the
 * visitor's browser. This is the path when the server has no mailer: the
 * same request from Vercel's servers is refused, so it runs client side,
 * which is how FormSubmit is meant to be used.
 *
 * Activation is tied to the page address FormSubmit sees, and the inbox was
 * activated for /en/contact. The referrer is set to that page on the current
 * host so every page and every language uses the same activation.
 *
 * FormSubmit takes the form at once but can wait a minute or more before it
 * answers (measured at 72 s on 30 Nov 2026). So the request is sent as a
 * plain form post with keepalive: a "simple" request needs no preflight,
 * and keepalive lets it finish even if the visitor leaves the page. The
 * caller decides how long to wait for the answer (see contact-form.tsx).
 */
export async function sendViaFormSubmit(fields: Record<string, string>): Promise<boolean> {
  try {
    const body = new URLSearchParams({
      _template: "table",
      _captcha: "false",
      _cc: organization.formCopy,
      ...fields,
    });
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(organization.formInbox)}`,
      {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        keepalive: true,
        referrer: `${window.location.origin}/en/contact`,
        referrerPolicy: "no-referrer-when-downgrade",
      }
    );
    // FormSubmit answers 200 even when it refuses; the body says which.
    const data = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
    const ok = response.ok && String(data?.success) === "true";
    // FormSubmit's own reason, for whoever opens the console after a failure.
    if (!ok) console.warn("FormSubmit refused the form:", response.status, data?.message ?? data);
    return ok;
  } catch (error) {
    console.warn("FormSubmit could not be reached:", error);
    return false;
  }
}
