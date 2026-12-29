/* ==========================================================================
   Futuriloop Unified Hoop-Parity Navigation Bar (All 35 Pages)
   Exact Hoop Interactive top-bar order & all 5 rich dropdowns:
   Home | About | Services v | Industries v | Products v | Case Studies v | Partners | Company v | Get a Free Quote
   Core Top Industries: Industrial Distributors, B2B Software & SaaS, Freight & Logistics
   ========================================================================== */
(function () {
  "use strict";

  const SERVICES_DATA = {
    software: {
      ico: "<>",
      title: "Software & CTO Partner",
      desc: "We architect and ship 100% client-owned web, mobile, and SaaS platforms every Friday.",
      img: "assets/img/services/sv-saas.jpg?v=1",
      links: [
        ["Custom SaaS Platforms", "software-development.html"],
        ["Plug-In CTO Partner", "about.html#brand-story"],
        ["Web & Ecommerce Builds", "web-ecommerce.html"],
        ["iOS & Android Mobile Apps", "software-development.html"],
        ["API, CRM & DMS Sync", "dms-integrations.html"],
        ["Zero-Downtime Rebuilds", "playbook.html?id=live-saas-rescue-zero-downtime"],
        ["Dedicated Engineering", "software-development.html"],
        ["UI/UX & Design Systems", "branding-creative.html"]
      ]
    },
    ai: {
      ico: "⚡",
      title: "AI Engineering & Rescue",
      desc: "Sub-650ms voice agents, live DB guardrails, and 48-hour emergency AI & SaaS rescue sprints.",
      img: "assets/img/services/sv-llm.jpg?v=1",
      links: [
        ["Emergency AI & SaaS Rescue", "ai-solutions.html"],
        ["Realtime Voice Agents", "playbook.html?id=ai-voice-agent-rescue"],
        ["3CX & Twilio Bridges", "case-study.html?id=3cx-call-control-api-openai-realtime-agent"],
        ["LLM Pipelines & RAG", "ai-solutions.html"],
        ["Hallucination Guardrails", "ai-solutions.html"],
        ["AI Document Parsers", "case-study-ai-parser.html"],
        ["Instant AI Lead Routing", "truck-lead-routing.html"],
        ["Live App Takeovers", "case-study.html?id=beesapp-platform-system-rebuild"]
      ]
    },
    growth: {
      ico: "↗",
      title: "Digital Growth & SEO",
      desc: "Programmatic SEO, sub-second pages, paid acquisition, and <15s CRM lead attribution.",
      img: "assets/img/services/sv-seo.jpg?v=1",
      links: [
        ["Technical & Local SEO", "digital-marketing.html"],
        ["Programmatic Geo-Pages", "playbook.html?id=238-geo-pages-technical-seo"],
        ["Google & Meta Paid Ads", "digital-marketing.html"],
        ["Conversion & UX Sprints", "branding-creative.html"],
        ["Social Media & Content", "social-media.html"],
        ["Brand & Design Systems", "branding-creative.html"],
        ["CRM & Ad Attribution", "dms-integrations.html"],
        ["Explore All Services", "services.html"]
      ]
    }
  };

  const INDUSTRIES_DATA = {
    core: {
      ico: "∞",
      title: "Core Playbook Sectors",
      desc: "Our highest-proof engineering & AI rescue verticals: Industrial Distributors, B2B SaaS, Freight & Logistics, and Automotive.",
      img: "assets/img/cases/fastenal-cover-hq.svg?v=1",
      links: [
        ["Industrial Distributors", "industries.html#sector-industrial"],
        ["B2B Software & SaaS", "industries.html#sector-saas"],
        ["Freight & Logistics", "industries.html#sector-freight"],
        ["Automotive", "industries.html#sector-automotive"]
      ]
    },
    ops: {
      ico: "⚙",
      title: "Operations & Supply Chain",
      desc: "Live ERP/DMS sync, plant-to-warehouse automation, and transportation dispatch built for scale.",
      img: "assets/img/sectors/manufacturing-distribution.jpg?v=1",
      links: [
        ["Manufacturing & Distribution", "industries.html#sector-mfg"],
        ["Logistics & Transportation", "industries.html#sector-freight"],
        ["Automotive", "industries.html#sector-automotive"],
        ["Commercial Fleet & Dealers", "industries.html#sector-fleet"]
      ]
    },
    digital: {
      ico: "⚡",
      title: "AI, SaaS & Enterprise",
      desc: "Multi-tenant SaaS rebuilds, sub-500ms voice AI, and high-converting digital platforms.",
      img: "assets/img/cases/beesapp-cover-v2.webp?v=3",
      links: [
        ["B2B Software & SaaS", "industries.html#sector-saas"],
        ["Voice AI & Telecom", "industries.html#sector-telecom"],
        ["E-Commerce & Retail", "industries.html#sector-ecom"],
        ["Real Estate & PropTech", "industries.html#sector-proptech"]
      ]
    }
  };

  const COMPANY_PREVIEWS = {
    about: {
      ico: "∞",
      title: "About Futuriloop",
      desc: "Meet our New Mexico, USA LLC — your plug-in CTO partner & 48-hour AI rescue team.",
      img: "assets/img/sectors/forward-deployed-engineering.jpg"
    },
    audit: {
      ico: "⚡",
      title: "Free 3-Min Site Audit",
      desc: "Drop any domain for a live HTML speed, SEO & conversion scan + private video breakdown.",
      img: "assets/img/services/sv-seo.jpg?v=1"
    },
    blog: {
      ico: "✦",
      title: "Engineering Playbooks",
      desc: "Field-tested guides on zero-downtime SaaS rescue, AI voice agents, and technical SEO.",
      img: "assets/img/services/sv-llm.jpg?v=1"
    },
    partners: {
      ico: "↗",
      title: "Agency Partner Program",
      desc: "White-label CTO engineering & AI rescue under strict NDA — keep your client and margin.",
      img: "assets/img/services/sv-saas.jpg?v=1"
    },
    reviews: {
      ico: "★",
      title: "4.9★ Verified Reviews",
      desc: "Real client outcomes across Industrial Distributors, B2B SaaS, and Freight & Logistics.",
      img: "assets/img/cases/fastenal-cover-hq.svg?v=1"
    }
  };

  function injectStyles() {
    if (document.getElementById("flHoopUnifiedNavCss")) return;
    const style = document.createElement("style");
    style.id = "flHoopUnifiedNavCss";
    style.textContent = `
      .top-strip { display: none !important; }
      .fl-hnav-bar {
        position: sticky !important; top: 0 !important; z-index: 999 !important;
        height: 68px !important; margin: 0 !important; padding: 0 !important;
        display: flex !important; align-items: center !important;
        background: rgba(255, 255, 255, 0.90) !important;
        backdrop-filter: blur(18px) saturate(160%) !important; -webkit-backdrop-filter: blur(18px) saturate(160%) !important;
        border-bottom: 1px solid rgba(11, 31, 51, 0.07) !important;
        font-family: 'Onest', -apple-system, BlinkMacSystemFont, sans-serif !important;
        box-sizing: border-box !important;
        line-height: 1.2 !important;
        transition: background 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease !important;
      }
      .fl-hnav-bar.is-scrolled {
        background: rgba(255, 255, 255, 0.96) !important;
        border-bottom-color: rgba(198, 244, 50, 0.55) !important;
        box-shadow: 0 14px 36px -18px rgba(11, 31, 51, 0.22) !important;
      }
      .fl-hnav-progress {
        position: absolute; left: 0; bottom: 0; height: 2.5px; width: 0%;
        background: linear-gradient(90deg, #0B1F33 0%, #7BB400 55%, #C6F432 100%);
        border-radius: 0 999px 999px 0;
        pointer-events: none;
        transition: width 0.08s linear;
        z-index: 2;
      }
      .fl-hnav-bar *, .fl-hnav-bar *::before, .fl-hnav-bar *::after {
        box-sizing: border-box !important;
      }
      .fl-hnav-x {
        width: min(1280px, calc(100% - 32px)) !important;
        margin: 0 auto !important;
        display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 14px !important;
      }
      .fl-hnav-brand {
        display: inline-flex !important; align-items: center !important; flex: 0 0 auto !important;
        height: 40px !important; padding: 0 16px !important; border-radius: 999px !important;
        background: #FFFFFF !important; border: 1px solid rgba(11, 31, 51, 0.09) !important;
        box-shadow: 0 8px 22px -14px rgba(11, 31, 51, 0.22) !important;
        text-decoration: none !important;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.24s ease !important;
      }
      .fl-hnav-brand:hover {
        transform: translateY(-1px) scale(1.02);
        border-color: rgba(198, 244, 50, 0.85) !important;
        box-shadow: 0 12px 26px -14px rgba(11, 31, 51, 0.28) !important;
      }
      .fl-hnav-brand img { display: block !important; height: 22px !important; width: auto !important; }
      .fl-hnav-pill {
        display: inline-flex !important; align-items: center !important; gap: 2px !important;
        height: 44px !important; padding: 4px 8px !important; border-radius: 999px !important;
        background: rgba(255, 255, 255, 0.96) !important;
        border: 1px solid rgba(11, 31, 51, 0.09) !important;
        box-shadow: 0 12px 30px -16px rgba(11, 31, 51, 0.16) !important;
      }
      .fl-hnav-link, .fl-hnav-dd__trigger {
        display: inline-flex !important; align-items: center !important; gap: 5px !important;
        height: 34px !important; padding: 0 12px !important; border-radius: 999px !important;
        border: 0 !important; background: transparent !important;
        font-family: 'Onest', -apple-system, sans-serif !important;
        font-size: 13px !important; font-weight: 600 !important; line-height: 1 !important;
        color: #334155 !important; text-decoration: none !important; cursor: pointer !important;
        white-space: nowrap !important;
        transition: color 0.18s ease, background 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
      }
      .fl-hnav-link:hover, .fl-hnav-dd__trigger:hover, .fl-hnav-dd.is-open .fl-hnav-dd__trigger {
        color: #0B1F33 !important; background: #F1F5F9 !important; transform: translateY(-1px);
      }
      .fl-hnav-link.is-active, .fl-hnav-dd__trigger.is-active {
        color: #0B1F33 !important; font-weight: 800 !important;
      }
      .fl-hnav-link.is-active::before, .fl-hnav-dd__trigger.is-active::before {
        content: ""; width: 6px; height: 6px; border-radius: 50%;
        background: #0B1F33; box-shadow: 0 0 0 3px #C6F432; margin-right: 2px;
        animation: flNavDotPulse 2.4s ease-in-out infinite;
      }
      @keyframes flNavDotPulse {
        0%, 100% { box-shadow: 0 0 0 3px #C6F432; }
        50% { box-shadow: 0 0 0 5px rgba(198, 244, 50, 0.45); }
      }
      .fl-hnav-chev { width: 11px !important; height: 11px !important; transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1); flex: 0 0 auto; }
      .fl-hnav-dd { position: relative; display: inline-flex; align-items: center; }
      .fl-hnav-dd.is-open .fl-hnav-chev { transform: rotate(180deg); }

      .fl-hnav-cta {
        position: relative !important; overflow: hidden !important;
        display: inline-flex !important; align-items: center !important; gap: 7px !important; flex: 0 0 auto !important;
        height: 40px !important; padding: 0 18px !important; border-radius: 999px !important;
        background: linear-gradient(135deg, #D5FF4A 0%, #C6F432 100%) !important; color: #0B1F33 !important;
        font-family: 'Onest', -apple-system, sans-serif !important;
        font-size: 13px !important; font-weight: 800 !important; line-height: 1 !important;
        text-decoration: none !important; white-space: nowrap !important;
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease !important;
      }
      .fl-hnav-cta::after {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.65) 50%, transparent 80%);
        transform: translateX(-130%);
        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .fl-hnav-cta:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 26px -10px rgba(198, 244, 50, 0.85), 0 0 0 2px rgba(11, 31, 51, 0.08);
      }
      .fl-hnav-cta:hover::after {
        transform: translateX(130%);
      }

      /* Unified Popover Shell */
      .fl-hnav-pop {
        position: fixed; top: 70px; left: 50%;
        transform: translateX(-50%) translateY(-8px);
        background: #FFFFFF; border: 1px solid #DDE5EE;
        border-radius: 24px; padding: 16px;
        box-shadow: 0 34px 72px -24px rgba(11, 31, 51, 0.28);
        opacity: 0; visibility: hidden; pointer-events: none;
        transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s;
        z-index: 9995; text-align: left;
      }
      .fl-hnav-dd.is-open .fl-hnav-pop {
        opacity: 1; visibility: visible; pointer-events: auto;
        transform: translateX(-50%) translateY(0);
      }
      .fl-hnav-pop--wide { width: min(920px, calc(100vw - 32px)); }
      .fl-hnav-pop--ind  { width: min(820px, calc(100vw - 32px)); }
      .fl-hnav-pop--prod { width: min(760px, calc(100vw - 32px)); }
      .fl-hnav-pop--cs   { width: min(1020px, calc(100vw - 32px)); }
      .fl-hnav-pop--co   { width: min(760px, calc(100vw - 32px)); }

      /* 3-Zone Grid (Services & Industries) */
      .fl-hm-grid { display: grid; grid-template-columns: 224px minmax(0, 1fr) 244px; gap: 18px; align-items: stretch; }
      .fl-hm-rail { display: flex; flex-direction: column; gap: 6px; padding-right: 14px; border-right: 1px solid #EEF2F6; }
      .fl-hm-tab {
        width: 100%; display: flex; align-items: center; justify-content: space-between;
        gap: 8px; padding: 11px 14px; border-radius: 13px; border: 0;
        background: transparent; color: #334155; font-size: 13px; font-weight: 700;
        font-family: inherit; text-align: left; cursor: pointer;
        transition: background 0.16s, color 0.16s;
      }
      .fl-hm-tab:hover, .fl-hm-tab.is-active { background: #0B1F33; color: #FFFFFF; }
      .fl-hm-tab.is-active span:last-child { color: #C6F432; }
      .fl-hm-all {
        margin-top: auto; padding: 10px 14px; border-radius: 12px;
        background: #F8FAFC; color: #0B1F33; font-size: 12.5px; font-weight: 800;
        text-decoration: none; display: flex; align-items: center; justify-content: space-between;
      }
      .fl-hm-all:hover { background: #C6F432; }
      .fl-hm-links { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 14px; align-content: start; padding: 4px 0; }
      .fl-hm-links--1col { grid-template-columns: 1fr; }
      .fl-hm-links a {
        padding: 9px 11px; border-radius: 10px; font-size: 13px; font-weight: 600;
        color: #334155; text-decoration: none;
        transition: background 0.15s, color 0.15s, transform 0.15s;
      }
      .fl-hm-links a:hover { background: #F1F5F9; color: #0B1F33; transform: translateX(2px); }
      .fl-hm-preview {
        border-radius: 18px; background: #0B1F33;
        border: 1px solid rgba(198, 244, 50, 0.25); overflow: hidden;
        display: flex; flex-direction: column; color: #FFFFFF;
      }
      .fl-hm-preview img { width: 100%; height: 126px; object-fit: cover; display: block; }
      .fl-hm-preview__body { padding: 13px 14px; display: grid; gap: 6px; }
      .fl-hm-preview__top { display: flex; align-items: center; gap: 8px; }
      .fl-hm-preview__ico {
        width: 24px; height: 24px; border-radius: 7px; background: #C6F432; color: #0B1F33;
        display: inline-flex; align-items: center; justify-content: center;
        font-size: 12px; font-weight: 900; flex: 0 0 auto;
      }
      .fl-hm-preview__body strong { font-size: 13.5px; font-weight: 800; color: #FFFFFF; }
      .fl-hm-preview__body p { margin: 0; font-size: 12px; line-height: 1.5; color: #CBD5E1; }
      .fl-hm-cal-btn {
        margin-top: 6px; padding: 8px 12px; border-radius: 999px;
        background: #C6F432; color: #0B1F33 !important;
        font-size: 12px; font-weight: 800; text-decoration: none;
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }
      .fl-hm-cal-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 18px -8px rgba(198,244,50,0.8); }

      /* Products Popover (3 Cards like Hoop) */
      .fl-hp-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding: 0 4px; }
      .fl-hp-head span { font-size: 11.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #64748B; }
      .fl-hp-head a { font-size: 12.5px; font-weight: 800; color: #0B1F33; text-decoration: none; }
      .fl-hp-head a:hover { color: #3F6212; }
      .fl-hp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
      .fl-hp-card {
        border-radius: 16px; border: 1px solid #E2E8F0; overflow: hidden;
        text-decoration: none; color: #0B1F33; background: #F8FAFC;
        display: flex; flex-direction: column;
        transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
      }
      .fl-hp-card:hover { transform: translateY(-3px); border-color: #0B1F33; box-shadow: 0 16px 32px -18px rgba(11,31,51,0.28); }
      .fl-hp-card img { width: 100%; height: 118px; object-fit: cover; display: block; background: #0B1F33; }
      .fl-hp-card__body { padding: 12px 13px; display: grid; gap: 4px; }
      .fl-hp-card__body strong { font-size: 14px; font-weight: 800; }
      .fl-hp-card__body span { font-size: 12px; color: #52657A; }
      .fl-hp-card__pill { display: inline-block; width: fit-content; margin-top: 4px; padding: 3px 9px; border-radius: 999px; background: rgba(198,244,50,0.4); color: #0B1F33; font-size: 10.5px; font-weight: 800; }

      /* Case Studies 5-Card Strip (Exact Hoop /case-studies/ Popover) */
      .fl-hcs-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
      .fl-hcs-card {
        position: relative; border-radius: 16px; overflow: hidden; height: 158px;
        text-decoration: none; background: #0B1F33; border: 1px solid #E2E8F0;
        display: flex; flex-direction: column; justify-content: flex-end;
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .fl-hcs-card:hover { transform: translateY(-3px); box-shadow: 0 16px 32px -16px rgba(11,31,51,0.35); }
      .fl-hcs-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .fl-hcs-card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(7,21,37,0.08) 25%, rgba(7,21,37,0.92) 100%); }
      .fl-hcs-card__txt { position: relative; z-index: 2; padding: 12px; color: #FFFFFF; }
      .fl-hcs-card__txt span { display: block; font-size: 10px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: #C6F432; margin-bottom: 2px; }
      .fl-hcs-card__txt strong { font-size: 13px; font-weight: 800; line-height: 1.25; }
      .fl-hcs-all {
        border-radius: 16px; height: 158px; padding: 16px;
        background: #0B1F33; border: 1.5px solid #C6F432; color: #FFFFFF;
        text-decoration: none; display: flex; flex-direction: column; justify-content: space-between;
        transition: transform 0.2s, background 0.2s, color 0.2s;
      }
      .fl-hcs-all:hover { transform: translateY(-3px); background: #C6F432; color: #0B1F33; }
      .fl-hcs-all__ico { width: 34px; height: 34px; border-radius: 10px; background: #C6F432; color: #0B1F33; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 16px; }
      .fl-hcs-all:hover .fl-hcs-all__ico { background: #0B1F33; color: #C6F432; }
      .fl-hcs-all strong { font-size: 14px; font-weight: 900; }

      /* Company 3-Column Panel (Exact Hoop Company Popover) */
      .fl-hco-grid { display: grid; grid-template-columns: 1fr 1fr 240px; gap: 18px; }
      .fl-hco-col h5 { margin: 0 0 10px; font-size: 11px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase; color: #64748B; padding: 0 10px; }
      .fl-hco-col a {
        display: block; padding: 8px 10px; border-radius: 10px;
        font-size: 13px; font-weight: 700; color: #0B1F33; text-decoration: none;
        transition: background 0.15s, transform 0.15s;
      }
      .fl-hco-col a:hover { background: #F1F5F9; transform: translateX(2px); }

      /* Mobile Hamburger & Hoop-Style Floating Rounded Drawer */
      .fl-hnav-mobbtn {
        display: none; width: 44px; height: 44px; border-radius: 999px;
        border: 1px solid rgba(11,31,51,0.1); background: rgba(255,255,255,0.92); color: #0B1F33;
        align-items: center; justify-content: center; cursor: pointer;
        transition: transform 0.18s ease, background 0.18s ease;
      }
      .fl-hnav-mobbtn:active { transform: scale(0.94); }
      .fl-hnav-drawer {
        position: fixed; inset: 0; width: 100%; height: 100dvh; z-index: 10000;
        border-radius: 0;
        background: rgba(7, 21, 37, 0.98); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
        border: 0;
        box-shadow: none;
        padding: max(14px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom));
        display: none; flex-direction: column; gap: 6px;
        overflow-y: auto; overscroll-behavior: contain;
        transform-origin: top center;
      }
      .fl-hnav-drawer.is-open { display: flex; animation: flMobDrawerIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) both; }
      @keyframes flMobDrawerIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .fl-hnav-drawer__top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.08); flex-shrink: 0; }
      .fl-hnav-drawer__close { width: 44px; height: 44px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.06); color: #FFF; font-size: 20px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
      .fl-hnav-drawer__hero {
        padding: 11px 14px; border-radius: 14px; margin-bottom: 2px; flex-shrink: 0;
        background: linear-gradient(135deg, rgba(198,244,50,0.16) 0%, rgba(11,31,51,0.9) 65%);
        border: 1px solid rgba(198,244,50,0.28); color: #FFFFFF;
      }
      .fl-hnav-drawer__hero span { display: inline-block; font-size: 10px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: #C6F432; margin-bottom: 2px; }
      .fl-hnav-drawer__hero p { margin: 0; font-size: 13px; line-height: 1.35; color: #E2E8F0; font-weight: 600; }
      .fl-hnav-drawer a {
        padding: 10px 14px; border-radius: 12px; color: #FFFFFF; min-height: 44px;
        font-size: 15px; font-weight: 700; text-decoration: none; flex-shrink: 0;
        display: flex; align-items: center; justify-content: space-between;
        background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
        transition: background 0.18s ease, border-color 0.18s ease;
      }
      .fl-hnav-drawer a:active { background: rgba(198,244,50,0.18); border-color: rgba(198,244,50,0.45); }
      .fl-hnav-drawer__foot { margin-top: auto; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; gap: 8px; flex-shrink: 0; }
      .fl-hnav-drawer a.fl-mob-mail { justify-content: center; font-size: 13.5px; color: #CBD5E1; background: transparent; border-color: rgba(255,255,255,0.14); padding: 10px 14px; }
      .fl-hnav-drawer a.fl-mob-cta { background: #C6F432; color: #0B1F33; justify-content: center; font-weight: 900; min-height: 46px; border-radius: 999px; border-color: #C6F432; }

      @media (max-width: 1080px) {
        .fl-hnav-pill, .fl-hnav-cta { display: none !important; }
        .fl-hnav-mobbtn { display: inline-flex !important; }
      }
      @media (max-width: 767px) {
        .fl-hnav-bar {
          top: 10px !important;
          height: 56px !important;
          margin: 10px 14px 0 !important;
          border-radius: 999px !important;
          border: 1px solid rgba(11, 31, 51, 0.09) !important;
          background: rgba(255, 255, 255, 0.90) !important;
          box-shadow: 0 14px 34px -14px rgba(11, 31, 51, 0.24), 0 2px 6px rgba(11, 31, 51, 0.06) !important;
        }
        .fl-hnav-x {
          width: 100% !important;
          padding: 0 8px 0 14px !important;
        }
        .fl-hnav-brand {
          height: 36px !important;
          padding: 0 !important;
          background: transparent !important;
          border: 0 !important;
          box-shadow: none !important;
        }
        .fl-hnav-brand img { height: 21px !important; }
        .fl-hnav-mobbtn {
          border: 0 !important;
          background: rgba(11, 31, 51, 0.05) !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function currentPage() {
    const p = (window.location.pathname || "").toLowerCase().split("/").pop() || "index.html";
    if (p === "" || p === "index.html") return "home";
    if (p.includes("about")) return "about";
    if (p.includes("service") || p.includes("software-development") || p.includes("ai-solutions") || p.includes("digital-marketing") || p.includes("web-ecommerce") || p.includes("social-media") || p.includes("branding") || p.includes("dms-")) return "services";
    if (p.includes("industr")) return "industries";
    if (p.includes("product")) return "products";
    if (p.includes("case-stud")) return "cases";
    if (p.includes("partner")) return "partners";
    return "company";
  }

  function chevSvg() {
    return `<svg class="fl-hnav-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function buildHeader() {
    const active = currentPage();
    const header = document.createElement("header");
    header.className = "fl-hnav-bar";
    header.id = "flUnifiedHeader";
    header.innerHTML = `
      <div class="fl-hnav-x">
        <a class="fl-hnav-brand" href="index.html" aria-label="Futuriloop Home">
          <img src="assets/logo/futuriloop-wordmark-for-light-bg.svg?v=navy0b1f33" alt="Futuriloop" width="122" height="22">
        </a>

        <nav class="fl-hnav-pill" aria-label="Main navigation">
          <a class="fl-hnav-link${active === "home" ? " is-active" : ""}" href="index.html">Home</a>
          <a class="fl-hnav-link${active === "about" ? " is-active" : ""}" href="about.html">About</a>

          <!-- SERVICES DROPDOWN (Hybrid Link + 3-Zone Hover Mega-Menu) -->
          <div class="fl-hnav-dd" data-dd="services">
            <a class="fl-hnav-dd__trigger${active === "services" ? " is-active" : ""}" href="services.html"><span>Services</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--wide" role="region" aria-label="Services menu">
              <div class="fl-hm-grid">
                <div class="fl-hm-rail">
                  <button class="fl-hm-tab is-active" type="button" data-svc-tab="software"><span>Software &amp; CTO</span><span>&rsaquo;</span></button>
                  <button class="fl-hm-tab" type="button" data-svc-tab="ai"><span>AI &amp; App Rescue</span><span>&rsaquo;</span></button>
                  <button class="fl-hm-tab" type="button" data-svc-tab="growth"><span>Digital Growth &amp; SEO</span><span>&rsaquo;</span></button>
                  <a class="fl-hm-all" href="services.html"><span>All Services</span><span>&rarr;</span></a>
                </div>
                <div class="fl-hm-links" data-svc-links></div>
                <div class="fl-hm-preview" data-svc-preview>
                  <img src="assets/img/services/sv-saas.jpg?v=1" alt="">
                  <div class="fl-hm-preview__body">
                    <div class="fl-hm-preview__top"><span class="fl-hm-preview__ico">&lt;&gt;</span><strong>Software &amp; CTO Partner</strong></div>
                    <p>We architect and ship 100% client-owned web, mobile, and SaaS platforms every Friday.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- INDUSTRIES DROPDOWN (Top 3 Playbook Sectors First — Zero Healthcare / Law Firms) -->
          <div class="fl-hnav-dd" data-dd="industries">
            <a class="fl-hnav-dd__trigger${active === "industries" ? " is-active" : ""}" href="industries.html"><span>Industries</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--ind" role="region" aria-label="Industries menu">
              <div class="fl-hm-grid">
                <div class="fl-hm-rail">
                  <button class="fl-hm-tab is-active" type="button" data-ind-tab="core"><span>Core Playbook</span><span>&rsaquo;</span></button>
                  <button class="fl-hm-tab" type="button" data-ind-tab="ops"><span>Operations &amp; Supply</span><span>&rsaquo;</span></button>
                  <button class="fl-hm-tab" type="button" data-ind-tab="digital"><span>AI, SaaS &amp; Tech</span><span>&rsaquo;</span></button>
                  <a class="fl-hm-all" href="industries.html"><span>All Industries</span><span>&rarr;</span></a>
                </div>
                <div class="fl-hm-links fl-hm-links--1col" data-ind-links></div>
                <div class="fl-hm-preview" data-ind-preview>
                  <img src="assets/img/cases/fastenal-cover-hq.svg?v=1" alt="">
                  <div class="fl-hm-preview__body">
                    <div class="fl-hm-preview__top"><span class="fl-hm-preview__ico">&infin;</span><strong>Core Playbook Sectors</strong></div>
                    <p>Industrial Distributors, B2B Software &amp; SaaS, Freight &amp; Logistics, and Automotive.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- PRODUCTS DROPDOWN (3 Visual Flagship Cards) -->
          <div class="fl-hnav-dd" data-dd="products">
            <a class="fl-hnav-dd__trigger${active === "products" ? " is-active" : ""}" href="products.html"><span>Products</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--prod" role="region" aria-label="Products menu">
              <div class="fl-hp-head">
                <span>Flagship Platforms Built by Futuriloop</span>
                <a href="products.html">View All Products &rarr;</a>
              </div>
              <div class="fl-hp-grid">
                <a class="fl-hp-card" href="products.html#loopquote">
                  <img src="assets/img/cases/fastenal-cover-hq.svg?v=1" alt="LoopQuote ERP">
                  <div class="fl-hp-card__body">
                    <strong>LoopQuote ERP</strong>
                    <span>AI RFQ &amp; B2B Portal</span>
                    <span class="fl-hp-card__pill">Industrial Distributors</span>
                  </div>
                </a>
                <a class="fl-hp-card" href="products.html#beesapp">
                  <img src="assets/img/cases/beesapp-cover-v2.webp?v=3" alt="BeesApp Cloud SaaS">
                  <div class="fl-hp-card__body">
                    <strong>BeesApp Cloud</strong>
                    <span>Zero-Downtime SaaS Core</span>
                    <span class="fl-hp-card__pill">B2B Software &amp; SaaS</span>
                  </div>
                </a>
                <a class="fl-hp-card" href="products.html#apaale">
                  <img src="assets/img/cases/apaale-cover.webp?v=3" alt="Apaale Freight Suite">
                  <div class="fl-hp-card__body">
                    <strong>Apaale Dispatch</strong>
                    <span>Shipper + Driver GPS Suite</span>
                    <span class="fl-hp-card__pill">Freight &amp; Logistics</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <!-- CASE STUDIES DROPDOWN (Exact Hoop 5-Card Horizontal Strip) -->
          <div class="fl-hnav-dd" data-dd="cases">
            <a class="fl-hnav-dd__trigger${active === "cases" ? " is-active" : ""}" href="case-studies.html"><span>Case Studies</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--cs" role="region" aria-label="Case studies menu">
              <div class="fl-hcs-grid">
                <a class="fl-hcs-card" href="case-study.html?id=fastenal-digital-eprocurement-inventory">
                  <img src="assets/img/cases/fastenal-cover-hq.svg?v=1" alt="Fastenal">
                  <div class="fl-hcs-card__txt"><span>Industrial Distributors</span><strong>Fastenal ERP &amp; Portal</strong></div>
                </a>
                <a class="fl-hcs-card" href="case-study.html?id=beesapp-platform-system-rebuild">
                  <img src="assets/img/cases/beesapp-cover-v2.webp?v=3" alt="BeesApp">
                  <div class="fl-hcs-card__txt"><span>B2B Software &amp; SaaS</span><strong>BeesApp 4x API Rebuild</strong></div>
                </a>
                <a class="fl-hcs-card" href="case-study.html?id=apaale-freight-logistics-app">
                  <img src="assets/img/cases/apaale-cover.webp?v=3" alt="Apaale">
                  <div class="fl-hcs-card__txt"><span>Freight &amp; Logistics</span><strong>Apaale Driver &amp; Shipper</strong></div>
                </a>
                <a class="fl-hcs-card" href="case-study.html?id=motion-industries-mro-dispatch">
                  <img src="assets/img/cases/motion-cover-hq.svg?v=1" alt="Motion Industries">
                  <div class="fl-hcs-card__txt"><span>Industrial Distributors</span><strong>Motion Same-Day MRO</strong></div>
                </a>
                <a class="fl-hcs-all" href="case-studies.html">
                  <span class="fl-hcs-all__ico">&rarr;</span>
                  <strong>All 31 Case Studies</strong>
                </a>
              </div>
            </div>
          </div>

          <a class="fl-hnav-link${active === "partners" ? " is-active" : ""}" href="partners.html">Partners</a>

          <!-- COMPANY DROPDOWN (Exact Hoop 3-Column Panel) -->
          <div class="fl-hnav-dd" data-dd="company">
            <button class="fl-hnav-dd__trigger${active === "company" ? " is-active" : ""}" type="button" aria-expanded="false"><span>Company</span>${chevSvg()}</button>
            <div class="fl-hnav-pop fl-hnav-pop--co" role="region" aria-label="Company menu">
              <div class="fl-hco-grid">
                <div class="fl-hco-col">
                  <h5>Company</h5>
                  <a href="about.html" data-co-prev="about">About Futuriloop</a>
                  <a href="index.html#process" data-co-prev="audit">Free 3-Min Site Audit</a>
                  <a href="blog.html" data-co-prev="blog">Playbooks &amp; Guides</a>
                  <a href="partners.html" data-co-prev="partners">Partner Program</a>
                  <a href="index.html#testimonials" data-co-prev="reviews">4.9&#9733; Client Reviews</a>
                </div>
                <div class="fl-hco-col">
                  <h5>Get in Touch</h5>
                  <a href="https://calendly.com/faizanbinnaeem/20min" target="_blank" rel="noopener">Book a Free CTO Call (Calendly)</a>
                  <a href="contact.html">Contact Page</a>
                  <a href="https://wa.me/15752148079" target="_blank" rel="noopener">WhatsApp Direct</a>
                  <a href="mailto:support@futuriloop.com">support@futuriloop.com</a>
                </div>
                <div class="fl-hm-preview" data-co-preview>
                  <img src="assets/img/sectors/forward-deployed-engineering.jpg" alt="Futuriloop Engineering Team">
                  <div class="fl-hm-preview__body">
                    <div class="fl-hm-preview__top"><span class="fl-hm-preview__ico">&infin;</span><strong>About Futuriloop</strong></div>
                    <p>Meet our New Mexico, USA LLC &mdash; your plug-in CTO partner &amp; 48-hour AI rescue team.</p>
                    <a class="fl-hm-cal-btn" href="https://calendly.com/faizanbinnaeem/20min" target="_blank" rel="noopener">&#128197; Book 20-Min Call &rarr;</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <a class="fl-hnav-cta" href="index.html#contact">Get a Free Quote &rarr;</a>

        <button class="fl-hnav-mobbtn" type="button" id="flMobOpen" aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </div>
    `;

    // Wire Services tabs
    const svcLinks = header.querySelector("[data-svc-links]");
    const svcPrev = header.querySelector("[data-svc-preview]");
    const svcTabs = Array.from(header.querySelectorAll("[data-svc-tab]"));
    function renderSvc(k) {
      const d = SERVICES_DATA[k] || SERVICES_DATA.software;
      svcTabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-svc-tab") === k));
      svcLinks.innerHTML = d.links.map(([l, h]) => `<a href="${h}">${l}</a>`).join("");
      svcPrev.querySelector("img").src = d.img;
      svcPrev.querySelector(".fl-hm-preview__ico").textContent = d.ico;
      svcPrev.querySelector("strong").textContent = d.title;
      svcPrev.querySelector("p").textContent = d.desc;
    }
    renderSvc("software");
    svcTabs.forEach((t) => {
      t.addEventListener("mouseenter", () => renderSvc(t.getAttribute("data-svc-tab")));
      t.addEventListener("click", () => renderSvc(t.getAttribute("data-svc-tab")));
    });

    // Wire Industries tabs
    const indLinks = header.querySelector("[data-ind-links]");
    const indPrev = header.querySelector("[data-ind-preview]");
    const indTabs = Array.from(header.querySelectorAll("[data-ind-tab]"));
    function renderInd(k) {
      const d = INDUSTRIES_DATA[k] || INDUSTRIES_DATA.core;
      indTabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-ind-tab") === k));
      indLinks.innerHTML = d.links.map(([l, h]) => `<a href="${h}">${l}</a>`).join("");
      indPrev.querySelector("img").src = d.img;
      indPrev.querySelector(".fl-hm-preview__ico").textContent = d.ico;
      indPrev.querySelector("strong").textContent = d.title;
      indPrev.querySelector("p").textContent = d.desc;
    }
    renderInd("core");
    indTabs.forEach((t) => {
      t.addEventListener("mouseenter", () => renderInd(t.getAttribute("data-ind-tab")));
      t.addEventListener("click", () => renderInd(t.getAttribute("data-ind-tab")));
    });

    // Wire Company dynamic preview
    const coPrev = header.querySelector("[data-co-preview]");
    header.querySelectorAll("[data-co-prev]").forEach((a) => {
      a.addEventListener("mouseenter", () => {
        const d = COMPANY_PREVIEWS[a.getAttribute("data-co-prev")];
        if (!d) return;
        coPrev.querySelector("img").src = d.img;
        coPrev.querySelector(".fl-hm-preview__ico").textContent = d.ico;
        coPrev.querySelector("strong").textContent = d.title;
        coPrev.querySelector("p").textContent = d.desc;
      });
    });

    // Wire Hover & Click open/close for all 5 dropdowns
    const dds = Array.from(header.querySelectorAll(".fl-hnav-dd"));
    let closeTimers = new Map();
    function closeAll(except) {
      dds.forEach((d) => {
        if (d !== except) {
          d.classList.remove("is-open");
          const btn = d.querySelector("button.fl-hnav-dd__trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
    }
    dds.forEach((dd) => {
      const trig = dd.querySelector(".fl-hnav-dd__trigger");
      dd.addEventListener("mouseenter", () => {
        if (window.innerWidth <= 1080) return;
        if (closeTimers.has(dd)) { clearTimeout(closeTimers.get(dd)); closeTimers.delete(dd); }
        closeAll(dd);
        dd.classList.add("is-open");
        if (trig && trig.tagName === "BUTTON") trig.setAttribute("aria-expanded", "true");
      });
      dd.addEventListener("mouseleave", () => {
        if (window.innerWidth <= 1080) return;
        const t = setTimeout(() => {
          dd.classList.remove("is-open");
          if (trig && trig.tagName === "BUTTON") trig.setAttribute("aria-expanded", "false");
        }, 160);
        closeTimers.set(dd, t);
      });
      if (trig && trig.tagName === "BUTTON") {
        trig.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const willOpen = !dd.classList.contains("is-open");
          closeAll(dd);
          dd.classList.toggle("is-open", willOpen);
          trig.setAttribute("aria-expanded", willOpen ? "true" : "false");
        });
      }
    });

    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) closeAll(null);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll(null);
    });

    // Mobile drawer
    const drawer = document.createElement("div");
    drawer.className = "fl-hnav-drawer";
    drawer.innerHTML = `
      <div class="fl-hnav-drawer__top">
        <img src="assets/logo/futuriloop-wordmark-for-dark-bg.svg?v=navy0b1f33" alt="Futuriloop" height="24" onerror="this.style.display='none'">
        <button class="fl-hnav-drawer__close" type="button" aria-label="Close menu">&times;</button>
      </div>
      <div class="fl-hnav-drawer__hero">
        <span>Plug-In CTO &amp; AI Rescue</span>
        <p>From stalled app or idea to production revenue &mdash; under one US engineering partner.</p>
      </div>
      <a href="index.html"><span>Home</span><span>&rsaquo;</span></a>
      <a href="about.html"><span>About</span><span>&rsaquo;</span></a>
      <a href="services.html"><span>Services</span><span>&rsaquo;</span></a>
      <a href="industries.html"><span>Industries</span><span>&rsaquo;</span></a>
      <a href="products.html"><span>Products</span><span>&rsaquo;</span></a>
      <a href="case-studies.html"><span>Case Studies</span><span>&rsaquo;</span></a>
      <a href="partners.html"><span>Partners</span><span>&rsaquo;</span></a>
      <a href="blog.html"><span>Playbooks &amp; Guides</span><span>&rsaquo;</span></a>
      <a href="contact.html"><span>Contact</span><span>&rsaquo;</span></a>
      <div class="fl-hnav-drawer__foot">
        <a class="fl-mob-mail" href="mailto:support@futuriloop.com">support@futuriloop.com</a>
        <a class="fl-mob-cta" href="index.html#contact">Get a Free Quote &rarr;</a>
      </div>
    `;
    document.body.appendChild(drawer);
    const setDrawerOpen = (open) => {
      drawer.classList.toggle("is-open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
      document.body.style.overflow = open ? "hidden" : "";
    };
    header.querySelector("#flMobOpen").addEventListener("click", () => setDrawerOpen(true));
    drawer.querySelector(".fl-hnav-drawer__close").addEventListener("click", () => setDrawerOpen(false));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawerOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawerOpen(false);
    });

    // Scroll progress bar + glass elevation transition on scroll
    const progressBar = document.createElement("span");
    progressBar.className = "fl-hnav-progress";
    progressBar.setAttribute("aria-hidden", "true");
    header.appendChild(progressBar);
    const updateNavScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      header.classList.toggle("is-scrolled", y > 16);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.width = Math.min(100, Math.max(0, (y / max) * 100)).toFixed(2) + "%";
    };
    window.addEventListener("scroll", updateNavScroll, { passive: true });
    updateNavScroll();

    return header;
  }

  function init() {
    injectStyles();
    const existingHeader = document.querySelector("header");
    if (existingHeader) {
      existingHeader.replaceWith(buildHeader());
    } else {
      document.body.prepend(buildHeader());
    }

    // Wire every .sd-sub-card & its ↗ arrow across all 6 service pages to open service-detail.html?slug=...
    const sdCards = Array.from(document.querySelectorAll(".sd-sub-card"));
    if (sdCards.length) {
      sdCards.forEach((card) => {
        const h3 = card.querySelector("h3");
        const raw = h3 ? h3.textContent.trim() : "";
        const slug = raw.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        const targetUrl = "service-detail.html?slug=" + encodeURIComponent(slug);
        card.setAttribute("role", "link");
        card.setAttribute("tabindex", "0");
        card.style.cursor = "pointer";

        const arrow = card.querySelector(".sd-sub-arrow");
        if (arrow && arrow.tagName !== "A") {
          const a = document.createElement("a");
          a.className = arrow.className;
          a.href = targetUrl;
          a.setAttribute("aria-label", "Explore " + raw);
          a.innerHTML = arrow.innerHTML;
          a.style.textDecoration = "none";
          arrow.replaceWith(a);
        }

        card.addEventListener("click", (e) => {
          if (e.target && e.target.closest("a")) return;
          card.classList.add("is-selected");
          window.location.href = targetUrl;
        });
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            window.location.href = targetUrl;
          }
        });
      });
    }

    // Click/touch brand color-shift toggle on Process (.sd-step-card) & Deliverables (.sd-deliv-card)
    [".sd-step-card", ".sd-deliv-card"].forEach((sel) => {
      const group = Array.from(document.querySelectorAll(sel));
      group.forEach((el) => {
        el.addEventListener("click", () => {
          const on = el.classList.contains("is-selected");
          group.forEach((x) => x.classList.remove("is-selected"));
          if (!on) el.classList.add("is-selected");
        });
      });
    });

    // Convert Tools & Platforms (.sd-stack-row) into seamless gliding headline marquee
    document.querySelectorAll(".sd-stack-row").forEach((row) => {
      if (row.classList.contains("is-marquee")) return;
      const pills = Array.from(row.children);
      if (pills.length < 4) return;
      const track = document.createElement("div");
      track.className = "sd-stack-track";
      pills.forEach((p) => track.appendChild(p));
      pills.forEach((p) => {
        const clone = p.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
      row.innerHTML = "";
      row.classList.add("is-marquee");
      row.appendChild(track);
    });

    // Inject custom division icons/logos into Related Divisions (.sd-other-link)
    const divIcons = {
      "ai": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
      "digital": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
      "web": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
      "social": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
      "brand": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>',
      "software": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
    };
    document.querySelectorAll(".sd-other-link").forEach((link) => {
      if (link.querySelector(".sd-other-ico")) return;
      const href = (link.getAttribute("href") || "").toLowerCase();
      let svg = divIcons.software;
      if (href.includes("ai-")) svg = divIcons.ai;
      else if (href.includes("digital")) svg = divIcons.digital;
      else if (href.includes("web-")) svg = divIcons.web;
      else if (href.includes("social")) svg = divIcons.social;
      else if (href.includes("brand")) svg = divIcons.brand;
      const spans = Array.from(link.querySelectorAll("span"));
      const labelText = spans[0] ? spans[0].textContent.trim() : link.textContent.replace("→", "").trim();
      const arrowText = spans[1] ? spans[1].innerHTML : "&rarr;";
      link.innerHTML = `<span class="sd-other-left"><span class="sd-other-ico" aria-hidden="true">${svg}</span><span>${labelText}</span></span><span>${arrowText}</span>`;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
