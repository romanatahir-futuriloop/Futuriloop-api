# Futuriloop Website Deployment (Vercel + Resend)

This project is a static HTML/CSS/JavaScript website paired with Vercel Serverless API routes (`/api/live-audit` and `/api/send-audit`) for live website tracing and automated personalized audit emails.

## 1. Deploy to Vercel (Recommended — Free Tier)

1. Push this project folder to a GitHub repository.
2. Open [vercel.com](https://vercel.com) → **Add New Project** → import your repository.
3. Leave the **Root Directory** as `./` and **Framework Preset** as **Other** (Vercel automatically reads `vercel.json` and exposes `/api/live-audit.js` and `/api/send-audit.js`).
4. Add your custom domain (`futuriloop.com`) in **Project Settings → Domains**.

## 2. Enable Personalized Audit Emails with Resend (3,000 Free Emails/Month)

1. Create a free account at [resend.com](https://resend.com).
2. Go to **Domains → Add Domain** → add `futuriloop.com` and add the 2–3 DNS records (SPF / DKIM) in your domain registrar so emails land in the Primary Inbox.
3. Go to **API Keys → Create API Key** and copy your key (`re_...`).
4. In **Vercel → Project Settings → Environment Variables**, add:
   - `RESEND_API_KEY` = `re_xxxxxxxxxxxxx`
   - `RESEND_FROM_EMAIL` = `Futuriloop Audits <audits@futuriloop.com>`
   - `LEAD_NOTIFY_EMAIL` = `support@futuriloop.com`
5. Redeploy once so the environment variables take effect.

Now whenever a visitor traces their website and submits their email:
- They immediately receive a **Futuriloop-branded personalized audit email** with their measured HTTP speed, HTML weight, detected gaps, and recommended upgrades.
- Your team (`LEAD_NOTIFY_EMAIL`) simultaneously receives an **instant lead alert** with the visitor's email and scanned domain.

## 3. Local Preview

```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```

Then open `http://localhost:8080`.
