/* ==========================================================================
   Futuriloop Unified Interactive Mega-Navigation (All 36 Pages)
   Surpasses Hoop Interactive with 3-Zone Live-Morphing Bento Mega-Menus:
   Home | About | Services v | Industries v | Products v | Case Studies v | Partners | Company v | Get a Free Quote
   ========================================================================== */
(function () {
  "use strict";

  const ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
  };

  /* All 24 Services sub-items map to 100% unique, verified pages & sub-service capability slugs */
  const SERVICES_DATA = {
    software: {
      railTitle: "Software & CTO",
      railSub: "SaaS, ERPs, Mobile & APIs",
      railIco: "code",
      pillarHref: "software-development.html",
      metric: "100% Owned IP",
      title: "Software & CTO Partner",
      desc: "We architect and ship 100% client-owned web, mobile, and multi-tenant SaaS platforms every Friday.",
      img: "assets/img/services/sv-saas.jpg?v=1",
      tags: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
      ctaText: "Explore Software Dev",
      items: [
        {
          label: "Custom SaaS Platforms",
          sub: "Multi-tenant apps, Stripe & RBAC",
          href: "service-detail.html?slug=saas-product-engineering",
          ico: "layers",
          metric: "99.98% Uptime",
          img: "assets/img/cases/beesapp-cover-v2.webp?v=3",
          desc: "Production multi-tenant B2B SaaS engineered with role-based isolation, sub-100ms APIs, and automated billing.",
          tags: ["Next.js", "PostgreSQL", "Stripe", "Prisma"]
        },
        {
          label: "Internal ERPs & Portals",
          sub: "Custom ops, quoting & dealer tools",
          href: "service-detail.html?slug=custom-software-internal-portals",
          ico: "box",
          metric: "4x Faster Ops",
          img: "assets/img/cases/fastenal-cover-hq.svg?v=1",
          desc: "Bespoke internal ERPs, procurement portals, and dispatch dashboards tailored to how your team actually operates.",
          tags: ["React", "Node.js", "SAP / EDI", "Azure"]
        },
        {
          label: "iOS & Android Mobile Apps",
          sub: "Native-feel Flutter & React Native",
          href: "service-detail.html?slug=ios-android-mobile-apps",
          ico: "mobile",
          metric: "iOS + Android",
          img: "assets/img/cases/apaale-cover.webp?v=4",
          desc: "Cross-platform mobile apps with offline sync, live GPS tracking, biometric auth, and App Store release pipelines.",
          tags: ["Flutter", "React Native", "Firebase", "REST / GraphQL"]
        },
        {
          label: "API, CRM & DMS Sync",
          sub: "Bidirectional ERP & feed pipelines",
          href: "dms-integrations.html",
          ico: "sync",
          metric: "Real-Time Sync",
          img: "assets/img/services/sv-routing.jpg?v=1",
          desc: "Direct webhook and API integrations connecting SAP, Epicor, Karmak, Procede, HubSpot, and Salesforce.",
          tags: ["REST / Webhooks", "HubSpot", "Salesforce", "DMS / ERP"]
        },
        {
          label: "Cloud, DevOps & CI/CD",
          sub: "Zero-downtime deploys & observability",
          href: "service-detail.html?slug=cloud-infrastructure-devops",
          ico: "cloud",
          metric: "Zero Downtime",
          img: "assets/img/services/sv-saas.jpg?v=1",
          desc: "Automated GitHub Actions, Docker/Kubernetes pipelines, Sentry telemetry, and cloud cost optimization.",
          tags: ["Docker", "AWS / Azure", "Vercel", "Sentry"]
        },
        {
          label: "Rapid MVP Sprints",
          sub: "Clickable spec to v1 in 2–4 weeks",
          href: "service-detail.html?slug=rapid-prototyping-mvp-sprints",
          ico: "rocket",
          metric: "2–4 Wk Ship",
          img: "assets/img/sectors/forward-deployed-engineering.jpg",
          desc: "Ship a real, investor- and customer-ready v1 product in weekly Friday demos without agency bloat.",
          tags: ["2-Wk Sprints", "Figma -> Code", "100% Owned Repo"]
        }
      ]
    },
    ai: {
      railTitle: "AI & App Rescue",
      railSub: "48-Hr Rescue, Voice & RAG",
      railIco: "bolt",
      pillarHref: "ai-solutions.html",
      metric: "48-Hr Rescue",
      title: "AI Engineering & Rescue",
      desc: "Sub-650ms voice agents, deterministic DB guardrails, and 48-hour emergency AI & SaaS rescue sprints.",
      img: "assets/img/services/sv-llm.jpg?v=1",
      tags: ["OpenAI", "Python", "LangChain", "Guardrails"],
      ctaText: "Explore AI Solutions",
      items: [
        {
          label: "48-Hr AI & SaaS Rescue",
          sub: "Stabilize stalled or broken builds",
          href: "ai-solutions.html",
          ico: "bolt",
          metric: "48-Hr Triage",
          img: "assets/img/services/sv-rescue.jpg?v=1",
          desc: "Forensic codebase & prompt audit within 48 hours to fix hallucinations, timeouts, and stalled agency builds.",
          tags: ["48-Hr SLA", "Eval Suites", "Zero-Outage Fix"]
        },
        {
          label: "Realtime Voice AI Agents",
          sub: "3CX, Twilio & <650ms phone bots",
          href: "playbook.html?id=ai-voice-agent-rescue",
          ico: "mic",
          metric: "<650ms Voice",
          img: "assets/img/cases/3cx-cover-v2.webp",
          desc: "Inbound & outbound AI voice agents wired directly into 3CX/Twilio, calendars, and live CRM tool calls.",
          tags: ["OpenAI Realtime", "3CX / Twilio", "Live CRM Calls"]
        },
        {
          label: "LLM Pipelines & RAG",
          sub: "Grounded answers on private data",
          href: "service-detail.html?slug=rag-knowledge-assistants",
          ico: "cpu",
          metric: "Citation-Backed",
          img: "assets/img/services/sv-llm.jpg?v=1",
          desc: "Private retrieval-augmented assistants over your SOPs, catalogs, and SQL databases with strict access control.",
          tags: ["Vector Search", "pgvector", "Python", "RBAC"]
        },
        {
          label: "AI Document & Spec Parsers",
          sub: "RFQs, invoices & PDFs to clean JSON",
          href: "service-detail.html?slug=document-invoice-spec-parsers",
          ico: "doc",
          metric: "94.6% Accuracy",
          img: "assets/img/services/sv-parser.jpg?v=1",
          desc: "Automated extraction of multi-page RFQs, BOMs, invoices, and spec sheets straight into your ERP.",
          tags: ["94.6% Verified", "OCR + LLM", "ERP Push"]
        },
        {
          label: "Hallucination Guardrails",
          sub: "Evals, JSON schemas & cost caps",
          href: "service-detail.html?slug=ai-guardrails-evals-cost-control",
          ico: "shield",
          metric: "Deterministic",
          img: "assets/img/services/sv-llm.jpg?v=1",
          desc: "Schema validation, automated regression evals, and token-budget routing so AI stays safe in production.",
          tags: ["JSON Schema", "CI Evals", "Cost Controls"]
        },
        {
          label: "Zero-Downtime App Rebuilds",
          sub: "Strangler migration for live SaaS",
          href: "case-study-beesapp-rebuild.html",
          ico: "sync",
          metric: "4x Faster APIs",
          img: "assets/img/cases/beesapp-cover-v2.webp?v=3",
          desc: "See how we rebuilt BeesApp's multi-tenant cloud and mobile APIs for 4x speed with zero customer downtime.",
          tags: ["Case Study", "4x API Speed", "Zero Outage"]
        }
      ]
    },
    webux: {
      railTitle: "Web, E-Com & UX",
      railSub: "Storefronts, UI/UX & Brand",
      railIco: "globe",
      pillarHref: "web-ecommerce.html",
      metric: "Sub-1s LCP",
      title: "Web, Storefronts & Product UX",
      desc: "Sub-second Next.js websites, Shopify Plus storefronts, and conversion-engineered Figma design systems.",
      img: "assets/img/services/sv-ecom.jpg?v=1",
      tags: ["Next.js", "Shopify Plus", "Figma", "Core Web Vitals"],
      ctaText: "Explore Web & E-Com",
      items: [
        {
          label: "High-Converting Websites",
          sub: "Sub-second B2B marketing sites",
          href: "service-detail.html?slug=high-converting-business-websites",
          ico: "globe",
          metric: "95+ CWV Score",
          img: "assets/img/cases/chiltern-cover-v2.webp",
          desc: "Editorial B2B websites built for sub-second mobile load speed, clear buyer journeys, and SEO authority.",
          tags: ["Next.js", "Core Web Vitals", "Schema SEO"]
        },
        {
          label: "Shopify & Shopify Plus",
          sub: "Custom themes, B2B & ERP sync",
          href: "service-detail.html?slug=shopify-shopify-plus-stores",
          ico: "cart",
          metric: "+142% Revenue",
          img: "assets/img/cases/khayest-cover-v2.webp",
          desc: "High-AOV storefronts with instant filtering, custom checkout extensions, and real-time inventory sync.",
          tags: ["Shopify Plus", "Liquid / Hydrogen", "Checkout CRO"]
        },
        {
          label: "Product & Web UI/UX Design",
          sub: "Interactive Figma systems & flows",
          href: "service-detail.html?slug=product-website-ui-ux-design",
          ico: "pen",
          metric: "Figma -> Code",
          img: "assets/img/services/sv-ux.jpg?v=1",
          desc: "Component-driven Figma design systems engineered by the same team that writes your production front-end.",
          tags: ["Figma Tokens", "Prototypes", "Mobile-First"]
        },
        {
          label: "Brand Identity & Systems",
          sub: "Visual identity buyers trust instant",
          href: "branding-creative.html",
          ico: "spark",
          metric: "Full Brand Kit",
          img: "assets/img/services/sv-brand.jpg?v=1",
          desc: "Logos, typography, color architecture, and brand playbooks crafted for ambitious B2B & consumer brands.",
          tags: ["Logo & Marks", "Style Guides", "Sales Decks"]
        },
        {
          label: "Checkout CRO & Store Apps",
          sub: "Lift conversion & average order",
          href: "service-detail.html?slug=checkout-cro-custom-store-apps",
          ico: "target",
          metric: "Higher CVR",
          img: "assets/img/services/sv-ecom.jpg?v=1",
          desc: "Eliminate cart friction with custom bundles, B2B wholesale tiers, one-click upsells, and speed tuning.",
          tags: ["A/B Funnels", "Stripe / Shop Pay", "Analytics"]
        },
        {
          label: "Dealer & Catalog Portals",
          sub: "Searchable multi-thousand SKU UX",
          href: "truck-dealer-websites.html",
          ico: "truck",
          metric: "Live Inventory",
          img: "assets/img/hero-truck-lot.jpg",
          desc: "Spec-level inventory search (GVWR, upfit, branch stock) synced automatically with your DMS or ERP.",
          tags: ["Faceted Search", "DMS Feed Sync", "Lead Capture"]
        }
      ]
    },
    growth: {
      railTitle: "SEO, Paid & Social",
      railSub: "Technical SEO, Ads & Video",
      railIco: "chart",
      pillarHref: "digital-marketing.html",
      metric: "Pipeline ROI",
      title: "Technical SEO & Acquisition",
      desc: "Code-level technical SEO, AI Overview readiness, paid search/social, and <60s CRM lead attribution.",
      img: "assets/img/services/sv-seo.jpg?v=1",
      tags: ["Technical SEO", "Google Ads", "GA4 / GTM", "CRO"],
      ctaText: "Explore Growth & SEO",
      items: [
        {
          label: "Technical & Local SEO",
          sub: "Schema, CWV, map pack & AI search",
          href: "service-detail.html?slug=technical-local-seo",
          ico: "search",
          metric: "#1 Map & Organic",
          img: "assets/img/cases/chiltern-cover-v2.webp",
          desc: "Engineers fix crawl architecture, JSON-LD schema, and Core Web Vitals directly in your production code.",
          tags: ["JSON-LD Schema", "AI Overviews", "Local Pack"]
        },
        {
          label: "1M-URL SEO Migrations",
          sub: "Zero-drop domain & platform moves",
          href: "case-study-marketplace-seo.html",
          ico: "globe",
          metric: "~1M URLs · 0 Drop",
          img: "assets/img/services/sv-seo.jpg?v=1",
          desc: "Proven redirect mapping, canonical governance, and crawl verification for enterprise marketplace migrations.",
          tags: ["Case Study", "301 Architecture", "Search Console"]
        },
        {
          label: "Google & High-Intent Ads",
          sub: "Bottom-of-funnel buyer capture",
          href: "service-detail.html?slug=google-ads-high-intent-search",
          ico: "target",
          metric: " Revenue-Tracked",
          img: "assets/img/services/sv-ads.jpg?v=1",
          desc: "Search and Shopping campaigns matched to dedicated landing pages and offline CRM revenue attribution.",
          tags: ["Google Ads", "Landing Pages", "ROAS / Pipeline"]
        },
        {
          label: "Meta & LinkedIn Paid Growth",
          sub: "B2B decision-maker & retargeting",
          href: "service-detail.html?slug=meta-linkedin-paid-acquisition",
          ico: "chart",
          metric: "Full-Funnel",
          img: "assets/img/services/sv-ads.jpg?v=1",
          desc: "Creative testing, server-side Conversions API tracking, and account-based B2B pipeline campaigns.",
          tags: ["LinkedIn Ads", "Meta CAPI", "Creative Kits"]
        },
        {
          label: "<60s SMS Lead Routing",
          sub: "Instant rep alerts & CRM sync",
          href: "truck-lead-routing.html",
          ico: "sms",
          metric: "7-Day Launch",
          img: "assets/img/services/sv-routing.jpg?v=1",
          desc: "Route every web, chat, and after-hours quote request to the on-duty rep via SMS in under 60 seconds.",
          tags: ["<60s Rep SMS", "CRM Attribution", "Zero Lost Leads"]
        },
        {
          label: "Social Media & Video Reels",
          sub: "Founder authority & short-form",
          href: "social-media.html",
          ico: "video",
          metric: "Organic Demand",
          img: "assets/img/services/sv-social.jpg?v=1",
          desc: "Turn product demos and founder expertise into high-retention Reels, TikToks, and LinkedIn pipeline assets.",
          tags: ["Short-Form Video", "LinkedIn", "Content Engine"]
        }
      ]
    }
  };

  /* All 12 Industries items link to verified #sector-* anchors on industries.html + dynamic case proof */
  const INDUSTRIES_DATA = {
    core: {
      railTitle: "Core Playbook",
      railSub: "Highest-proof B2B sectors",
      railIco: "layers",
      metric: "Verified Proof",
      title: "Core Playbook Sectors",
      desc: "Our highest-proof US & global engineering verticals — backed by live ERP, SaaS, GPS dispatch, and dealer deployments.",
      img: "assets/img/cases/fastenal-cover-hq.svg?v=1",
      tags: ["Industrial ERP", "B2B SaaS", "Freight GPS", "Automotive"],
      ctaHref: "industries.html",
      ctaText: "Explore Core Sectors",
      items: [
        {
          label: "Industrial Distributors",
          sub: "AI RFQ quoting, SAP punchout & MRO",
          badge: "61%+ Digital",
          href: "industries.html#sector-industrial",
          proofHref: "case-study.html?id=fastenal-digital-eprocurement-inventory",
          proofText: "See Industrial Case Proof",
          ico: "box",
          img: "assets/img/cases/fastenal-cover-hq.svg?v=1",
          desc: "B2B e-procurement portals, bulk SKU RFQ parsing, SAP Ariba punchout, and automated branch inventory sync.",
          tags: ["SAP / Epicor", "AI RFQ Parser", "EDI Sync"]
        },
        {
          label: "B2B Software & SaaS",
          sub: "Multi-tenant rebuilds & 48-hr rescue",
          badge: "4x API Speed",
          href: "industries.html#sector-saas",
          proofHref: "case-study-beesapp-rebuild.html",
          proofText: "Read BeesApp Rebuild Case",
          ico: "code",
          img: "assets/img/cases/beesapp-cover-v2.webp?v=3",
          desc: "Zero-downtime SaaS rescues, multi-tenant isolation, Stripe billing, and sub-100ms cloud APIs.",
          tags: ["Multi-Tenant", "99.98% SLA", "Stripe & RBAC"]
        },
        {
          label: "Freight & Logistics",
          sub: "Shipper + driver GPS & POD apps",
          badge: "Twin Apps",
          href: "industries.html#sector-freight",
          proofHref: "case-study.html?id=apaale-freight-logistics-app",
          proofText: "See Apaale Freight Case",
          ico: "truck",
          img: "assets/img/cases/apaale-cover.webp?v=4",
          desc: "Unified shipper and driver mobile apps with live GPS load tracking, dispatch routing, and digital POD.",
          tags: ["iOS & Android", "Live GPS", "Digital POD"]
        },
        {
          label: "Automotive & Dealerships",
          sub: "VIN/DMS sync & <15s lead routing",
          badge: "<15s Routing",
          href: "industries.html#sector-automotive",
          proofHref: "case-study-truck-dealers.html",
          proofText: "Read Dealer System Case",
          ico: "sync",
          img: "assets/img/sectors/automotive.jpg?v=1",
          desc: "Multi-rooftop inventory search, live DMS feed integration, and instant SMS routing to on-duty sales reps.",
          tags: ["VIN / DMS Sync", "7-Day Launch", "Local SEO"]
        }
      ]
    },
    ops: {
      railTitle: "Operations & Supply",
      railSub: "Plants, fleets & MRO",
      railIco: "truck",
      metric: "Live ERP / DMS",
      title: "Operations & Supply Chain",
      desc: "Factory-to-branch ERP integration, wholesale dealer portals, and commercial fleet lead automation.",
      img: "assets/img/sectors/manufacturing-distribution.jpg?v=1",
      tags: ["Plant-to-Branch", "DMS Feeds", "Same-Day MRO"],
      ctaHref: "industries.html#sector-mfg",
      ctaText: "Explore Ops Sectors",
      items: [
        {
          label: "Manufacturing & Distribution",
          sub: "Plant-to-warehouse ERP & BOM sync",
          badge: "AI BOM Parse",
          href: "industries.html#sector-mfg",
          proofHref: "case-study-ai-parser.html",
          proofText: "Read 94.6% AI Parser Case",
          ico: "box",
          img: "assets/img/sectors/manufacturing-distribution.jpg?v=1",
          desc: "Factory-to-branch ERP sync, AI spec-sheet & BOM extraction, wholesale portals, and live ops telemetry.",
          tags: ["ERP & BOM", "94.6% Accuracy", "Dealer Portals"]
        },
        {
          label: "Commercial Fleet & Dealers",
          sub: "GVWR search, DMS & after-hours SMS",
          badge: "7-Day Live",
          href: "industries.html#sector-fleet",
          proofHref: "truck-dealer-websites.html",
          proofText: "Explore Fleet Websites",
          ico: "truck",
          img: "assets/img/hero-truck-lot.jpg",
          desc: "Searchable commercial truck & equipment catalogs synced with Karmak/Procede DMS and instant rep SMS.",
          tags: ["GVWR / Upfit", "Karmak / Procede", "<60s SMS"]
        },
        {
          label: "Same-Day MRO & Parts",
          sub: "2-click branch replenishment flows",
          badge: "0 Stockouts",
          href: "industries.html#sector-industrial",
          proofHref: "case-study.html?id=motion-industries-mro-dispatch",
          proofText: "See Motion MRO Case",
          ico: "bolt",
          img: "assets/img/cases/motion-cover-hq.svg?v=1",
          desc: "Automated reorder triggers, branch stock visibility, and same-day dispatch routing for MRO distributors.",
          tags: ["Branch Stock", "Auto-Reorder", "Dispatch API"]
        },
        {
          label: "Logistics & Carrier Networks",
          sub: "Load matching, ETAs & driver wallets",
          badge: "Live GPS",
          href: "industries.html#sector-freight",
          proofHref: "case-study.html?id=apaale-freight-logistics-app",
          proofText: "See Carrier App Proof",
          ico: "globe",
          img: "assets/img/cases/apaale-cover.webp?v=4",
          desc: "Real-time load boards, automated SMS ETAs, driver earnings dashboards, and proof-of-delivery capture.",
          tags: ["Carrier App", "Route ETAs", "Settlements"]
        }
      ]
    },
    digital: {
      railTitle: "AI, Commerce & PropTech",
      railSub: "Voice AI, Retail & Property",
      railIco: "cpu",
      metric: "High-Growth",
      title: "AI, Commerce & Enterprise",
      desc: "Realtime voice AI telecom bridges, high-converting retail storefronts, and CRM-connected property portals.",
      img: "assets/img/cases/3cx-cover-v2.webp",
      tags: ["3CX + OpenAI", "Shopify Plus", "Custom CRM"],
      ctaHref: "industries.html#sector-telecom",
      ctaText: "Explore Digital Sectors",
      items: [
        {
          label: "Voice AI & Telecom",
          sub: "3CX & Twilio realtime call agents",
          badge: "<500ms Voice",
          href: "industries.html#sector-telecom",
          proofHref: "case-study.html?id=3cx-call-control-api-openai-realtime-agent",
          proofText: "See 3CX Voice AI Case",
          ico: "mic",
          img: "assets/img/cases/3cx-cover-v2.webp",
          desc: "24/7 inbound call qualification, live database lookups, and instant warm transfers on 3CX and Twilio.",
          tags: ["3CX Call API", "OpenAI Realtime", "CRM Booking"]
        },
        {
          label: "E-Commerce & Retail",
          sub: "Sub-second Shopify Plus & headless",
          badge: "+142% Rev",
          href: "industries.html#sector-ecom",
          proofHref: "case-study-fashion-ecommerce.html",
          proofText: "Read +142% Storefront Case",
          ico: "cart",
          img: "assets/img/cases/khayest-cover-v2.webp",
          desc: "High-converting B2B and DTC storefronts engineered for sub-second mobile speed and paid ad ROAS.",
          tags: ["Shopify Plus", "Sub-1s Mobile", "Meta / Google ROAS"]
        },
        {
          label: "Real Estate & Field Services",
          sub: "Custom CRM, portals & local SEO",
          badge: "#1 Map Pack",
          href: "industries.html#sector-proptech",
          proofHref: "case-study-chiltern-crm-seo.html",
          proofText: "Read Chiltern CRM & SEO Case",
          ico: "home",
          img: "assets/img/cases/chiltern-cover-v2.webp",
          desc: "Connected quoting portals, custom pipeline CRMs, and programmatic geo-pages that dominate local search.",
          tags: ["Custom CRM", "Programmatic SEO", "Lead Portals"]
        },
        {
          label: "Cloud SaaS & AI Platforms",
          sub: "From MVP to enterprise scale",
          badge: "100% Owned",
          href: "industries.html#sector-saas",
          proofHref: "case-study-beesapp-rebuild.html",
          proofText: "Read SaaS Architecture Case",
          ico: "spark",
          img: "assets/img/cases/beesapp-cover-v2.webp?v=3",
          desc: "Dedicated plug-in CTO and senior engineering squads shipping production features every Friday.",
          tags: ["Plug-In CTO", "Weekly Demos", "Your GitHub"]
        }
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
      desc: "Dedicated senior CTO engineering & AI rescue under strict NDA for growing agencies.",
      img: "assets/img/services/sv-saas.jpg?v=1"
    },
    reviews: {
      ico: "★",
      title: "4.9★ Client Reviews",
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
      header.site-header, header.ab-header, header.sv-header, header.pg-header, header.fl-hnav-bar {
        visibility: visible !important;
        overflow: visible !important;
      }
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
      .fl-hnav-dd.is-open .fl-hnav-dd__trigger {
        background: #0B1F33 !important; color: #FFFFFF !important;
      }
      .fl-hnav-dd.is-open .fl-hnav-dd__trigger .fl-hnav-chev {
        color: #C6F432 !important;
      }
      .fl-hnav-link.is-active, .fl-hnav-dd__trigger.is-active {
        color: #0B1F33 !important; font-weight: 800 !important;
      }
      .fl-hnav-link.is-active::before, .fl-hnav-dd__trigger.is-active::before {
        content: ""; width: 6px; height: 6px; border-radius: 50%;
        background: #0B1F33; box-shadow: 0 0 0 3px #C6F432; margin-right: 2px;
        animation: flNavDotPulse 2.4s ease-in-out infinite;
      }
      .fl-hnav-dd.is-open .fl-hnav-dd__trigger.is-active::before {
        background: #C6F432;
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
      .fl-hnav-cta:hover::after { transform: translateX(130%); }

      /* Unified Popover Shell */
      .fl-hnav-pop {
        position: fixed; top: 72px; left: 50%;
        transform: translateX(-50%) translateY(-10px) scale(0.985);
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(11, 31, 51, 0.11);
        border-radius: 26px; padding: 18px;
        box-shadow: 0 38px 80px -22px rgba(11, 31, 51, 0.34), 0 0 0 1px rgba(255,255,255,0.8) inset;
        opacity: 0; visibility: hidden; pointer-events: none;
        transition: opacity 0.2s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s;
        z-index: 9995; text-align: left;
      }
      .fl-hnav-dd.is-open .fl-hnav-pop {
        opacity: 1; visibility: visible; pointer-events: auto;
        transform: translateX(-50%) translateY(0) scale(1);
      }
      .fl-hnav-pop--wide { width: min(1040px, calc(100vw - 32px)); }
      .fl-hnav-pop--ind  { width: min(1000px, calc(100vw - 32px)); }
      .fl-hnav-pop--prod { width: min(760px, calc(100vw - 32px)); }
      .fl-hnav-pop--cs   { width: min(1020px, calc(100vw - 32px)); }
      .fl-hnav-pop--co   { width: min(760px, calc(100vw - 32px)); }

      /* 3-Zone Interactive Grid (Services & Industries) */
      .fl-hm-grid {
        display: grid;
        grid-template-columns: 236px minmax(0, 1fr) 268px;
        gap: 16px;
        align-items: stretch;
      }
      .fl-hm-rail {
        display: flex; flex-direction: column; gap: 6px;
        padding-right: 14px; border-right: 1px solid #E8EEF4;
      }
      .fl-hm-rail__lbl {
        font-size: 10px; font-weight: 800; letter-spacing: 0.11em;
        text-transform: uppercase; color: #64748B; padding: 2px 10px 4px;
      }
      .fl-hm-tab {
        width: 100%; display: flex; align-items: center; justify-content: space-between;
        gap: 10px; padding: 10px 12px; border-radius: 15px; border: 1px solid transparent;
        background: transparent; color: #0B1F33;
        font-family: inherit; text-align: left; cursor: pointer;
        transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .fl-hm-tab__left { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .fl-hm-tab__ico {
        width: 32px; height: 32px; border-radius: 10px; flex: 0 0 auto;
        background: #F1F5F9; color: #0B1F33;
        display: inline-flex; align-items: center; justify-content: center;
        transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;
      }
      .fl-hm-tab__ico svg { width: 16px; height: 16px; }
      .fl-hm-tab__txt { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .fl-hm-tab__txt strong { font-size: 13px; font-weight: 800; line-height: 1.15; color: inherit; }
      .fl-hm-tab__txt small { font-size: 11px; font-weight: 500; line-height: 1.15; color: #64748B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .fl-hm-tab__arr { font-size: 15px; font-weight: 800; color: #94A3B8; transition: transform 0.18s ease, color 0.18s ease; }

      .fl-hm-tab:hover { background: #F4F7FA; border-color: #E2E8F0; }
      .fl-hm-tab.is-active {
        background: #0B1F33; color: #FFFFFF; border-color: #0B1F33;
        box-shadow: 0 12px 24px -14px rgba(11, 31, 51, 0.55);
      }
      .fl-hm-tab.is-active .fl-hm-tab__ico { background: #C6F432; color: #0B1F33; transform: scale(1.04); }
      .fl-hm-tab.is-active .fl-hm-tab__txt small { color: rgba(226, 232, 240, 0.78); }
      .fl-hm-tab.is-active .fl-hm-tab__arr { color: #C6F432; transform: translateX(2px); }

      .fl-hm-all {
        margin-top: auto; padding: 11px 14px; border-radius: 13px;
        background: #F4F7FA; border: 1px solid #E2E8F0; color: #0B1F33;
        font-size: 12.5px; font-weight: 800;
        text-decoration: none; display: flex; align-items: center; justify-content: space-between;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
      }
      .fl-hm-all:hover { background: #C6F432; border-color: #0B1F33; transform: translateY(-1px); }

      /* Middle Interactive Bento Sub-Item Cards */
      .fl-hm-center { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
      .fl-hm-center__head {
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 4px 4px; border-bottom: 1px solid #EEF2F6;
      }
      .fl-hm-center__head span {
        font-size: 10.5px; font-weight: 800; letter-spacing: 0.1em;
        text-transform: uppercase; color: #64748B;
      }
      .fl-hm-center__head a {
        font-size: 12px; font-weight: 800; color: #0B1F33; text-decoration: none;
        display: inline-flex; align-items: center; gap: 4px;
      }
      .fl-hm-center__head a:hover { text-decoration: underline; }

      .fl-hm-cards {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        align-content: start;
      }
      .fl-hm-card {
        position: relative;
        display: flex; align-items: flex-start; gap: 10px;
        padding: 10px 11px; border-radius: 14px;
        background: #F8FAFC; border: 1px solid #E8EEF4;
        text-decoration: none; color: #0B1F33;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s ease;
      }
      .fl-hm-card:hover, .fl-hm-card.is-hovered {
        background: #FFFFFF;
        border-color: #0B1F33;
        transform: translateY(-2px);
        box-shadow: 0 12px 24px -16px rgba(11, 31, 51, 0.28), 0 3px 0 #0B1F33;
      }
      .fl-hm-card__ico {
        width: 34px; height: 34px; border-radius: 10px; flex: 0 0 auto;
        background: #FFFFFF; border: 1px solid #E2E8F0; color: #0B1F33;
        display: inline-flex; align-items: center; justify-content: center;
        transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
      }
      .fl-hm-card__ico svg { width: 16px; height: 16px; }
      .fl-hm-card:hover .fl-hm-card__ico, .fl-hm-card.is-hovered .fl-hm-card__ico {
        background: #0B1F33; border-color: #0B1F33; color: #C6F432;
      }
      .fl-hm-card__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .fl-hm-card__top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
      .fl-hm-card__title {
        font-size: 13px; font-weight: 800; line-height: 1.2; color: #0B1F33;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .fl-hm-card__arr {
        font-size: 12px; font-weight: 900; color: #94A3B8; flex: 0 0 auto;
        transition: transform 0.18s ease, color 0.18s ease;
      }
      .fl-hm-card:hover .fl-hm-card__arr, .fl-hm-card.is-hovered .fl-hm-card__arr {
        color: #0B1F33; transform: translate(2px, -2px);
      }
      .fl-hm-card__sub {
        font-size: 11.3px; font-weight: 500; line-height: 1.3; color: #52657A;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
      }
      .fl-hm-card__pill {
        display: inline-flex; width: fit-content; margin-top: 4px;
        padding: 2px 7px; border-radius: 999px;
        background: rgba(198, 244, 50, 0.35); color: #0B1F33;
        font-size: 10px; font-weight: 800; letter-spacing: 0.03em;
      }

      /* Right Live-Morphing Spotlight Card */
      .fl-hm-preview {
        border-radius: 20px;
        background: linear-gradient(165deg, #0B1F33 0%, #071525 100%);
        border: 1.5px solid rgba(198, 244, 50, 0.35);
        box-shadow: 0 20px 40px -20px rgba(7, 21, 37, 0.75);
        overflow: hidden;
        display: flex; flex-direction: column; color: #FFFFFF;
      }
      .fl-hm-preview__media {
        position: relative; width: 100%; height: 128px; overflow: hidden; background: #071525;
      }
      .fl-hm-preview__media img {
        width: 100%; height: 100%; object-fit: cover; display: block;
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
      }
      .fl-hm-preview.is-morphing .fl-hm-preview__media img {
        opacity: 0.45; transform: scale(1.04);
      }
      .fl-hm-preview__media::after {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(180deg, rgba(7,21,37,0.05) 35%, rgba(7,21,37,0.82) 100%);
        pointer-events: none;
      }
      .fl-hm-preview__metric {
        position: absolute; top: 10px; right: 10px; z-index: 2;
        padding: 4px 10px; border-radius: 999px;
        background: rgba(11, 31, 51, 0.88); border: 1px solid rgba(198, 244, 50, 0.65);
        color: #C6F432; font-size: 10.5px; font-weight: 800; letter-spacing: 0.04em;
        backdrop-filter: blur(8px);
      }
      .fl-hm-preview__body {
        padding: 13px 15px 15px; display: flex; flex-direction: column; gap: 8px; flex: 1;
      }
      .fl-hm-preview__top { display: flex; align-items: center; gap: 8px; }
      .fl-hm-preview__ico {
        width: 26px; height: 26px; border-radius: 8px; background: #C6F432; color: #0B1F33;
        display: inline-flex; align-items: center; justify-content: center;
        font-size: 12px; font-weight: 900; flex: 0 0 auto;
      }
      .fl-hm-preview__ico svg { width: 14px; height: 14px; }
      .fl-hm-preview__body strong { font-size: 14px; font-weight: 800; color: #FFFFFF; line-height: 1.2; }
      .fl-hm-preview__body p { margin: 0; font-size: 12px; line-height: 1.48; color: #CBD5E1; }
      .fl-hm-preview__tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }
      .fl-hm-preview__tags span {
        padding: 3px 8px; border-radius: 6px;
        background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.12);
        color: #E2E8F0; font-size: 10px; font-weight: 700;
      }
      .fl-hm-cal-btn {
        margin-top: auto; padding: 9px 13px; border-radius: 999px;
        background: #C6F432; color: #0B1F33 !important;
        font-size: 12px; font-weight: 800; text-decoration: none;
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
      }
      .fl-hm-cal-btn:hover { background: #D9FF54; transform: translateY(-1px); box-shadow: 0 8px 18px -8px rgba(198,244,50,0.85); }

      /* Bottom Mega-Popover Quick-Action Bar */
      .fl-hm-foot {
        margin-top: 14px; padding-top: 12px; border-top: 1px solid #EEF2F6;
        display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      }
      .fl-hm-foot__left {
        display: inline-flex; align-items: center; gap: 8px;
        font-size: 11.5px; font-weight: 700; color: #475569;
      }
      .fl-hm-foot__dot {
        width: 8px; height: 8px; border-radius: 50%; background: #22C55E;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.22);
      }
      .fl-hm-foot__actions { display: inline-flex; align-items: center; gap: 8px; }
      .fl-hm-foot__link {
        padding: 6px 12px; border-radius: 999px;
        background: #F4F7FA; border: 1px solid #E2E8F0; color: #0B1F33;
        font-size: 11.5px; font-weight: 800; text-decoration: none;
        transition: background 0.16s ease, border-color 0.16s ease;
      }
      .fl-hm-foot__link:hover { background: #0B1F33; border-color: #0B1F33; color: #C6F432; }

      /* Products Popover (3 Cards) */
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

      /* Case Studies 5-Card Strip */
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

      /* Company 3-Column Panel */
      .fl-hco-grid { display: grid; grid-template-columns: 1fr 1fr 244px; gap: 18px; }
      .fl-hco-col h5 { margin: 0 0 10px; font-size: 11px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase; color: #64748B; padding: 0 10px; }
      .fl-hco-col a {
        display: block; padding: 8px 10px; border-radius: 10px;
        font-size: 13px; font-weight: 700; color: #0B1F33; text-decoration: none;
        transition: background 0.15s, transform 0.15s;
      }
      .fl-hco-col a:hover { background: #F1F5F9; transform: translateX(2px); }

      /* Target sector highlight on industries.html#sector-* */
      .ind-card[id] { scroll-margin-top: 96px; }
      .ind-card.is-target-sector {
        outline: 3px solid #C6F432 !important;
        box-shadow: 0 0 0 6px rgba(11, 31, 51, 0.9), 0 26px 52px -16px rgba(11, 31, 51, 0.38) !important;
        transform: translateY(-4px);
      }

      /* Mobile Hamburger & Full-Viewport Interactive Accordion Drawer */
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
        border: 0; box-shadow: none;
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
      .fl-hnav-drawer a.fl-mob-link, .fl-mob-acc__btn {
        width: 100%; padding: 10px 14px; border-radius: 12px; color: #FFFFFF; min-height: 44px;
        font-size: 15px; font-weight: 700; text-decoration: none; flex-shrink: 0; font-family: inherit;
        display: flex; align-items: center; justify-content: space-between; cursor: pointer;
        background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
        transition: background 0.18s ease, border-color 0.18s ease;
      }
      .fl-mob-acc { display: flex; flex-direction: column; gap: 5px; flex-shrink: 0; }
      .fl-mob-acc.is-open .fl-mob-acc__btn { border-color: rgba(198,244,50,0.55); background: rgba(198,244,50,0.12); color: #C6F432; }
      .fl-mob-acc__panel {
        display: none; grid-template-columns: 1fr 1fr; gap: 6px;
        padding: 6px 4px 8px;
      }
      .fl-mob-acc.is-open .fl-mob-acc__panel { display: grid; }
      .fl-mob-acc__panel a {
        padding: 9px 11px; border-radius: 10px; min-height: 40px;
        background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
        color: #E2E8F0; font-size: 12.5px; font-weight: 600; text-decoration: none;
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
      }
      .fl-mob-acc__panel a.fl-mob-sub-all {
        grid-column: 1 / -1; justify-content: center;
        background: rgba(198,244,50,0.16); border-color: rgba(198,244,50,0.4); color: #C6F432; font-weight: 800;
      }
      .fl-hnav-drawer__foot { margin-top: auto; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; gap: 8px; flex-shrink: 0; }
      .fl-hnav-drawer a.fl-mob-mail { justify-content: center; font-size: 13.5px; color: #CBD5E1; background: transparent; border: 1px solid rgba(255,255,255,0.14); padding: 10px 14px; border-radius: 12px; text-decoration: none; display: flex; align-items: center; min-height: 44px; }
      .fl-hnav-drawer a.fl-mob-cta { background: #C6F432; color: #0B1F33; justify-content: center; font-weight: 900; min-height: 46px; border-radius: 999px; border: 1px solid #C6F432; text-decoration: none; display: flex; align-items: center; font-size: 15px; }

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
    if (p.includes("service") || p.includes("software-development") || p.includes("ai-solutions") || p.includes("digital-marketing") || p.includes("web-ecommerce") || p.includes("social-media") || p.includes("branding") || p.includes("dms-") || p.includes("truck-")) return "services";
    if (p.includes("industr")) return "industries";
    if (p.includes("product")) return "products";
    if (p.includes("case-stud")) return "cases";
    if (p.includes("partner")) return "partners";
    return "company";
  }

  function chevSvg() {
    return `<svg class="fl-hnav-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function buildRailButtons(dataMap, attrName, activeKey) {
    return Object.keys(dataMap).map((k) => {
      const d = dataMap[k];
      return `
        <button class="fl-hm-tab${k === activeKey ? " is-active" : ""}" type="button" ${attrName}="${k}">
          <span class="fl-hm-tab__left">
            <span class="fl-hm-tab__ico" aria-hidden="true">${ICONS[d.railIco] || ICONS.code}</span>
            <span class="fl-hm-tab__txt">
              <strong>${d.railTitle}</strong>
              <small>${d.railSub}</small>
            </span>
          </span>
          <span class="fl-hm-tab__arr" aria-hidden="true">&rsaquo;</span>
        </button>`;
    }).join("");
  }

  function updatePreviewPanel(prevEl, payload) {
    if (!prevEl || !payload) return;
    prevEl.classList.add("is-morphing");
    const imgEl = prevEl.querySelector("img");
    const metricEl = prevEl.querySelector(".fl-hm-preview__metric");
    const icoEl = prevEl.querySelector(".fl-hm-preview__ico");
    const titleEl = prevEl.querySelector("strong");
    const descEl = prevEl.querySelector("p");
    const tagsEl = prevEl.querySelector(".fl-hm-preview__tags");
    const ctaEl = prevEl.querySelector(".fl-hm-cal-btn");

    if (imgEl && payload.img) imgEl.src = payload.img;
    if (metricEl) metricEl.textContent = payload.metric || "Verified";
    if (icoEl) icoEl.innerHTML = ICONS[payload.ico] || payload.ico || ICONS.spark;
    if (titleEl) titleEl.textContent = payload.title || "";
    if (descEl) descEl.textContent = payload.desc || "";
    if (tagsEl) {
      tagsEl.innerHTML = (payload.tags || []).map((t) => `<span>${t}</span>`).join("");
    }
    if (ctaEl) {
      ctaEl.href = payload.ctaHref || "services.html";
      ctaEl.innerHTML = `${payload.ctaText || "Explore Capability"} &rarr;`;
    }
    setTimeout(() => prevEl.classList.remove("is-morphing"), 140);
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

          <!-- SERVICES DROPDOWN (Interactive 4-Pillar Bento + Live Per-Item Spotlight) -->
          <div class="fl-hnav-dd" data-dd="services">
            <a class="fl-hnav-dd__trigger${active === "services" ? " is-active" : ""}" href="services.html" aria-haspopup="true"><span>Services</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--wide" role="region" aria-label="Services menu">
              <div class="fl-hm-grid">
                <div class="fl-hm-rail">
                  <span class="fl-hm-rail__lbl">Core Divisions</span>
                  ${buildRailButtons(SERVICES_DATA, "data-svc-tab", "software")}
                  <a class="fl-hm-all" href="services.html"><span>All 6 Service Pillars</span><span>&rarr;</span></a>
                </div>
                <div class="fl-hm-center">
                  <div class="fl-hm-center__head">
                    <span data-svc-head-lbl>Software &amp; CTO Capabilities</span>
                    <a href="software-development.html" data-svc-head-link>Open Division Page &rarr;</a>
                  </div>
                  <div class="fl-hm-cards" data-svc-links></div>
                </div>
                <div class="fl-hm-preview" data-svc-preview>
                  <div class="fl-hm-preview__media">
                    <img src="assets/img/services/sv-saas.jpg?v=1" alt="Futuriloop Service Preview">
                    <span class="fl-hm-preview__metric">100% Owned IP</span>
                  </div>
                  <div class="fl-hm-preview__body">
                    <div class="fl-hm-preview__top"><span class="fl-hm-preview__ico">${ICONS.code}</span><strong>Software &amp; CTO Partner</strong></div>
                    <p>We architect and ship 100% client-owned web, mobile, and multi-tenant SaaS platforms every Friday.</p>
                    <div class="fl-hm-preview__tags"><span>TypeScript</span><span>Next.js</span><span>Node.js</span><span>PostgreSQL</span></div>
                    <a class="fl-hm-cal-btn" href="software-development.html">Explore Software Dev &rarr;</a>
                  </div>
                </div>
              </div>
              <div class="fl-hm-foot">
                <span class="fl-hm-foot__left"><i class="fl-hm-foot__dot" aria-hidden="true"></i>100% Client-Owned GitHub &amp; Cloud &middot; Weekly Live Friday Demos &middot; US Desk Hours</span>
                <div class="fl-hm-foot__actions">
                  <a class="fl-hm-foot__link" href="index.html#process">&#9889; Free Live Site Scan</a>
                  <a class="fl-hm-foot__link" href="https://calendly.com/faizanbinnaeem/20min" target="_blank" rel="noopener">&#128197; Book 20-Min CTO Call</a>
                </div>
              </div>
            </div>
          </div>

          <!-- INDUSTRIES DROPDOWN (Interactive Sector Bento Cards + Live Case Proof Spotlight) -->
          <div class="fl-hnav-dd" data-dd="industries">
            <a class="fl-hnav-dd__trigger${active === "industries" ? " is-active" : ""}" href="industries.html" aria-haspopup="true"><span>Industries</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--ind" role="region" aria-label="Industries menu">
              <div class="fl-hm-grid">
                <div class="fl-hm-rail">
                  <span class="fl-hm-rail__lbl">Industry Verticals</span>
                  ${buildRailButtons(INDUSTRIES_DATA, "data-ind-tab", "core")}
                  <a class="fl-hm-all" href="industries.html"><span>All Industries</span><span>&rarr;</span></a>
                </div>
                <div class="fl-hm-center">
                  <div class="fl-hm-center__head">
                    <span data-ind-head-lbl>Core Playbook Verticals</span>
                    <a href="industries.html" data-ind-head-link>Full Sector Atlas &rarr;</a>
                  </div>
                  <div class="fl-hm-cards" data-ind-links></div>
                </div>
                <div class="fl-hm-preview" data-ind-preview>
                  <div class="fl-hm-preview__media">
                    <img src="assets/img/cases/fastenal-cover-hq.svg?v=1" alt="Futuriloop Industry Proof">
                    <span class="fl-hm-preview__metric">Verified Proof</span>
                  </div>
                  <div class="fl-hm-preview__body">
                    <div class="fl-hm-preview__top"><span class="fl-hm-preview__ico">${ICONS.layers}</span><strong>Core Playbook Sectors</strong></div>
                    <p>Our highest-proof US &amp; global engineering verticals &mdash; backed by live ERP, SaaS, GPS dispatch, and dealer deployments.</p>
                    <div class="fl-hm-preview__tags"><span>Industrial ERP</span><span>B2B SaaS</span><span>Freight GPS</span></div>
                    <a class="fl-hm-cal-btn" href="industries.html">Explore Core Sectors &rarr;</a>
                  </div>
                </div>
              </div>
              <div class="fl-hm-foot">
                <span class="fl-hm-foot__left"><i class="fl-hm-foot__dot" aria-hidden="true"></i>Every Vertical Backed by Verified Production Architecture &amp; Real Metrics</span>
                <div class="fl-hm-foot__actions">
                  <a class="fl-hm-foot__link" href="case-studies.html">See All Case Studies &rarr;</a>
                  <a class="fl-hm-foot__link" href="audit.html">Request 3-Min Video Audit</a>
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
                  <img src="assets/img/cases/apaale-cover.webp?v=4" alt="Apaale Freight Suite">
                  <div class="fl-hp-card__body">
                    <strong>Apaale Dispatch</strong>
                    <span>Shipper + Driver GPS Suite</span>
                    <span class="fl-hp-card__pill">Freight &amp; Logistics</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <!-- CASE STUDIES DROPDOWN -->
          <div class="fl-hnav-dd" data-dd="cases">
            <a class="fl-hnav-dd__trigger${active === "cases" ? " is-active" : ""}" href="case-studies.html"><span>Case Studies</span>${chevSvg()}</a>
            <div class="fl-hnav-pop fl-hnav-pop--cs" role="region" aria-label="Case studies menu">
              <div class="fl-hcs-grid">
                <a class="fl-hcs-card" href="case-study.html?id=fastenal-digital-eprocurement-inventory">
                  <img src="assets/img/cases/fastenal-cover-hq.svg?v=1" alt="Fastenal">
                  <div class="fl-hcs-card__txt"><span>Industrial Distributors</span><strong>Fastenal ERP &amp; Portal</strong></div>
                </a>
                <a class="fl-hcs-card" href="case-study-beesapp-rebuild.html">
                  <img src="assets/img/cases/beesapp-cover-v2.webp?v=3" alt="BeesApp">
                  <div class="fl-hcs-card__txt"><span>B2B Software &amp; SaaS</span><strong>BeesApp 4x API Rebuild</strong></div>
                </a>
                <a class="fl-hcs-card" href="case-study.html?id=apaale-freight-logistics-app">
                  <img src="assets/img/cases/apaale-cover.webp?v=4" alt="Apaale">
                  <div class="fl-hcs-card__txt"><span>Freight &amp; Logistics</span><strong>Apaale Driver &amp; Shipper</strong></div>
                </a>
                <a class="fl-hcs-card" href="case-study-chiltern-crm-seo.html">
                  <img src="assets/img/cases/chiltern-cover-v2.webp" alt="Chiltern Surface Co">
                  <div class="fl-hcs-card__txt"><span>CRM &amp; Local SEO</span><strong>Chiltern UnitBase CRM</strong></div>
                </a>
                <a class="fl-hcs-all" href="case-studies.html">
                  <span class="fl-hcs-all__ico">&rarr;</span>
                  <strong>Explore All Case Studies</strong>
                </a>
              </div>
            </div>
          </div>

          <a class="fl-hnav-link${active === "partners" ? " is-active" : ""}" href="partners.html">Partners</a>

          <!-- COMPANY DROPDOWN -->
          <div class="fl-hnav-dd" data-dd="company">
            <button class="fl-hnav-dd__trigger${active === "company" ? " is-active" : ""}" type="button" aria-expanded="false"><span>Company</span>${chevSvg()}</button>
            <div class="fl-hnav-pop fl-hnav-pop--co" role="region" aria-label="Company menu">
              <div class="fl-hco-grid">
                <div class="fl-hco-col">
                  <h5>Company</h5>
                  <a href="about.html" data-co-prev="about">About Futuriloop</a>
                  <a href="audit.html" data-co-prev="audit">Free 3-Min Site Audit</a>
                  <a href="blog.html" data-co-prev="blog">Playbooks &amp; Guides</a>
                  <a href="partners.html" data-co-prev="partners">Partner Program</a>
                  <a href="reviews.html" data-co-prev="reviews">4.9&#9733; Client Reviews</a>
                  <a href="faqs.html" data-co-prev="about">FAQs &amp; Ownership</a>
                </div>
                <div class="fl-hco-col">
                  <h5>Get in Touch</h5>
                  <a href="book.html">Book a Strategy Call</a>
                  <a href="contact.html">Contact Page</a>
                  <a href="locations.html">US Presence &amp; Hours</a>
                  <a href="careers.html">Careers</a>
                  <a href="mailto:support@futuriloop.com">support@futuriloop.com</a>
                </div>
                <div class="fl-hm-preview" data-co-preview>
                  <div class="fl-hm-preview__media">
                    <img src="assets/img/sectors/forward-deployed-engineering.jpg" alt="Futuriloop Engineering Team">
                    <span class="fl-hm-preview__metric">US LLC</span>
                  </div>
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

        <a class="fl-hnav-cta" href="contact.html">Get a Free Quote &rarr;</a>

        <button class="fl-hnav-mobbtn" type="button" id="flMobOpen" aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </div>
    `;

    // Wire Services 4-Pillar Tabs + Per-Card Hover Live Spotlight
    const svcLinks = header.querySelector("[data-svc-links]");
    const svcPrev = header.querySelector("[data-svc-preview]");
    const svcHeadLbl = header.querySelector("[data-svc-head-lbl]");
    const svcHeadLink = header.querySelector("[data-svc-head-link]");
    const svcTabs = Array.from(header.querySelectorAll("[data-svc-tab]"));

    function renderSvc(k) {
      const d = SERVICES_DATA[k] || SERVICES_DATA.software;
      svcTabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-svc-tab") === k));
      if (svcHeadLbl) svcHeadLbl.textContent = d.railTitle + " Capabilities";
      if (svcHeadLink) svcHeadLink.href = d.pillarHref;

      svcLinks.innerHTML = d.items.map((it, idx) => `
        <a class="fl-hm-card" href="${it.href}" data-svc-idx="${idx}">
          <span class="fl-hm-card__ico" aria-hidden="true">${ICONS[it.ico] || ICONS.code}</span>
          <span class="fl-hm-card__body">
            <span class="fl-hm-card__top">
              <span class="fl-hm-card__title">${it.label}</span>
              <span class="fl-hm-card__arr" aria-hidden="true">&#8599;</span>
            </span>
            <span class="fl-hm-card__sub">${it.sub}</span>
          </span>
        </a>
      `).join("");

      updatePreviewPanel(svcPrev, {
        img: d.img,
        metric: d.metric,
        ico: d.railIco,
        title: d.title,
        desc: d.desc,
        tags: d.tags,
        ctaHref: d.pillarHref,
        ctaText: d.ctaText
      });

      const cards = Array.from(svcLinks.querySelectorAll(".fl-hm-card"));
      cards.forEach((card) => {
        const activateItem = () => {
          const it = d.items[Number(card.getAttribute("data-svc-idx"))];
          if (!it) return;
          cards.forEach((c) => c.classList.toggle("is-hovered", c === card));
          updatePreviewPanel(svcPrev, {
            img: it.img || d.img,
            metric: it.metric || d.metric,
            ico: it.ico,
            title: it.label,
            desc: it.desc,
            tags: it.tags || d.tags,
            ctaHref: it.href,
            ctaText: "Open " + it.label
          });
        };
        card.addEventListener("mouseenter", activateItem);
        card.addEventListener("focus", activateItem);
      });
    }
    renderSvc("software");
    svcTabs.forEach((t) => {
      const k = t.getAttribute("data-svc-tab");
      t.addEventListener("mouseenter", () => renderSvc(k));
      t.addEventListener("focus", () => renderSvc(k));
      t.addEventListener("click", () => renderSvc(k));
    });

    // Wire Industries 3-Group Tabs + Per-Sector Hover Live Proof Spotlight
    const indLinks = header.querySelector("[data-ind-links]");
    const indPrev = header.querySelector("[data-ind-preview]");
    const indHeadLbl = header.querySelector("[data-ind-head-lbl]");
    const indHeadLink = header.querySelector("[data-ind-head-link]");
    const indTabs = Array.from(header.querySelectorAll("[data-ind-tab]"));

    function renderInd(k) {
      const d = INDUSTRIES_DATA[k] || INDUSTRIES_DATA.core;
      indTabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-ind-tab") === k));
      if (indHeadLbl) indHeadLbl.textContent = d.railTitle + " Sectors";
      if (indHeadLink) indHeadLink.href = d.ctaHref || "industries.html";

      indLinks.innerHTML = d.items.map((it, idx) => `
        <a class="fl-hm-card" href="${it.href}" data-ind-idx="${idx}">
          <span class="fl-hm-card__ico" aria-hidden="true">${ICONS[it.ico] || ICONS.layers}</span>
          <span class="fl-hm-card__body">
            <span class="fl-hm-card__top">
              <span class="fl-hm-card__title">${it.label}</span>
              <span class="fl-hm-card__arr" aria-hidden="true">&#8599;</span>
            </span>
            <span class="fl-hm-card__sub">${it.sub}</span>
            ${it.badge ? `<span class="fl-hm-card__pill">${it.badge}</span>` : ""}
          </span>
        </a>
      `).join("");

      updatePreviewPanel(indPrev, {
        img: d.img,
        metric: d.metric,
        ico: d.railIco,
        title: d.title,
        desc: d.desc,
        tags: d.tags,
        ctaHref: d.ctaHref || "industries.html",
        ctaText: d.ctaText
      });

      const cards = Array.from(indLinks.querySelectorAll(".fl-hm-card"));
      cards.forEach((card) => {
        const activateItem = () => {
          const it = d.items[Number(card.getAttribute("data-ind-idx"))];
          if (!it) return;
          cards.forEach((c) => c.classList.toggle("is-hovered", c === card));
          updatePreviewPanel(indPrev, {
            img: it.img || d.img,
            metric: it.badge || d.metric,
            ico: it.ico,
            title: it.label,
            desc: it.desc,
            tags: it.tags || d.tags,
            ctaHref: it.proofHref || it.href,
            ctaText: it.proofText || ("Open " + it.label)
          });
        };
        card.addEventListener("mouseenter", activateItem);
        card.addEventListener("focus", activateItem);
      });
    }
    renderInd("core");
    indTabs.forEach((t) => {
      const k = t.getAttribute("data-ind-tab");
      t.addEventListener("mouseenter", () => renderInd(k));
      t.addEventListener("focus", () => renderInd(k));
      t.addEventListener("click", () => renderInd(k));
    });

    // Wire Company dynamic preview
    const coPrev = header.querySelector("[data-co-preview]");
    header.querySelectorAll("[data-co-prev]").forEach((a) => {
      a.addEventListener("mouseenter", () => {
        const d = COMPANY_PREVIEWS[a.getAttribute("data-co-prev")];
        if (!d || !coPrev) return;
        coPrev.querySelector("img").src = d.img;
        coPrev.querySelector(".fl-hm-preview__ico").textContent = d.ico;
        coPrev.querySelector("strong").textContent = d.title;
        coPrev.querySelector("p").textContent = d.desc;
      });
    });

    // Wire Hover, Focus & Click open/close for all 5 dropdowns
    const dds = Array.from(header.querySelectorAll(".fl-hnav-dd"));
    const closeTimers = new Map();
    function closeAll(except) {
      dds.forEach((d) => {
        if (d !== except) {
          d.classList.remove("is-open");
          const btn = d.querySelector(".fl-hnav-dd__trigger");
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
        if (trig) trig.setAttribute("aria-expanded", "true");
      });
      dd.addEventListener("mouseleave", () => {
        if (window.innerWidth <= 1080) return;
        const t = setTimeout(() => {
          dd.classList.remove("is-open");
          if (trig) trig.setAttribute("aria-expanded", "false");
        }, 170);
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
      // Close popover cleanly on same-page hash navigation (e.g. clicking #sector-* while already on industries.html)
      dd.querySelectorAll(".fl-hnav-pop a").forEach((link) => {
        link.addEventListener("click", () => closeAll(null));
      });
    });

    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) closeAll(null);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll(null);
    });

    // Mobile drawer with expandable Services & Industries sub-menus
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
      <a class="fl-mob-link" href="index.html"><span>Home</span><span>&rsaquo;</span></a>
      <a class="fl-mob-link" href="about.html"><span>About</span><span>&rsaquo;</span></a>

      <div class="fl-mob-acc" data-mob-acc>
        <button class="fl-mob-acc__btn" type="button" aria-expanded="false">
          <span>Services</span><span data-mob-sign>+</span>
        </button>
        <div class="fl-mob-acc__panel">
          <a href="software-development.html"><span>Software &amp; SaaS</span><span>&#8599;</span></a>
          <a href="ai-solutions.html"><span>AI &amp; 48h Rescue</span><span>&#8599;</span></a>
          <a href="web-ecommerce.html"><span>Web &amp; E-Com</span><span>&#8599;</span></a>
          <a href="digital-marketing.html"><span>SEO &amp; Growth</span><span>&#8599;</span></a>
          <a href="branding-creative.html"><span>Brand &amp; UI/UX</span><span>&#8599;</span></a>
          <a href="social-media.html"><span>Social &amp; Video</span><span>&#8599;</span></a>
          <a href="dms-integrations.html"><span>ERP / DMS Sync</span><span>&#8599;</span></a>
          <a href="truck-lead-routing.html"><span>&lt;60s Lead SMS</span><span>&#8599;</span></a>
          <a class="fl-mob-sub-all" href="services.html">Explore All Services &rarr;</a>
        </div>
      </div>

      <div class="fl-mob-acc" data-mob-acc>
        <button class="fl-mob-acc__btn" type="button" aria-expanded="false">
          <span>Industries</span><span data-mob-sign>+</span>
        </button>
        <div class="fl-mob-acc__panel">
          <a href="industries.html#sector-industrial"><span>Industrial ERP</span><span>&#8599;</span></a>
          <a href="industries.html#sector-saas"><span>B2B SaaS</span><span>&#8599;</span></a>
          <a href="industries.html#sector-freight"><span>Freight &amp; GPS</span><span>&#8599;</span></a>
          <a href="industries.html#sector-automotive"><span>Automotive</span><span>&#8599;</span></a>
          <a href="industries.html#sector-mfg"><span>Manufacturing</span><span>&#8599;</span></a>
          <a href="industries.html#sector-ecom"><span>E-Commerce</span><span>&#8599;</span></a>
          <a href="industries.html#sector-telecom"><span>Voice AI</span><span>&#8599;</span></a>
          <a href="industries.html#sector-proptech"><span>Real Estate</span><span>&#8599;</span></a>
          <a class="fl-mob-sub-all" href="industries.html">View Full Sector Atlas &rarr;</a>
        </div>
      </div>

      <a class="fl-mob-link" href="products.html"><span>Products</span><span>&rsaquo;</span></a>
      <a class="fl-mob-link" href="case-studies.html"><span>Case Studies</span><span>&rsaquo;</span></a>
      <a class="fl-mob-link" href="partners.html"><span>Partners</span><span>&rsaquo;</span></a>
      <a class="fl-mob-link" href="blog.html"><span>Playbooks &amp; Guides</span><span>&rsaquo;</span></a>
      <a class="fl-mob-link" href="contact.html"><span>Contact</span><span>&rsaquo;</span></a>
      <div class="fl-hnav-drawer__foot">
        <a class="fl-mob-mail" href="mailto:support@futuriloop.com">support@futuriloop.com</a>
        <a class="fl-mob-cta" href="contact.html">Get a Free Quote &rarr;</a>
      </div>
    `;
    document.body.appendChild(drawer);

    drawer.querySelectorAll("[data-mob-acc]").forEach((acc) => {
      const btn = acc.querySelector(".fl-mob-acc__btn");
      const sign = acc.querySelector("[data-mob-sign]");
      btn.addEventListener("click", () => {
        const willOpen = !acc.classList.contains("is-open");
        drawer.querySelectorAll("[data-mob-acc]").forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".fl-mob-acc__btn").setAttribute("aria-expanded", "false");
          other.querySelector("[data-mob-sign]").textContent = "+";
        });
        acc.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        sign.textContent = willOpen ? "−" : "+";
      });
    });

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

  function highlightTargetSector() {
    const h = window.location.hash || "";
    if (!h.startsWith("#sector-")) return;
    const target = document.querySelector(h);
    if (!target) return;
    document.querySelectorAll(".ind-card.is-target-sector").forEach((el) => el.classList.remove("is-target-sector"));
    target.classList.add("is-target-sector");
    setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
    setTimeout(() => target.classList.remove("is-target-sector"), 4200);
  }

  function init() {
    injectStyles();
    const existingHeader = document.querySelector("header");
    if (existingHeader) {
      existingHeader.replaceWith(buildHeader());
    } else {
      document.body.prepend(buildHeader());
    }

    highlightTargetSector();
    window.addEventListener("hashchange", highlightTargetSector);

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
