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

function formatBrandName(host) {
  const base = String(host || "")
    .replace(/^www\./i, "")
    .split(".")[0]
    .replace(/[-_]+/g, " ")
    .trim();
  if (!base) return "there";
  return base.charAt(0).toUpperCase() + base.slice(1);
}

function buildVisitorEmailHtml(payload, usedExtractedContact) {
  const rawHost = payload.host || "your website";
  const host = escHtml(rawHost);
  const brand = escHtml(formatBrandName(rawHost));
  const finalUrl = escHtml(payload.finalUrl || ("https://" + (payload.host || "")));
  const statusCode = escHtml(payload.statusCode || 200);
  const responseMs = escHtml(payload.responseMs || "—");
  const htmlKb = escHtml(payload.htmlKb || "—");
  const facts = Array.isArray(payload.facts) ? payload.facts.slice(0, 6) : [];
  const fixes = Array.isArray(payload.fixes) ? payload.fixes.slice(0, 6) : [];

  const introLine = usedExtractedContact
    ? `Someone just ran a live check on <strong>${host}</strong> through Futuriloop. I took a quick look at what came back and spotted a few straightforward fixes that are probably leaving leads on the table — especially on mobile and Google search.`
    : `Thanks for running <strong>${host}</strong> through our live scanner! I pulled together what stood out under the hood — no agency fluff, just the handful of things that actually move the needle on speed, search visibility, and turning visitors into real inquiries.`;

  const factsHtml = facts
    .map(
      (f) =>
        `<li style="margin:0 0 9px 0;color:#334155;font-size:14.5px;line-height:1.58;">${escHtml(f)}</li>`
    )
    .join("");

  const fixesHtml = fixes
    .map(
      (fx) =>
        `<li style="margin:0 0 9px 0;color:#0B1F33;font-size:14.5px;line-height:1.58;"><strong>&#10003;</strong> ${escHtml(fx)}</li>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#F4F7FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0B1F33;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:18px;overflow:hidden;border:1px solid #E2E8F0;">
    <tr>
      <td style="background:#0B1F33;padding:26px 30px;">
        <div style="font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#C6F432;margin-bottom:6px;">Quick Note from Futuriloop</div>
        <h1 style="margin:0;font-size:22px;line-height:1.25;color:#FFFFFF;">A quick look at <span style="color:#C6F432;">${host}</span></h1>
        <p style="margin:8px 0 0 0;font-size:13px;color:#CBD5E1;">Checked live: <a href="${finalUrl}" style="color:#E8EEF4;text-decoration:underline;">${finalUrl}</a></p>
      </td>
    </tr>
    <tr>
      <td style="padding:26px 30px 10px 30px;">
        <p style="margin:0 0 12px 0;font-size:15.5px;line-height:1.6;color:#0B1F33;">Hi ${brand} team,</p>
        <p style="margin:0 0 18px 0;font-size:15px;line-height:1.62;color:#334155;">${introLine}</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;">
          <tr>
            <td style="padding:13px 14px;text-align:center;border-right:1px solid #E2E8F0;">
              <div style="font-size:10.5px;font-weight:700;color:#64748B;text-transform:uppercase;">Status</div>
              <div style="font-size:19px;font-weight:800;color:#0B1F33;margin-top:3px;">HTTP ${statusCode}</div>
            </td>
            <td style="padding:13px 14px;text-align:center;border-right:1px solid #E2E8F0;">
              <div style="font-size:10.5px;font-weight:700;color:#64748B;text-transform:uppercase;">Response</div>
              <div style="font-size:19px;font-weight:800;color:#0B1F33;margin-top:3px;">${responseMs} ms</div>
            </td>
            <td style="padding:13px 14px;text-align:center;">
              <div style="font-size:10.5px;font-weight:700;color:#64748B;text-transform:uppercase;">Page Weight</div>
              <div style="font-size:19px;font-weight:800;color:#0B1F33;margin-top:3px;">${htmlKb} KB</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 30px 8px 30px;">
        <h2 style="margin:0 0 10px 0;font-size:14.5px;font-weight:800;color:#0B1F33;">What stood out right away</h2>
        <ul style="margin:0;padding-left:18px;">${factsHtml}</ul>
      </td>
    </tr>
    <tr>
      <td style="padding:12px 30px 20px 30px;">
        <div style="background:#F7FEE7;border:1px solid #D9F99D;border-radius:14px;padding:18px 20px;">
          <h2 style="margin:0 0 10px 0;font-size:14.5px;font-weight:800;color:#0B1F33;">Where I&rsquo;d start first (quick wins)</h2>
          <ul style="margin:0;padding-left:16px;list-style:none;">${fixesHtml}</ul>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:4px 30px 26px 30px;">
        <p style="margin:0 0 16px 0;font-size:14.5px;line-height:1.62;color:#334155;">No pitch deck or hard sell — if it&rsquo;s helpful, just hit reply with <strong>&ldquo;send video&rdquo;</strong> and I&rsquo;ll record a quick 3-minute Loom walking through <strong>${host}</strong> myself.</p>
        <div style="text-align:left;">
          <a href="https://calendly.com/faizanbinnaeem/20min" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#C6F432;color:#0B1F33;font-size:14px;font-weight:800;text-decoration:none;">Grab a Quick 15-Min Walkthrough &rarr;</a>
          <a href="https://wa.me/923134633066?text=Hi%20Faizan%2C%20I%20saw%20the%20audit%20for%20${encodeURIComponent(rawHost)}" style="display:inline-block;margin-left:10px;padding:12px 18px;border-radius:999px;border:1px solid #CBD5E1;color:#0B1F33;font-size:13.5px;font-weight:700;text-decoration:none;">Message on WhatsApp</a>
        </div>
        <p style="margin:22px 0 0 0;font-size:14px;line-height:1.55;color:#0B1F33;">Best,<br><strong>Faizan Bin Naeem</strong><br><span style="color:#64748B;font-size:13px;">Founder &amp; CEO, Futuriloop &middot; Plug-In CTO &amp; Growth Team</span></p>
      </td>
    </tr>
    <tr>
      <td style="background:#F8FAFC;padding:14px 30px;border-top:1px solid #E2E8F0;text-align:center;font-size:11.5px;color:#64748B;">
        Futuriloop LLC &middot; <a href="https://futuriloop.com" style="color:#0B1F33;text-decoration:none;">futuriloop.com</a> &middot; <a href="mailto:support@futuriloop.com" style="color:#0B1F33;">support@futuriloop.com</a>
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

  const manualEmail = (payload.email || "").trim();
  const detectedEmail = (payload.detectedEmail || "").trim();
  const detectedPhone = (payload.detectedPhone || "").trim();
  const host = (payload.host || "").trim();
  const targetEmail = isValidEmail(manualEmail) ? manualEmail : (isValidEmail(detectedEmail) ? detectedEmail : "");
  const usedExtractedContact = !isValidEmail(manualEmail) && Boolean(targetEmail || detectedPhone);

  if (!host) {
    return res.status(400).json({ ok: false, error: "Please trace a website first before sending the report." });
  }
  if (!targetEmail && !detectedPhone) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address (no contact email or phone was found on this site)." });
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
    let sentEmailTo = "";
    let sentSmsTo = "";

    // 1. Send personalized audit report to visitor email OR extracted website email
    if (targetEmail) {
      const visitorHtml = buildVisitorEmailHtml(payload, usedExtractedContact);
      const subjectLine = usedExtractedContact
        ? `Quick look at ${host} — a few things I noticed`
        : `Your live breakdown for ${host} (plus a few quick wins)`;
      const visitorRes = await sendViaResend(apiKey, {
        from: fromEmail,
        to: [targetEmail],
        reply_to: leadNotifyEmail,
        subject: subjectLine,
        html: visitorHtml
      });

      if (!visitorRes.ok) {
        return res.status(502).json({
          ok: false,
          error: (visitorRes.data && visitorRes.data.message) || "Failed to send email via Resend."
        });
      }
      sentEmailTo = targetEmail;
    }

    // 2. Optional SMS outreach if Twilio env vars are configured and a phone number was found
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioFrom = process.env.TWILIO_FROM_NUMBER;
    if (twilioSid && twilioToken && twilioFrom && detectedPhone && !isValidEmail(manualEmail)) {
      try {
        const smsBody = `Hi ${host} team — Futuriloop ran a live audit of ${payload.finalUrl || host} (${payload.responseMs || "—"}ms). Top quick win: ${(payload.fixes && payload.fixes[0]) || "Speed & conversion optimization"}. Reply for your free 3-min video walkthrough.`;
        const form = new URLSearchParams({ To: detectedPhone, From: twilioFrom, Body: smsBody });
        const twRes = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`, {
          method: "POST",
          headers: {
            Authorization: "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64"),
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: form.toString()
        });
        if (twRes.ok) sentSmsTo = detectedPhone;
      } catch (_) {}
    }

    // 3. Send instant lead alert to Futuriloop team inbox (includes extracted email & phone)
    if (leadNotifyEmail && leadNotifyEmail.toLowerCase() !== targetEmail.toLowerCase()) {
      const contactLine = [
        manualEmail ? `Entered Email: ${escHtml(manualEmail)}` : "Entered Email: (none — auto-extracted)",
        detectedEmail ? `Website Email: ${escHtml(detectedEmail)}` : "",
        detectedPhone ? `Website Phone: ${escHtml(detectedPhone)}` : ""
      ].filter(Boolean).join("<br>");

      await sendViaResend(apiKey, {
        from: fromEmail,
        to: [leadNotifyEmail],
        reply_to: targetEmail || leadNotifyEmail,
        subject: `New Website Trace Lead: ${host} (${targetEmail || detectedPhone})`,
        html: `<p><strong>New Website Trace Lead${usedExtractedContact ? " (Auto-Extracted Contact)" : ""}</strong></p>
               <p>${contactLine}<br>
               <strong>Traced Domain:</strong> ${escHtml(payload.finalUrl || host)}<br>
               <strong>HTTP:</strong> ${escHtml(payload.statusCode)} · ${escHtml(payload.responseMs)}ms · ${escHtml(payload.htmlKb)}KB</p>
               <p><strong>Detected Gaps / Recommended Fixes:</strong></p>
               <ul>${(payload.fixes || []).map((f) => `<li>${escHtml(f)}</li>`).join("")}</ul>`
      }).catch(() => {});
    }

    const msg = sentEmailTo
      ? (usedExtractedContact
          ? `Personalized audit automatically sent to ${sentEmailTo} (found on ${host})!`
          : `Personalized audit report sent to ${sentEmailTo}!`)
      : (sentSmsTo
          ? `Personalized audit SMS sent to ${sentSmsTo} (found on ${host})!`
          : `Found phone ${detectedPhone} on ${host} — alerted Futuriloop team for outreach!`);

    return res.status(200).json({
      ok: true,
      autoExtracted: usedExtractedContact,
      sentEmailTo,
      sentSmsTo,
      detectedPhone,
      message: msg
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: "Unexpected error while sending email. Please try again."
    });
  }
};
