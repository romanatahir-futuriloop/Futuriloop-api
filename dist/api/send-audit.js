/* ==========================================================================
   Vercel Serverless Function: /api/send-audit
   Sends a personalized Website Trace & Audit Report to the visitor via Resend
   + sends an instant lead notification copy to Futuriloop's team inbox.
   ========================================================================== */

function escHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function buildVisitorEmailHtml(payload) {
  const host = escHtml(payload.host || "your website");
  const finalUrl = escHtml(payload.finalUrl || ("https://" + (payload.host || "")));
  const statusCode = escHtml(payload.statusCode || 200);
  const responseMs = escHtml(payload.responseMs || "—");
  const htmlKb = escHtml(payload.htmlKb || "—");
  const facts = Array.isArray(payload.facts) ? payload.facts.slice(0, 6) : [];
  const fixes = Array.isArray(payload.fixes) ? payload.fixes.slice(0, 6) : [];

  const factsHtml = facts
    .map(
      (f) =>
        `<li style="margin:0 0 8px 0;color:#334155;font-size:14px;line-height:1.55;">${escHtml(f)}</li>`
    )
    .join("");

  const fixesHtml = fixes
    .map(
      (fx) =>
        `<li style="margin:0 0 8px 0;color:#0B1F33;font-size:14px;line-height:1.55;"><strong>&#10003;</strong> ${escHtml(fx)}</li>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:18px;overflow:hidden;border:1px solid #E2E8F0;">
    <tr>
      <td style="background:#0B1F33;padding:28px 30px;">
        <div style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#C6F432;margin-bottom:8px;">FUTURILOOP LIVE WEBSITE TRACE</div>
        <h1 style="margin:0;font-size:24px;line-height:1.2;color:#FFFFFF;">Personalized Audit Report for <span style="color:#C6F432;">${host}</span></h1>
        <p style="margin:10px 0 0 0;font-size:13.5px;color:#CBD5E1;">Scanned URL: <a href="${finalUrl}" style="color:#E8EEF4;text-decoration:underline;">${finalUrl}</a></p>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 30px 10px 30px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;">
          <tr>
            <td style="padding:14px 16px;text-align:center;border-right:1px solid #E2E8F0;">
              <div style="font-size:11px;font-weight:700;color:#64748B;text-transform:uppercase;">HTTP Status</div>
              <div style="font-size:20px;font-weight:800;color:#0B1F33;margin-top:4px;">${statusCode}</div>
            </td>
            <td style="padding:14px 16px;text-align:center;border-right:1px solid #E2E8F0;">
              <div style="font-size:11px;font-weight:700;color:#64748B;text-transform:uppercase;">Response Time</div>
              <div style="font-size:20px;font-weight:800;color:#0B1F33;margin-top:4px;">${responseMs} ms</div>
            </td>
            <td style="padding:14px 16px;text-align:center;">
              <div style="font-size:11px;font-weight:700;color:#64748B;text-transform:uppercase;">HTML Weight</div>
              <div style="font-size:20px;font-weight:800;color:#0B1F33;margin-top:4px;">${htmlKb} KB</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 30px 8px 30px;">
        <h2 style="margin:0 0 10px 0;font-size:15px;font-weight:800;color:#0B1F33;text-transform:uppercase;letter-spacing:0.06em;">1. Live Measured Facts</h2>
        <ul style="margin:0;padding-left:18px;">${factsHtml}</ul>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 30px 22px 30px;">
        <div style="background:#F7FEE7;border:1px solid #D9F99D;border-radius:14px;padding:18px 20px;">
          <h2 style="margin:0 0 10px 0;font-size:15px;font-weight:800;color:#0B1F33;text-transform:uppercase;letter-spacing:0.06em;">2. Recommended Futuriloop Upgrades</h2>
          <ul style="margin:0;padding-left:18px;list-style:none;">${fixesHtml}</ul>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:0 30px 30px 30px;text-align:center;">
        <a href="https://calendly.com/faizanbinnaeem/20min" style="display:inline-block;padding:13px 26px;border-radius:999px;background:#C6F432;color:#0B1F33;font-size:14px;font-weight:800;text-decoration:none;">Book Your Free 15-Min Fix Walkthrough &rarr;</a>
        <p style="margin:14px 0 0 0;font-size:12px;color:#64748B;">Or simply reply to this email and our engineering team will send a custom 3-minute Loom video for <strong>${host}</strong>.</p>
      </td>
    </tr>
    <tr>
      <td style="background:#F8FAFC;padding:16px 30px;border-top:1px solid #E2E8F0;text-align:center;font-size:11.5px;color:#64748B;">
        Futuriloop LLC &middot; Your Plug-and-Play Tech Department &middot; <a href="mailto:support@futuriloop.com" style="color:#0B1F33;">support@futuriloop.com</a>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendViaResend(apiKey, body) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  let payload = req.body;
  if (typeof payload === "string") {
    try { payload = JSON.parse(payload); } catch { payload = {}; }
  }
  payload = payload || {};

  // Silent honeypot check against bots
  if (payload.hp) {
    return res.status(200).json({ ok: true, message: "Report sent!" });
  }

  const email = (payload.email || "").trim();
  const host = (payload.host || "").trim();

  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }
  if (!host) {
    return res.status(400).json({ ok: false, error: "Please trace a website first before sending the report." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Futuriloop Audits <audits@futuriloop.com>";
  const leadNotifyEmail = process.env.LEAD_NOTIFY_EMAIL || "support@futuriloop.com";

  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error: "Email service not configured yet. Add RESEND_API_KEY in Vercel Environment Variables."
    });
  }

  try {
    // 1. Send personalized audit report to visitor
    const visitorHtml = buildVisitorEmailHtml(payload);
    const visitorRes = await sendViaResend(apiKey, {
      from: fromEmail,
      to: [email],
      reply_to: leadNotifyEmail,
      subject: `Your Website Audit for ${host} — Live Findings & Quick Wins`,
      html: visitorHtml
    });

    if (!visitorRes.ok) {
      return res.status(502).json({
        ok: false,
        error: (visitorRes.data && visitorRes.data.message) || "Failed to send email via Resend."
      });
    }

    // 2. Send instant lead alert to Futuriloop team inbox (non-blocking if same address)
    if (leadNotifyEmail && leadNotifyEmail.toLowerCase() !== email.toLowerCase()) {
      await sendViaResend(apiKey, {
        from: fromEmail,
        to: [leadNotifyEmail],
        reply_to: email,
        subject: `New Website Trace Lead: ${host} (${email})`,
        html: `<p><strong>New Website Trace Lead</strong></p>
               <p><strong>Visitor Email:</strong> ${escHtml(email)}<br>
               <strong>Traced Domain:</strong> ${escHtml(payload.finalUrl || host)}<br>
               <strong>HTTP:</strong> ${escHtml(payload.statusCode)} · ${escHtml(payload.responseMs)}ms · ${escHtml(payload.htmlKb)}KB</p>
               <p><strong>Detected Gaps / Recommended Fixes:</strong></p>
               <ul>${(payload.fixes || []).map((f) => `<li>${escHtml(f)}</li>`).join("")}</ul>`
      }).catch(() => {});
    }

    return res.status(200).json({
      ok: true,
      message: `Personalized audit report sent to ${email}!`
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: "Unexpected error while sending email. Please try again."
    });
  }
};
