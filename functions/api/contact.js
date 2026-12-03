/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Stub endpoint. Accepts the contact form payload, validates it, and returns a
 * placeholder response. Email delivery (provider TBD — e.g. Resend via an API
 * token stored as a Pages secret) and spam protection (Turnstile) are to be
 * added once agreed. No secrets belong in this repo.
 */
export async function onRequestPost(context) {
  let payload;
  try {
    payload = await context.request.formData();
  } catch {
    return json({ ok: false, error: "Invalid form submission." }, 400);
  }

  const name = (payload.get("name") || "").toString().trim();
  const email = (payload.get("email") || "").toString().trim();
  const phone = (payload.get("phone") || "").toString().trim();
  const message = (payload.get("message") || "").toString().trim();

  if (!name || !email || !message) {
    return json({ ok: false, error: "Name, email, and message are required." }, 400);
  }

  // TODO: deliver to Melissa's inbox via chosen email provider; add Turnstile.
  return json({ ok: true, message: "Thanks — your message was received." });
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
