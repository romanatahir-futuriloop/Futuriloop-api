/* ==========================================================================
   Vercel Serverless Function: /api/live-audit
   Live HTML, performance & SEO trace for any public website URL
   ========================================================================== */

function normalizeTargetUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  let s = raw.trim();
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    if (!u.hostname || !u.hostname.includes(".")) return null;
    // Block SSRF to private / loopback hosts
    if (/^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\])/i.test(u.hostname)) {
      return null;
    }
    return u.href;
  } catch {
    return null;
  }
}

function decodeEntities(str) {
  return (str || "")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractContacts(html, host) {
  const emailSet = new Set();
  const junkEmailRe = /\.(png|jpe?g|gif|svg|webp|ico|css|js|woff2?|ttf|eot|mp4|pdf)$/i;
  const junkDomainRe = /(example\.com|sentry\.io|wixpress\.com|w3\.org|schema\.org|googletagmanager\.com|google\.com|cloudflare\.com)/i;
  const noReplyRe = /^(no-?reply|donotreply|mailer-daemon|postmaster|bounce)@/i;

  const addEmail = (raw) => {
    const e = decodeEntities(raw || "").replace(/^mailto:/i, "").split("?")[0].trim().toLowerCase();
    if (!e || e.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return;
    if (junkEmailRe.test(e) || junkDomainRe.test(e) || noReplyRe.test(e)) return;
    emailSet.add(e);
  };

  // 1. Prioritize mailto: links
  const mailtoMatches = html.match(/href\s*=\s*["']mailto:([^"'>\s]+)["']/gi) || [];
  for (const m of mailtoMatches) {
    const val = m.replace(/^href\s*=\s*["']mailto:/i, "").replace(/["']$/, "");
    addEmail(val);
  }

  // 2. Scan visible text (strip scripts/styles/tags)
  const visibleText = decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  );
  const textEmails = visibleText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
  for (const te of textEmails) addEmail(te);

  const hostBase = (host || "").replace(/^www\./i, "").toLowerCase();
  const detectedEmails = Array.from(emailSet)
    .sort((a, b) => {
      const aMatch = hostBase && a.endsWith("@" + hostBase) ? 0 : 1;
      const bMatch = hostBase && b.endsWith("@" + hostBase) ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 5);

  // Phone extraction: tel: links first, then visible text patterns
  const phoneSet = new Set();
  const addPhone = (raw) => {
    const cleaned = (raw || "").replace(/^tel:/i, "").trim();
    const digits = cleaned.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) return;
    if (/^(\d)\1+$/.test(digits)) return;
    if (/^(19|20)\d{6}$/.test(digits)) return;
    phoneSet.add(cleaned.replace(/\s+/g, " "));
  };

  const telMatches = html.match(/href\s*=\s*["']tel:([^"'>]+)["']/gi) || [];
  for (const t of telMatches) {
    const val = t.replace(/^href\s*=\s*["']tel:/i, "").replace(/["']$/, "");
    addPhone(val);
  }

  const textPhones = visibleText.match(/(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]?\d{3,4}[\s.-]?\d{3,4}/g) || [];
  for (const tp of textPhones) {
    if (tp.length >= 9 && tp.length <= 22) addPhone(tp);
  }

  const detectedPhones = Array.from(phoneSet).slice(0, 5);
  return {
    detectedEmail: detectedEmails[0] || "",
    detectedEmails,
    detectedPhone: detectedPhones[0] || "",
    detectedPhones
  };
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();

  const targetUrl = normalizeTargetUrl(req.query && req.query.url);
  if (!targetUrl) {
    return res.status(400).json({
      ok: false,
      error: "Please enter a valid public domain (e.g. stripe.com)."
    });
  }

  const startedAt = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const resp = await fetch(targetUrl, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9"
      }
    });
    clearTimeout(timeout);

    const html = await resp.text();
    const responseMs = Math.max(1, Date.now() - startedAt);
    const finalUrl = resp.url || targetUrl;
    const host = new URL(finalUrl).hostname.replace(/^www\./i, "");
    const htmlKb = Math.max(1, Math.round(Buffer.byteLength(html, "utf8") / 1024));

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decodeEntities(titleMatch[1]) : "";

    const metaDescMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
    const metaDesc = metaDescMatch ? decodeEntities(metaDescMatch[1]) : "";

    const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
    const hasSchema = /application\/ld\+json/i.test(html);
    const h1Count = (html.match(/<h1\b[^>]*>/gi) || []).length;
    const imgTags = html.match(/<img\b[^>]*>/gi) || [];
    const imgsMissingAlt = imgTags.filter((tag) => !/\balt\s*=\s*["'][^"']+["']/i.test(tag)).length;
    const blockingScripts = (html.match(/<script\b(?![^>]*(?:async|defer|type=["']application\/ld\+json["']))[^>]+src=/gi) || []).length;

    const facts = [
      `Server responded HTTP ${resp.status} in ${responseMs}ms (${htmlKb} KB raw HTML).`,
      title
        ? `Page <title> detected (${title.length} chars): "${title.slice(0, 62)}${title.length > 62 ? "…" : ""}".`
        : "Missing <title> tag — hurts Google & AI search visibility.",
      metaDesc
        ? `Meta description found (${metaDesc.length} chars).`
        : "Missing meta description — search engines auto-guess your snippet.",
      `Found ${h1Count} H1 heading(s), ${imgTags.length} image(s) (${imgsMissingAlt} missing alt text), and ${blockingScripts} render-blocking script(s).`,
      hasSchema ? "JSON-LD structured schema detected." : "No JSON-LD structured schema detected for Google Rich Results / AI Overviews."
    ];

    const fixes = [];
    if (responseMs > 800 || htmlKb > 180) {
      fixes.push(`Cut TTFB (${responseMs}ms) & trim ${htmlKb} KB payload via edge caching and asset compression.`);
    } else {
      fixes.push("Add edge caching, WebP/AVIF conversion, and critical CSS inlining for sub-second mobile LCP.");
    }
    if (!metaDesc || metaDesc.length < 70 || metaDesc.length > 165) {
      fixes.push("Write a conversion-focused 140–155 char meta description and optimize H1/title keyword alignment.");
    }
    if (!hasSchema) {
      fixes.push("Inject Organization, Service & FAQ JSON-LD schema so Google & AI assistants cite your brand.");
    }
    if (blockingScripts > 0) {
      fixes.push(`Defer or async ${blockingScripts} render-blocking script(s) to eliminate first-paint delay.`);
    }
    if (imgsMissingAlt > 0) {
      fixes.push(`Add descriptive alt text & lazy-loading to ${imgsMissingAlt} image(s) for SEO and accessibility.`);
    }
    if (!hasViewport) {
      fixes.push("Add a responsive mobile viewport meta tag and rebuild mobile above-the-fold CTA flow.");
    }
    if (fixes.length < 3) {
      fixes.push("Upgrade above-the-fold buyer CTA & lead routing so qualified visitors convert in under 60 seconds.");
    }

    const contacts = extractContacts(html, host);

    return res.status(200).json({
      ok: true,
      host,
      finalUrl,
      statusCode: resp.status,
      responseMs,
      htmlKb,
      title,
      detectedEmail: contacts.detectedEmail,
      detectedEmails: contacts.detectedEmails,
      detectedPhone: contacts.detectedPhone,
      detectedPhones: contacts.detectedPhones,
      facts,
      fixes,
      fallbackShot: "https://s.wordpress.com/mshots/v1/" + encodeURIComponent(finalUrl) + "?w=1200"
    });
  } catch (err) {
    clearTimeout(timeout);
    return res.status(200).json({
      ok: false,
      error:
        err && err.name === "AbortError"
          ? "Target website timed out after 9 seconds."
          : "Could not reach this domain. Please check the URL and try again."
    });
  }
};
