/* ==========================================================================
   Futuriloop Sub-Services Catalog (All 39 Capabilities Across 6 Pillars)
   Powers service-detail.html?slug=<slug> with low-text, high-visual data.
   ========================================================================== */
(function () {
  "use strict";

  const T = {
    ts: ["TypeScript", "assets/img/tools/typescript.svg"],
    node: ["Node.js", "assets/img/tools/nodejs.svg"],
    next: ["Next.js", "assets/img/tools/nextjs.svg"],
    react: ["React", "assets/img/tools/react.svg"],
    pg: ["PostgreSQL", "assets/img/tools/postgresql.svg"],
    prisma: ["Prisma ORM", "assets/img/tools/prisma.svg"],
    stripe: ["Stripe", "assets/img/tools/stripe.svg"],
    redis: ["Redis", "assets/img/tools/redis.svg"],
    vercel: ["Vercel", "assets/img/tools/vercel.svg"],
    docker: ["Docker", "assets/img/tools/docker.svg"],
    k8s: ["Kubernetes", "assets/img/tools/kubernetes.svg"],
    azure: ["Azure", "assets/img/tools/azure.svg"],
    aws: ["AWS", "assets/img/tools/aws.svg"],
    flutter: ["Flutter", "assets/img/tools/flutter.svg"],
    rn: ["React Native", "assets/img/tools/react.svg"],
    openai: ["OpenAI", "assets/img/tools/openai.svg"],
    py: ["Python", "assets/img/tools/python.svg"],
    lc: ["LangChain", "assets/img/tools/langchain.svg"],
    supa: ["Supabase", "assets/img/tools/supabase.svg"],
    shopify: ["Shopify Plus", "assets/img/tools/shopify.svg"],
    woo: ["WooCommerce", "assets/img/tools/woocommerce.svg"],
    three: ["Three.js", "assets/img/tools/threejs.svg"],
    figma: ["Figma", "assets/img/tools/figma.svg"],
    ga4: ["GA4", "assets/img/tools/googleanalytics.svg"],
    gads: ["Google Ads", "assets/img/tools/googleads.svg"],
    meta: ["Meta Ads", "assets/img/tools/meta.svg"],
    hubspot: ["HubSpot", "assets/img/tools/hubspot.svg"],
    sf: ["Salesforce", "assets/img/tools/salesforce.svg"],
    semrush: ["SEMrush", "assets/img/tools/semrush.svg"],
    zapier: ["Zapier", "assets/img/tools/zapier.svg"],
    gql: ["GraphQL", "assets/img/tools/graphql.svg"],
    postman: ["Postman", "assets/img/tools/postman.svg"],
    pw: ["Playwright", "assets/img/tools/playwright.svg"],
    sentry: ["Sentry", "assets/img/tools/sentry.svg"],
    gh: ["GitHub Actions", "assets/img/tools/github.svg"],
    li: ["LinkedIn", "assets/img/tools/linkedin.svg"],
    ig: ["Instagram", "assets/img/tools/instagram.svg"],
    tt: ["TikTok", "assets/img/tools/tiktok.svg"],
    yt: ["YouTube", "assets/img/tools/youtube.svg"],
    pr: ["Premiere Pro", "assets/img/tools/premiere.svg"],
    ae: ["After Effects", "assets/img/tools/aftereffects.svg"],
    ai: ["Illustrator", "assets/img/tools/illustrator.svg"],
    looker: ["Looker", "assets/img/tools/looker.svg"],
    hotjar: ["Hotjar", "assets/img/tools/hotjar.svg"],
    tw: ["Tailwind CSS", "assets/img/tools/tailwindcss.svg"]
  };

  function makeItem(o) {
    return Object.assign({
      metrics: [
        { val: "48h", lbl: "Architecture & Kickoff" },
        { val: "100%", lbl: "Client-Owned GitHub" },
        { val: "4.9★", lbl: "Verified Delivery" }
      ],
      callouts: [
        "Ships working builds every Friday",
        "Zero agency lock-in — your repo & cloud",
        "Direct senior US-hours CTO squad"
      ],
      standards: [
        { tag: "SPEED", title: "Sub-Second UX", desc: "Engineered for Core Web Vitals and instant interaction." },
        { tag: "OWNERSHIP", title: "100% Owned IP", desc: "Every repo, pipeline, and cloud asset stays in your account." },
        { tag: "SECURITY", title: "Production Hardened", desc: "Role-based access, audit logs, and automated CI checks." },
        { tag: "CADENCE", title: "Weekly Friday Demos", desc: "Working production slices shipped every single week." }
      ],
      deliverables: [
        { ico: "◈", title: "Architecture Blueprint", desc: "Clean data models, API contracts, and cloud topology before code." },
        { ico: "⚡", title: "Core Production Build", desc: "Modular TypeScript/cloud codebase built for zero-downtime scale." },
        { ico: "⇄", title: "Live System Sync", desc: "Bidirectional CRM, ERP, DMS, and webhook integrations." },
        { ico: "✓", title: "Automated QA & Tests", desc: "End-to-end Playwright checks and CI/CD guardrails on every PR." },
        { ico: "↗", title: "Telemetry & Alerts", desc: "Real-time Sentry error tracking, uptime checks, and dashboards." },
        { ico: "∞", title: "Clean Handover & Docs", desc: "Runbooks, Loom walkthroughs, and zero-friction team onboarding." }
      ],
      steps: [
        { num: "01", title: "Audit & Spec Lock", desc: "Map workflows, bottlenecks, and exact KPI targets in 48 hours.", badge: "DATA BEFORE CODE" },
        { num: "02", title: "Interactive Prototype", desc: "Approve live UI flows and data schemas before heavy build.", badge: "STRUCTURE LOCKED" },
        { num: "03", title: "Friday Sprint Ships", desc: "Senior engineers deploy tested production slices every Friday.", badge: "WEEKLY DEMOS" },
        { num: "04", title: "Launch & Scale", desc: "Zero-downtime cutover, monitoring, and full team handover.", badge: "100% OWNED IP" }
      ],
      included: [
        "100% client-owned GitHub repository & cloud accounts",
        "Dedicated senior engineer + fractional CTO oversight",
        "Live staging preview URL updated every Friday",
        "Automated CI/CD deployment & rollback safety",
        "Direct Slack channel during US business hours",
        "30-day post-launch warranty & performance tuning"
      ],
      faqs: [
        { q: "How fast can Futuriloop start?", a: "We kick off architecture and repository setup within 48 hours, and ship your first working staging build by the first Friday." },
        { q: "Do we keep 100% ownership of the code and accounts?", a: "Yes — every repository, cloud resource, domain, and API key lives inside your organization from commit one." },
        { q: "Can you rescue or upgrade an existing system instead of rebuilding?", a: "Absolutely. We use zero-downtime strangler migrations so your live users never experience an outage while we modernize." },
        { q: "How does pricing work?", a: "Transparent fixed-scope sprints or month-to-month dedicated pods — zero long-term lock-in contracts." }
      ],
      caseId: "beesapp-platform-system-rebuild",
      caseLabel: "BeesApp 4x API Rebuild"
    }, o);
  }

  const ITEMS = [
    /* ===== 1. SOFTWARE DEVELOPMENT (9) ===== */
    makeItem({
      slug: "custom-software-internal-portals",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Custom Software &", accent: "Internal Portals.",
      lead: "Bespoke ERPs, dealer portals, and operational tools engineered around how your team actually runs — zero off-the-shelf bloat.",
      img: "assets/img/services/sv-saas.jpg?v=1",
      tools: [T.ts, T.node, T.prisma, T.pg, T.react, T.azure],
      metrics: [{ val: "4x", lbl: "Faster Ops Workflows" }, { val: "0", lbl: "Spreadsheet Handoffs" }, { val: "100%", lbl: "Owned Source Code" }],
      caseId: "fastenal-digital-eprocurement-inventory", caseLabel: "Fastenal B2B Portal & ERP"
    }),
    makeItem({
      slug: "web-applications-dashboards",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Web Applications &", accent: "Live Dashboards.",
      lead: "Sub-second browser apps for quoting, bookings, fleet tracking, and real-time analytics that feel instant on desktop and mobile.",
      img: "assets/img/cases/beesapp-cover-v2.webp?v=3",
      tools: [T.next, T.react, T.pg, T.ts, T.tw, T.vercel],
      metrics: [{ val: "<200ms", lbl: "API Response" }, { val: "99.9%", lbl: "Uptime SLA" }, { val: "4x", lbl: "Query Speedup" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "BeesApp Platform Rebuild"
    }),
    makeItem({
      slug: "saas-product-engineering",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Multi-Tenant", accent: "SaaS Engineering.",
      lead: "Row-level tenant isolation, Stripe subscriptions, RBAC, and zero-downtime architecture built to scale from MVP to enterprise ARR.",
      img: "assets/img/services/sv-saas.jpg?v=1",
      tools: [T.next, T.vercel, T.stripe, T.redis, T.pg, T.ts],
      metrics: [{ val: "RLS", lbl: "Tenant Isolation" }, { val: "2-4 wks", lbl: "First Live Release" }, { val: "99.95%", lbl: "Cloud Uptime" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "BeesApp Multi-Tenant SaaS"
    }),
    makeItem({
      slug: "ios-android-mobile-apps",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "iOS & Android", accent: "Mobile Apps.",
      lead: "Offline-ready native and cross-platform apps for drivers, field crews, and consumers — engineered for smooth App Store & Play launches.",
      img: "assets/img/services/sv-mobile.jpg?v=1",
      tools: [T.rn, T.flutter, T.ts, T.node, T.pg, T.sentry],
      metrics: [{ val: "60fps", lbl: "Native Smoothness" }, { val: "Offline", lbl: "Queue & Sync" }, { val: "2 Stores", lbl: "iOS & Android Live" }],
      caseId: "apaale-freight-logistics-app", caseLabel: "Apaale Driver & Shipper Apps"
    }),
    makeItem({
      slug: "apis-crm-dms-integrations",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "APIs, CRM &", accent: "DMS Integrations.",
      lead: "Eliminate manual double-entry by syncing inventory feeds, SAP/Epicor ERP, Karmak/Procede DMS, HubSpot, and Salesforce in real time.",
      img: "assets/img/service-dms.jpg",
      tools: [T.gql, T.postman, T.zapier, T.hubspot, T.sf, T.node],
      metrics: [{ val: "<15s", lbl: "Real-Time Sync" }, { val: "0", lbl: "Manual CSV Imports" }, { val: "99.9%", lbl: "Webhook Delivery" }],
      caseId: "motion-industries-mro-dispatch", caseLabel: "Motion MRO & ERP Sync"
    }),
    makeItem({
      slug: "cloud-infrastructure-devops",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Cloud Infrastructure", accent: "& DevOps.",
      lead: "Infrastructure-as-Code on AWS, Azure, and GCP with zero-downtime CI/CD pipelines, autoscaling, and automated encrypted backups.",
      img: "assets/img/services/sv-squad.jpg?v=2",
      tools: [T.azure, T.aws, T.docker, T.k8s, T.gh, T.sentry],
      metrics: [{ val: "0ms", lbl: "Deploy Downtime" }, { val: "-40%", lbl: "Cloud Spend Cut" }, { val: "Daily", lbl: "Encrypted Backups" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "BeesApp Cloud Rebuild"
    }),
    makeItem({
      slug: "data-pipelines-bi-analytics",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Data Pipelines &", accent: "BI Analytics.",
      lead: "Clean ETL pipelines and executive dashboards unifying revenue, fleet utilization, ad attribution, and margin visibility in one screen.",
      img: "assets/img/cases/beesapp-dashboard.webp",
      tools: [T.py, T.pg, T.looker, T.redis, T.aws, T.ga4],
      metrics: [{ val: "Live", lbl: "Executive KPIs" }, { val: "100%", lbl: "Source Reconciliation" }, { val: "Sub-1s", lbl: "Report Queries" }],
      caseId: "fastenal-digital-eprocurement-inventory", caseLabel: "Fastenal Inventory Telemetry"
    }),
    makeItem({
      slug: "security-automated-qa-care",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Security, QA &", accent: "Ongoing Care.",
      lead: "End-to-end Playwright test suites, OWASP hardening, dependency patching, and 24/7 uptime monitoring so releases never break production.",
      img: "assets/img/services/sv-rescue.jpg?v=1",
      tools: [T.pw, T.sentry, T.gh, T.docker, T.ts, T.azure],
      metrics: [{ val: "E2E", lbl: "Automated CI Tests" }, { val: "24/7", lbl: "Error Alerting" }, { val: "OWASP", lbl: "Security Hardened" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "Zero-Downtime QA Rescue"
    }),
    makeItem({
      slug: "rapid-prototyping-mvp-sprints",
      pillar: "Software Development", pillarHref: "software-development.html",
      title: "Rapid Prototyping &", accent: "MVP Sprints.",
      lead: "Go from napkin idea to investor-ready clickable prototype and working v1 software in weeks — built on clean, production-grade code.",
      img: "assets/img/services/sv-saas.jpg?v=1",
      tools: [T.figma, T.next, T.supa, T.stripe, T.vercel, T.ts],
      metrics: [{ val: "2-4 wks", lbl: "Live MVP Launch" }, { val: "0", lbl: "Throwaway Code" }, { val: "100%", lbl: "Investor Ready" }],
      caseId: "apaale-freight-logistics-app", caseLabel: "Apaale MVP to Production"
    }),

    /* ===== 2. AI SOLUTIONS (6) ===== */
    makeItem({
      slug: "autonomous-ai-agents-workflows",
      pillar: "AI Solutions", pillarHref: "ai-solutions.html",
      title: "Autonomous AI", accent: "Agents & Workflows.",
      lead: "Multi-step tool-calling AI agents wired directly into your CRM, ERP, and calendar — automating triage, quoting, and follow-ups 24/7.",
      img: "assets/img/services/sv-llm.jpg?v=1",
      tools: [T.openai, T.py, T.lc, T.node, T.pg, T.zapier],
      metrics: [{ val: "24/7", lbl: "Autonomous Execution" }, { val: "<500ms", lbl: "Tool Call Latency" }, { val: "Zero", lbl: "Hallucinated Actions" }],
      caseId: "3cx-call-control-api-openai-realtime-agent", caseLabel: "3CX Realtime Voice AI Agent"
    }),
    makeItem({
      slug: "rag-knowledge-assistants",
      pillar: "AI Solutions", pillarHref: "ai-solutions.html",
      title: "RAG Knowledge", accent: "Assistants.",
      lead: "Private semantic search over your SOPs, parts catalogs, and technical manuals with cited answers and strict role-based permissions.",
      img: "assets/img/services/sv-llm.jpg?v=1",
      tools: [T.openai, T.pg, T.py, T.lc, T.supa, T.ts],
      metrics: [{ val: "100%", lbl: "Source Cited" }, { val: "Private", lbl: "Zero Data Training" }, { val: "<1s", lbl: "Vector Retrieval" }],
      caseId: "ai-spec-sheet-parser", caseLabel: "Production AI Extraction"
    }),
    makeItem({
      slug: "document-invoice-spec-parsers",
      pillar: "AI Solutions", pillarHref: "ai-solutions.html",
      title: "Document, Invoice &", accent: "Spec Parsers.",
      lead: "Turn messy 300-line RFQ PDFs, invoices, and BOLs into structured JSON synced directly into your ERP with 94.6%+ verified accuracy.",
      img: "assets/img/services/sv-parser.jpg?v=1",
      tools: [T.py, T.openai, T.pg, T.node, T.aws, T.postman],
      metrics: [{ val: "94.6%", lbl: "Verified Accuracy" }, { val: "10x", lbl: "Faster RFQ Quoting" }, { val: "JSON", lbl: "Schema Validated" }],
      caseId: "ai-spec-sheet-parser", caseLabel: "94.6% AI Spec Sheet Parser"
    }),
    makeItem({
      slug: "ai-customer-sales-assistants",
      pillar: "AI Solutions", pillarHref: "ai-solutions.html",
      title: "AI Customer &", accent: "Sales Assistants.",
      lead: "Sub-500ms voice and chat agents that answer calls, check live inventory, book appointments, and push qualified leads into your CRM.",
      img: "assets/img/services/sv-routing.jpg?v=1",
      tools: [T.openai, T.node, T.hubspot, T.sf, T.pg, T.redis],
      metrics: [{ val: "<500ms", lbl: "Voice Response" }, { val: "24/7", lbl: "After-Hours Capture" }, { val: "Live", lbl: "Inventory Lookup" }],
      caseId: "3cx-call-control-api-openai-realtime-agent", caseLabel: "3CX + OpenAI Voice Agent"
    }),
    makeItem({
      slug: "embedded-product-ai-features",
      pillar: "AI Solutions", pillarHref: "ai-solutions.html",
      title: "Embedded Product", accent: "AI Features.",
      lead: "Ship native AI copilots, smart summaries, and automated workflows directly inside your existing SaaS product without slowing down your UI.",
      img: "assets/img/services/sv-saas.jpg?v=1",
      tools: [T.openai, T.next, T.ts, T.redis, T.pg, T.vercel],
      metrics: [{ val: "Stream", lbl: "Real-Time Tokens" }, { val: "2 wks", lbl: "First AI Feature" }, { val: "Capped", lbl: "Per-Tenant Spend" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "SaaS AI Integration"
    }),
    makeItem({
      slug: "ai-guardrails-evals-cost-control",
      pillar: "AI Solutions", pillarHref: "ai-solutions.html",
      title: "AI Guardrails, Evals", accent: "& Cost Control.",
      lead: "Rescue hallucinating prototypes with automated eval suites, strict JSON output schemas, prompt caching, and 60% lower token bills.",
      img: "assets/img/services/sv-rescue.jpg?v=1",
      tools: [T.py, T.openai, T.pw, T.sentry, T.redis, T.gh],
      metrics: [{ val: "48h", lbl: "Rescue Turnaround" }, { val: "-60%", lbl: "LLM Token Cost" }, { val: "0", lbl: "Ungrounded Claims" }],
      caseId: "3cx-call-control-api-openai-realtime-agent", caseLabel: "Production AI Guardrails"
    }),

    /* ===== 3. WEB & E-COMMERCE (6) ===== */
    makeItem({
      slug: "high-converting-business-websites",
      pillar: "Web & E-Commerce", pillarHref: "web-ecommerce.html",
      title: "High-Converting", accent: "Business Websites.",
      lead: "Sub-second marketing sites engineered for Core Web Vitals, technical SEO, and measurable lead capture — zero bloated templates.",
      img: "assets/img/services/sv-ecom.jpg?v=1",
      tools: [T.next, T.tw, T.figma, T.vercel, T.ga4, T.semrush],
      metrics: [{ val: "95+", lbl: "Lighthouse Score" }, { val: "<1s", lbl: "First Contentful Paint" }, { val: "+68%", lbl: "Lead Conversion Lift" }],
      caseId: "chiltern-surface-co-crm-seo", caseLabel: "Chiltern Connected Web & SEO"
    }),
    makeItem({
      slug: "shopify-shopify-plus-stores",
      pillar: "Web & E-Commerce", pillarHref: "web-ecommerce.html",
      title: "Shopify &", accent: "Shopify Plus Stores.",
      lead: "Bespoke Liquid and headless storefronts engineered for lightning-fast mobile checkout, ERP inventory sync, and higher AOV.",
      img: "assets/img/services/sv-ecom.jpg?v=1",
      tools: [T.shopify, T.react, T.stripe, T.ga4, T.meta, T.hotjar],
      metrics: [{ val: "+142%", lbl: "Revenue Growth" }, { val: "Sub-1s", lbl: "Product Page Speed" }, { val: "Live", lbl: "ERP Stock Sync" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Khayest +142% Ecommerce"
    }),
    makeItem({
      slug: "interactive-3d-webgl-websites",
      pillar: "Web & E-Commerce", pillarHref: "web-ecommerce.html",
      title: "Interactive 3D &", accent: "WebGL Websites.",
      lead: "Memorable Three.js product configurators and GPU-accelerated scroll experiences that stay silky smooth at 60fps on mobile.",
      img: "assets/img/services/sv-ux.jpg?v=1",
      tools: [T.three, T.react, T.next, T.figma, T.tw, T.vercel],
      metrics: [{ val: "60fps", lbl: "GPU Smoothness" }, { val: "2.4x", lbl: "Time on Page" }, { val: "Mobile", lbl: "Optimized Shaders" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Interactive Brand Showcase"
    }),
    makeItem({
      slug: "headless-woocommerce-platforms",
      pillar: "Web & E-Commerce", pillarHref: "web-ecommerce.html",
      title: "Headless &", accent: "WooCommerce Builds.",
      lead: "Decoupled Next.js storefronts paired with WooCommerce or custom B2B catalogs for enterprise speed and contract-tier pricing.",
      img: "assets/img/services/sv-ecom.jpg?v=1",
      tools: [T.next, T.woo, T.stripe, T.redis, T.pg, T.vercel],
      metrics: [{ val: "3x", lbl: "Faster Load Times" }, { val: "B2B", lbl: "Tiered Pricing" }, { val: "0", lbl: "Plugin Bloat" }],
      caseId: "fastenal-digital-eprocurement-inventory", caseLabel: "Enterprise B2B Storefront"
    }),
    makeItem({
      slug: "commercial-dealer-catalog-sites",
      pillar: "Web & E-Commerce", pillarHref: "web-ecommerce.html",
      title: "Commercial Dealer &", accent: "Catalog Sites.",
      lead: "VIN/GVWR/upfit inventory search synced live with your DMS so sold trucks vanish automatically and buyers quote in 2 clicks.",
      img: "assets/img/hero-truck-lot.jpg",
      tools: [T.next, T.pg, T.hubspot, T.gads, T.ga4, T.semrush],
      metrics: [{ val: "<15s", lbl: "SMS Rep Routing" }, { val: "Live", lbl: "DMS Inventory Sync" }, { val: "7 Days", lbl: "Launch Guarantee" }],
      caseId: "commercial-truck-dealers", caseLabel: "Commercial Truck Dealer Platform"
    }),
    makeItem({
      slug: "checkout-cro-custom-store-apps",
      pillar: "Web & E-Commerce", pillarHref: "web-ecommerce.html",
      title: "Checkout CRO &", accent: "Custom Store Apps.",
      lead: "Heatmap-backed checkout optimization, custom bundles, B2B quote-to-cart apps, and server-side conversion tracking.",
      img: "assets/img/sectors/retail-ecommerce.jpg?v=1",
      tools: [T.shopify, T.hotjar, T.ga4, T.stripe, T.ts, T.node],
      metrics: [{ val: "+34%", lbl: "Checkout Lift" }, { val: "100%", lbl: "Server Attribution" }, { val: "A/B", lbl: "Verified Wins" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Checkout CRO & Growth"
    }),

    /* ===== 4. DIGITAL MARKETING (6) ===== */
    makeItem({
      slug: "technical-local-seo",
      pillar: "Digital Marketing", pillarHref: "digital-marketing.html",
      title: "Technical &", accent: "Local SEO.",
      lead: "Clean site architecture, Core Web Vitals, programmatic geo-landing pages, and JSON-LD schema that capture high-intent buyers.",
      img: "assets/img/services/sv-seo.jpg?v=1",
      tools: [T.semrush, T.ga4, T.next, T.vercel, T.looker, T.hubspot],
      metrics: [{ val: "238+", lbl: "Ranked Geo-Pages" }, { val: "0 Drop", lbl: "Migration Safety" }, { val: "Top 3", lbl: "High-Intent Terms" }],
      caseId: "chiltern-surface-co-crm-seo", caseLabel: "238-Page Technical SEO"
    }),
    makeItem({
      slug: "google-ads-high-intent-search",
      pillar: "Digital Marketing", pillarHref: "digital-marketing.html",
      title: "Google Ads &", accent: "High-Intent Search.",
      lead: "Tightly segmented Search & Shopping campaigns wired directly to offline CRM revenue so Google bids on real closed deals.",
      img: "assets/img/services/sv-ads.jpg?v=1",
      tools: [T.gads, T.ga4, T.hubspot, T.looker, T.hotjar, T.zapier],
      metrics: [{ val: "4.2x", lbl: "Verified ROAS" }, { val: "CRM", lbl: "Offline Conversion Sync" }, { val: "-38%", lbl: "Wasted Ad Spend" }],
      caseId: "commercial-truck-dealers", caseLabel: "Ad-to-CRM Attribution"
    }),
    makeItem({
      slug: "meta-linkedin-paid-acquisition",
      pillar: "Digital Marketing", pillarHref: "digital-marketing.html",
      title: "Meta & LinkedIn", accent: "Paid Acquisition.",
      lead: "Thumb-stopping B2B & DTC paid funnels combining creative testing, server-side CAPI tracking, and instant lead qualification.",
      img: "assets/img/services/sv-ads.jpg?v=1",
      tools: [T.meta, T.li, T.ga4, T.hubspot, T.figma, T.looker],
      metrics: [{ val: "CAPI", lbl: "Server-Side Tracking" }, { val: "Weekly", lbl: "Creative Sprints" }, { val: "2.8x", lbl: "Pipeline Velocity" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Paid Social Scaling"
    }),
    makeItem({
      slug: "conversion-rate-optimization-cro",
      pillar: "Digital Marketing", pillarHref: "digital-marketing.html",
      title: "Conversion Rate", accent: "Optimization (CRO).",
      lead: "Turn existing traffic into booked calls and orders through session recordings, funnel tear-downs, and high-velocity A/B tests.",
      img: "assets/img/services/sv-ux.jpg?v=1",
      tools: [T.hotjar, T.ga4, T.figma, T.next, T.looker, T.tw],
      metrics: [{ val: "+45%", lbl: "Form Submissions" }, { val: "10-Pt", lbl: "Friction Audit" }, { val: "14 Days", lbl: "First Test Live" }],
      caseId: "chiltern-surface-co-crm-seo", caseLabel: "Conversion Funnel Rebuild"
    }),
    makeItem({
      slug: "instant-lead-routing-crm-flows",
      pillar: "Digital Marketing", pillarHref: "digital-marketing.html",
      title: "Instant Lead Routing", accent: "& CRM Flows.",
      lead: "Every web form, call, and after-hours quote hits the right sales rep via SMS & CRM in under 15 seconds — zero leads dropped.",
      img: "assets/img/services/sv-routing.jpg?v=1",
      tools: [T.hubspot, T.sf, T.zapier, T.node, T.postman, T.ga4],
      metrics: [{ val: "<15s", lbl: "Rep SMS Alert" }, { val: "7 Days", lbl: "Live Guarantee" }, { val: "100%", lbl: "Zero Lost Quotes" }],
      caseId: "commercial-truck-dealers", caseLabel: "7-Day Lead Rescue SMS"
    }),
    makeItem({
      slug: "content-strategy-digital-pr",
      pillar: "Digital Marketing", pillarHref: "digital-marketing.html",
      title: "Content Strategy &", accent: "Digital PR.",
      lead: "Authority engineering guides, case studies, and comparison hubs that rank on Google and get cited by AI answer engines.",
      img: "assets/img/services/sv-seo.jpg?v=1",
      tools: [T.semrush, T.ga4, T.li, T.figma, T.next, T.looker],
      metrics: [{ val: "GEO", lbl: "AI Search Ready" }, { val: "0 Fluff", lbl: "Engineer-Written" }, { val: "3x", lbl: "Organic Pipeline" }],
      caseId: "chiltern-surface-co-crm-seo", caseLabel: "Organic Authority Growth"
    }),

    /* ===== 5. BRANDING & CREATIVE (6) ===== */
    makeItem({
      slug: "logo-marks-visual-identity",
      pillar: "Branding & Creative", pillarHref: "branding-creative.html",
      title: "Logo Marks &", accent: "Visual Identity.",
      lead: "Distinctive, geometric brand marks, color systems, and typography built to look unmistakable on web, apps, and physical signage.",
      img: "assets/img/services/sv-brand.jpg?v=1",
      tools: [T.figma, T.ai, T.ae, T.pr, T.tw, T.next],
      metrics: [{ val: "SVG", lbl: "Pixel-Crisp Vectors" }, { val: "Dark+Light", lbl: "Adaptive Lockups" }, { val: "100%", lbl: "Full Source Files" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Brand Identity System"
    }),
    makeItem({
      slug: "brand-guidelines-playbooks",
      pillar: "Branding & Creative", pillarHref: "branding-creative.html",
      title: "Brand Guidelines &", accent: "Design Playbooks.",
      lead: "Practical brand books with live Figma tokens, contrast rules, and ready-to-use templates so every team stays visually consistent.",
      img: "assets/img/services/sv-brand.jpg?v=1",
      tools: [T.figma, T.ai, T.tw, T.next, T.li, T.ig],
      metrics: [{ val: "Tokens", lbl: "Figma-to-Code Ready" }, { val: "WCAG", lbl: "Contrast Verified" }, { val: "1 Kit", lbl: "Company-Wide System" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Design System Playbook"
    }),
    makeItem({
      slug: "product-website-ui-ux-design",
      pillar: "Branding & Creative", pillarHref: "branding-creative.html",
      title: "Product & Website", accent: "UI/UX Design.",
      lead: "Conversion-focused Figma interfaces, interactive prototypes, and component libraries engineered for effortless developer handoff.",
      img: "assets/img/services/sv-ux.jpg?v=1",
      tools: [T.figma, T.hotjar, T.tw, T.react, T.next, T.ai],
      metrics: [{ val: "Auto-Layout", lbl: "Dev-Ready Figma" }, { val: "All States", lbl: "Hover/Error/Empty" }, { val: "Mobile", lbl: "Responsive First" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "SaaS UI/UX Overhaul"
    }),
    makeItem({
      slug: "performance-ad-creative-kits",
      pillar: "Branding & Creative", pillarHref: "branding-creative.html",
      title: "Performance Ad", accent: "Creative Kits.",
      lead: "Scroll-stopping static and motion ad packs engineered around hooks, proof, and offer clarity to lower CAC across Meta and LinkedIn.",
      img: "assets/img/services/sv-ads.jpg?v=1",
      tools: [T.figma, T.ae, T.pr, T.meta, T.li, T.gads],
      metrics: [{ val: "15+", lbl: "Ad Variants / Sprint" }, { val: "9:16+1:1", lbl: "All Placement Ratios" }, { val: "2.1x", lbl: "CTR Lift" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Performance Ad Scaling"
    }),
    makeItem({
      slug: "investor-pitch-decks-sales-kits",
      pillar: "Branding & Creative", pillarHref: "branding-creative.html",
      title: "Investor Pitch Decks", accent: "& Sales Kits.",
      lead: "Sharp narrative structure, custom data visuals, and executive slide systems that help founders close seed rounds and enterprise deals.",
      img: "assets/img/services/sv-brand.jpg?v=1",
      tools: [T.figma, T.ai, T.looker, T.li, T.pr, T.ae],
      metrics: [{ val: "15-20", lbl: "High-Impact Slides" }, { val: "Editable", lbl: "Figma & PPTX" }, { val: "5 Days", lbl: "Fast Turnaround" }],
      caseId: "beesapp-platform-system-rebuild", caseLabel: "Enterprise Pitch Deck"
    }),
    makeItem({
      slug: "fashion-retail-packaging-direction",
      pillar: "Branding & Creative", pillarHref: "branding-creative.html",
      title: "Fashion, Retail &", accent: "Packaging Direction.",
      lead: "Editorial art direction, unboxing systems, and lookbook layouts crafted for luxury retail and high-margin DTC brands.",
      img: "assets/img/sectors/retail-ecommerce.jpg?v=1",
      tools: [T.ai, T.figma, T.shopify, T.ig, T.pr, T.ae],
      metrics: [{ val: "Print", lbl: "CMYK Die-Lines" }, { val: "Editorial", lbl: "Lookbook Systems" }, { val: "+142%", lbl: "DTC Brand Lift" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Khayest Editorial Brand"
    }),

    /* ===== 6. SOCIAL MEDIA (6) ===== */
    makeItem({
      slug: "short-form-video-reels-production",
      pillar: "Social Media", pillarHref: "social-media.html",
      title: "Short-Form Video &", accent: "Reels Production.",
      lead: "Hook-first editing, crisp motion graphics, and captions built to hold retention across Instagram Reels, TikTok, and YouTube Shorts.",
      img: "assets/img/services/sv-social-all.svg?v=2",
      tools: [T.pr, T.ae, T.ig, T.tt, T.yt, T.figma],
      metrics: [{ val: "3s Hook", lbl: "Retention Engineered" }, { val: "4K", lbl: "Crisp Captions & SFX" }, { val: "Weekly", lbl: "Batch Delivery" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Short-Form Growth Engine"
    }),
    makeItem({
      slug: "instagram-tiktok-growth-engines",
      pillar: "Social Media", pillarHref: "social-media.html",
      title: "Instagram & TikTok", accent: "Growth Engines.",
      lead: "Consistent multi-format content calendars, carousel systems, and analytics sprints that turn followers into qualified inbound leads.",
      img: "assets/img/services/sv-social-all.svg?v=2",
      tools: [T.ig, T.tt, T.meta, T.figma, T.pr, T.ga4],
      metrics: [{ val: "Organic", lbl: "Compounding Reach" }, { val: "Weekly", lbl: "Analytics Review" }, { val: "DM", lbl: "Lead Capture Flows" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Social Commerce Funnel"
    }),
    makeItem({
      slug: "founder-led-linkedin-authority",
      pillar: "Social Media", pillarHref: "social-media.html",
      title: "Founder-Led", accent: "LinkedIn Authority.",
      lead: "Executive positioning, real engineering case breakdowns, and visual carousels that attract B2B buyers and enterprise partnerships.",
      img: "assets/img/services/sv-social-all.svg?v=2",
      tools: [T.li, T.figma, T.hubspot, T.ga4, T.pr, T.ai],
      metrics: [{ val: "B2B", lbl: "Decision-Maker Reach" }, { val: "0 Fluff", lbl: "Real Proof Posts" }, { val: "Inbound", lbl: "Booked CTO Calls" }],
      caseId: "chiltern-surface-co-crm-seo", caseLabel: "B2B Authority Pipeline"
    }),
    makeItem({
      slug: "creator-influencer-partnerships",
      pillar: "Social Media", pillarHref: "social-media.html",
      title: "Creator & Influencer", accent: "Partnerships.",
      lead: "End-to-end UGC creator sourcing, creative briefs, whitelisting rights, and ROI tracking — turning authentic content into scalable ads.",
      img: "assets/img/services/sv-social-all.svg?v=2",
      tools: [T.ig, T.tt, T.yt, T.meta, T.shopify, T.ga4],
      metrics: [{ val: "UGC", lbl: "Ad-Ready Rights" }, { val: "Tracked", lbl: "Creator Attribution" }, { val: "3x", lbl: "Thumb-Stop Rate" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Creator Ad Scaling"
    }),
    makeItem({
      slug: "community-dm-conversion-funnels",
      pillar: "Social Media", pillarHref: "social-media.html",
      title: "Community & DM", accent: "Conversion Funnels.",
      lead: "Automated keyword-triggered DM flows and CRM routing that turn comments and story replies into booked calls in seconds.",
      img: "assets/img/services/sv-routing.jpg?v=1",
      tools: [T.ig, T.meta, T.hubspot, T.zapier, T.openai, T.ga4],
      metrics: [{ val: "<10s", lbl: "Automated DM Reply" }, { val: "CRM", lbl: "Direct Lead Sync" }, { val: "24/7", lbl: "Comment-to-Call" }],
      caseId: "commercial-truck-dealers", caseLabel: "Instant Lead Routing"
    }),
    makeItem({
      slug: "paid-social-creative-pipeline",
      pillar: "Social Media", pillarHref: "social-media.html",
      title: "Paid Social", accent: "Creative Pipeline.",
      lead: "Continuous weekly ad-creative production and hook testing so your Meta, TikTok, and LinkedIn campaigns never hit ad fatigue.",
      img: "assets/img/services/sv-ads.jpg?v=1",
      tools: [T.meta, T.tt, T.li, T.ae, T.pr, T.figma],
      metrics: [{ val: "Weekly", lbl: "Fresh Ad Batches" }, { val: "Zero", lbl: "Creative Fatigue" }, { val: "ROAS", lbl: "Data-Driven Hooks" }],
      caseId: "khayest-fashion-ecommerce-growth", caseLabel: "Paid Creative Pipeline"
    })
  ];

  window.FL_SUB_SERVICES = ITEMS;
  window.FL_SUB_SERVICE_MAP = {};
  ITEMS.forEach(function (it) { window.FL_SUB_SERVICE_MAP[it.slug] = it; });

  // Helper to match any card H3 text cleanly to its slug
  window.flSlugifySubService = function (title) {
    const norm = String(title || "").toLowerCase().replace(/&amp;/g, "&").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (window.FL_SUB_SERVICE_MAP[norm]) return norm;
    const found = ITEMS.find(function (it) {
      return it.slug.indexOf(norm) !== -1 || norm.indexOf(it.slug) !== -1;
    });
    return found ? found.slug : ITEMS[0].slug;
  };
})();
