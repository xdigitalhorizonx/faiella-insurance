/**
 * Contact form endpoint — sends email via Resend (https://resend.com).
 *
 * On each submission:
 *   1. Notifies Daniel at CONTACT_TO_EMAIL (reply-to set to the visitor).
 *   2. Sends the visitor a "we received your message" confirmation.
 *
 * Requires the RESEND_API_KEY environment variable (Vercel project settings).
 * The sending domain (faiellainsurance.com) must be verified in Resend.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "daniel@faiellainsurance.com";
const FROM = "Daniel Faiella Insurance <noreply@faiellainsurance.com>";
const PHONE = "775-315-5572";

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function field(value, max) {
  return String(value || "").trim().slice(0, max);
}

function notifyEmail({ name, phone, email, interest, message }) {
  const rows = [
    ["Name", name],
    ["Phone", phone || "—"],
    ["Email", email],
    ["Interested in", interest || "—"],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#64748b;font-size:13px;text-transform:uppercase;letter-spacing:.06em;vertical-align:top">${label}</td>` +
        `<td style="padding:6px 0;color:#0f172a;font-size:15px">${esc(value)}</td></tr>`
    )
    .join("");

  const msgBlock = message
    ? `<p style="margin:18px 0 6px;color:#64748b;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Message</p>` +
      `<p style="margin:0;padding:14px;background:#f8fafc;border-radius:8px;color:#0f172a;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(message)}</p>`
    : "";

  return {
    from: FROM,
    to: [TO_EMAIL],
    reply_to: [email],
    subject: `New website message from ${name}`,
    html:
      `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px">` +
      `<h2 style="color:#1E3A5F;margin:0 0 4px">New message from your website</h2>` +
      `<p style="color:#64748b;margin:0 0 18px;font-size:14px">Someone filled out the contact form on faiellainsurance.com. Reply to this email to answer them directly.</p>` +
      `<table style="border-collapse:collapse">${rows}</table>` +
      msgBlock +
      `</div>`,
    text:
      `New message from faiellainsurance.com\n\n` +
      `Name: ${name}\nPhone: ${phone || "-"}\nEmail: ${email}\nInterested in: ${interest || "-"}\n\n` +
      (message ? `Message:\n${message}\n` : ""),
  };
}

function confirmationEmail({ name, email }) {
  const first = esc(name.split(" ")[0]);
  return {
    from: FROM,
    to: [email],
    subject: "We received your message — Daniel Faiella Insurance",
    html:
      `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px">` +
      `<h2 style="color:#1E3A5F;margin:0 0 12px">Thanks, ${first} — your message has been received.</h2>` +
      `<p style="color:#0f172a;font-size:15px;line-height:1.6;margin:0 0 12px">Daniel will personally review it and reach out shortly — usually the same day.</p>` +
      `<p style="color:#0f172a;font-size:15px;line-height:1.6;margin:0 0 18px">Need to talk sooner? Call <a href="tel:+17753155572" style="color:#1E3A5F;font-weight:bold">${PHONE}</a>.</p>` +
      `<p style="color:#64748b;font-size:13px;line-height:1.5;margin:0">Daniel Faiella · Insurance Advisors · Northern Nevada<br>` +
      `This is an automated confirmation from an unmonitored address — please don't reply to it.</p>` +
      `</div>`,
    text:
      `Thanks, ${name.split(" ")[0]} — your message has been received.\n\n` +
      `Daniel will personally review it and reach out shortly — usually the same day.\n` +
      `Need to talk sooner? Call ${PHONE}.\n\n` +
      `Daniel Faiella · Insurance Advisors · Northern Nevada\n` +
      `This is an automated confirmation from an unmonitored address — please don't reply to it.`,
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return res.status(500).json({ error: "Email service is not configured. Please call " + PHONE + "." });
  }

  const body = req.body || {};

  // Honeypot: hidden field real visitors never fill. Pretend success for bots.
  if (field(body.company, 200)) {
    return res.status(200).json({ ok: true });
  }

  const data = {
    name: field(body.name, 200),
    phone: field(body.phone, 50),
    email: field(body.email, 200),
    interest: field(body.interest, 100),
    message: field(body.message, 5000),
  };

  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return res.status(400).json({ error: "Please provide your name and a valid email address." });
  }

  const send = (payload) =>
    fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

  const notify = await send(notifyEmail(data));
  if (!notify.ok) {
    const detail = await notify.text().catch(() => "");
    console.error("Resend notification failed:", notify.status, detail);
    return res.status(502).json({ error: "We couldn't send your message. Please call " + PHONE + "." });
  }

  // Confirmation is best-effort: the lead already reached Daniel.
  const confirm = await send(confirmationEmail(data));
  if (!confirm.ok) {
    const detail = await confirm.text().catch(() => "");
    console.error("Resend confirmation failed:", confirm.status, detail);
  }

  return res.status(200).json({ ok: true });
};
