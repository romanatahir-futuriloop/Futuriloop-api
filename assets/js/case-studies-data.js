/* ==========================================================================
   Futuriloop Case Studies Dataset (All 26 Hoop Parity Cases + Truck Dealers)
   ========================================================================== */
(function () {
  "use strict";

  const CASES = [
    {
      id: "fastenal-digital-eprocurement-inventory",
      title: "Fastenal: Digital E-Procurement, ERP Punchout & Connected Inventory",
      cats: ["Development", "Operations", "Consulting"],
      catText: "Development, Operations, Consulting",
      cover: "assets/img/cases/fastenal-cover-hq.svg?v=1",
      client: "Fastenal",
      industry: "Industrial Distributors",
      timeline: "Enterprise ERP & Portal",
      outcome: "61%+ Digital Revenue",
      lead: "Industrial buyers faced recurring fastener and MRO stockouts while manual phone/email re-orders slowed branch teams. Connecting B2B e-commerce, SAP Ariba ERP punchout, and automated FASTBin inventory sensors shifted over 61% of total revenue to digital channels.",
      kpis: [
        ["61%+", "Digital Revenue", "Total company revenue driven through connected digital channels."],
        ["~30%", "E-Commerce Share", "E-procurement & web orders scaled up from 5.5% baseline."],
        ["SAP Ariba", "ERP Punchout", "Direct EDI & punchout links into enterprise buyer ERPs."],
        ["0", "Line Stockouts", "Automated FASTBin & FASTVend replenishment on factory floors."]
      ],
      beforeTitle: "Before: Manual Re-Ordering & Stockouts",
      beforeItems: [
        "Plant buyers relied on phone calls, emails, and manual ERP lookups for routine MRO replenishment.",
        "Disconnected inventory across branches caused costly production-line stockouts.",
        "Sales teams spent hours re-keying repeat orders instead of growing strategic accounts."
      ],
      afterTitle: "After: Connected E-Procurement & Auto-Replenish",
      afterItems: [
        "Direct EDI and SAP Ariba punchout connected buyer procurement straight to live inventory.",
        "Automated FASTBin sensors triggered instant restocks before bins ran empty.",
        "Digital footprint scaled past 61% of total revenue with frictionless self-service."
      ],
      flow: [
        ["01", "ERP & Catalog Audit", "Mapped multi-warehouse SKUs, contract pricing, and buyer ERP workflows."],
        ["02", "Punchout & EDI Layer", "Connected customer SAP Ariba and procurement portals directly to core ERP."],
        ["03", "Sensor Integration", "Wired FASTBin & FASTVend point-of-use units to auto-trigger replenishment."],
        ["04", "B2B Portal Launch", "Shipped fast self-service re-ordering with live branch stock visibility."],
        ["05", "Digital Scale", "Grew digital revenue share past 61% while eliminating manual order entry."]
      ],
      deliverables: [
        ["01 · B2B E-Procurement", "Self-service web portal with live contract pricing and quick re-order."],
        ["02 · ERP Punchout / EDI", "Bidirectional SAP Ariba & enterprise ERP procurement integration."],
        ["03 · Connected Inventory", "Automated bin-level stock telemetry and restock triggers."],
        ["04 · Multi-Branch Sync", "Real-time stock availability across regional distribution centers."],
        ["05 · Analytics Dashboard", "Live usage tracking by facility, department, and SKU velocity."],
        ["06 · Full Ownership", "Scalable cloud middleware with zero vendor lock-in."]
      ]
    },
    {
      id: "beesapp-platform-system-rebuild",
      title: "BeesApp Platform Transformation: Complete System Rebuild",
      cats: ["Development", "Operations", "Consulting"],
      catText: "Development, Operations, Consulting",
      cover: "assets/img/cases/beesapp-cover-v2.webp?v=3",
      client: "BeesApp Platform",
      industry: "B2B Software & SaaS",
      timeline: "Zero-Downtime Rebuild",
      outcome: "4x Faster APIs",
      lead: "When a growing SaaS platform hits scaling walls, patching legacy code only slows teams down. We rebuilt the backend APIs, admin console, and mobile sync layer cleanly with zero downtime.",
      kpis: [
        ["4x", "Faster API Speed", "Sub-100ms p95 response times across core tenant endpoints."],
        ["99.9%", "Uptime SLA", "Resilient cloud deployment with automated health checks."],
        ["0", "Data Loss", "Zero-downtime database migration with full integrity verification."],
        ["100%", "Owned Codebase", "Clean TypeScript/C# repo with CI/CD & documentation."]
      ],
      beforeTitle: "Before: Legacy Monolith Bottlenecks",
      beforeItems: [
        "Slow database queries caused 1.5s+ dashboard loads as tenant counts grew.",
        "Tightly coupled mobile and web endpoints made every feature release risky."
      ],
      afterTitle: "After: Modular Multi-Tenant Stack",
      afterItems: [
        "Clean indexed schema + cached API layer delivering 4x faster responses.",
        "Unified React admin portal and versioned mobile APIs with role permissions."
      ],
      flow: [
        ["01", "Architecture Audit", "Profiled slow SQL queries and brittle mobile sync endpoints."],
        ["02", "Schema Redesign", "Normalized multi-tenant tables and added composite indexes."],
        ["03", "API & Web Rebuild", "Built typed REST endpoints and a responsive React console."],
        ["04", "Shadow Migration", "Synced production data with parity checks before cutover."],
        ["05", "99.9% Cloud Ops", "Deployed automated CI/CD and zero-downtime rollouts."]
      ],
      deliverables: [
        ["01 · Backend APIs", "High-throughput typed APIs with sub-100ms p95 latency."],
        ["02 · React Admin Portal", "Multi-tenant dashboard with role permissions & audit logs."],
        ["03 · Mobile Sync Layer", "Offline-resilient sync endpoints for iOS & Android apps."],
        ["04 · Zero-Drop Migration", "Automated SQL migration scripts with row verification."],
        ["05 · CI/CD Pipelines", "Automated testing, staging previews & 1-click rollbacks."],
        ["06 · Full Ownership", "Complete GitHub repository, docs & team handover."]
      ]
    },
    {
      id: "apaale-freight-logistics-app",
      title: "Apaale: Freight Customer and Driver Apps",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/apaale-cover.webp?v=3",
      client: "Apaale",
      industry: "Freight & Logistics",
      timeline: "Two-App Logistics Suite",
      outcome: "Live Load Tracking",
      lead: "Engineered twin customer and driver mobile applications for Apaale—streamlining freight booking, live GPS load tracking, proof-of-delivery photos, and dispatch.",
      kpis: [
        ["2 Apps", "Shipper + Driver", "Unified dispatch, bidding & load management."],
        ["Live GPS", "Route Tracking", "Real-time shipment status for shippers & dispatchers."],
        ["POD", "Digital Sign-Off", "Instant photo & signature proof of delivery."],
        ["Scale", "Fleet Ready", "Built for multi-route regional freight operations."]
      ]
    },
    {
      id: "motion-industries-mro-dispatch",
      title: "Motion Industries: Same-Day MRO Fulfillment & Live Dispatch Integration",
      cats: ["Development", "Operations"],
      catText: "Development, Operations",
      cover: "assets/img/cases/motion-cover-hq.svg?v=1",
      client: "Motion Industries",
      industry: "Industrial Distributors",
      timeline: "Fulfillment & Dispatch Sync",
      outcome: "Same-Day MRO Delivery",
      lead: "When factory equipment goes down, waiting days for bearings or motors stalls production. Integrating real-time on-demand dispatch directly into branch CSR desktops enabled 2-click same-day MRO delivery with live SMS tracking.",
      kpis: [
        ["Same-Day", "MRO Delivery", "Amazon-grade urgent parts delivery for industrial buyers."],
        ["2-Click", "Branch Dispatch", "CSRs schedule urgent deliveries straight from desktop tools."],
        ["Live SMS", "Order Tracking", "Automated delivery alerts & proof-of-delivery for buyers."],
        ["Zero", "Phone-Tagging", "Eliminated hours of manual local courier coordination."]
      ],
      beforeTitle: "Before: Slow Courier Calls & Blind ETAs",
      beforeItems: [
        "Branch reps had to phone local couriers manually every time a plant needed an urgent MRO part.",
        "Buyers had zero real-time delivery tracking, flooding branches with status-check calls.",
        "Slow fulfillment turnaround risked losing urgent industrial orders to digital competitors."
      ],
      afterTitle: "After: 2-Click Same-Day Dispatch & Live Visibility",
      afterItems: [
        "Desktop fulfillment integration lets CSRs dispatch urgent MRO parts in under 2 minutes.",
        "Automated SMS confirmations and live tracking links keep plant engineers updated.",
        "Branches deliver reliable same-day service without adding logistics headcount."
      ],
      flow: [
        ["01", "Urgent MRO Order", "Plant buyer calls or submits an urgent bearing, motor, or seal order."],
        ["02", "2-Click Dispatch", "Branch CSR triggers on-demand pickup directly from the fulfillment dashboard."],
        ["03", "Carrier Assigned", "Nearest commercial vehicle is matched with real-time ETA calculation."],
        ["04", "Live SMS Updates", "Buyer receives instant text tracking and live map link automatically."],
        ["05", "Verified Delivery", "Digital proof-of-delivery closes the order cleanly in branch systems."]
      ],
      deliverables: [
        ["01 · Dispatch API Sync", "Direct integration between branch order desks and on-demand fleets."],
        ["02 · CSR Desktop Workflow", "2-click urgent dispatch with automated billing terms."],
        ["03 · Live SMS Tracking", "Automated customer notifications from pickup to dock drop-off."],
        ["04 · Digital POD", "Instant photo and signature confirmation logged to the order record."],
        ["05 · SLA Visibility", "Branch-level turnaround metrics across urgent MRO shipments."],
        ["06 · Scalable Rollout", "Repeatable dispatch blueprint ready for multi-branch expansion."]
      ]
    },
    {
      id: "commercial-truck-dealers",
      title: "Commercial Truck Dealers: Connected Inventory, DMS & 7-Day Lead Rescue",
      cats: ["Development", "Marketing", "Operations"],
      catText: "Development, Marketing, Operations",
      cover: "assets/img/cases/truck-dealer-cover.jpg?v=4",
      client: "Texas Truck Sales & US Dealers",
      industry: "Freight & Logistics · Commercial Fleet",
      timeline: "7-Day Live Guarantee",
      outcome: "<15s SMS Rep Routing",
      lead: "54% of commercial dealer website traffic arrives after hours, and 50% of truck buyers expect a same-day reply. Futuriloop built flexible GVWR/upfit search, AI truck descriptions, live DMS sold-unit sync, and sub-15-second SMS rep routing.",
      kpis: [
        ["<15s", "SMS Rep Routing", "Quote requests texted to the on-duty rep with stock # attached."],
        ["54%", "After-Hours Capture", "Weekend & evening fleet shoppers engaged before Monday."],
        ["7 Days", "Live Guarantee", "Sits cleanly beside your existing DMS, CRM & website vendor."],
        ["100%", "CRM Auto-Logged", "Every lead, claim, and 10-min manager escalation tracked."]
      ],
      beforeTitle: "Before: Fragmented Dealer Stack",
      beforeItems: [
        "Friday 9:14 PM fleet quotes waited up to 59 hours in shared inboxes until Monday morning.",
        "Sold trucks stayed listed online for days, wasting rep morning calls and ad clicks.",
        "Buyers couldn't filter Class 1-8 units by GVWR, cab-to-axle, or upfit service body."
      ],
      afterTitle: "After: Connected Futuriloop Loop",
      afterItems: [
        "Instant SMS hits the on-duty rep's phone in <15 seconds with buyer phone + stock #.",
        "10-minute manager escalation rule ensures zero unclaimed fleet leads.",
        "Automated DMS CSV/XML feed sync drops sold trucks and updates pricing automatically."
      ],
      flow: [
        ["01", "Buyer Searches", "Fleet buyer filters inventory by GVWR, body type, and upfit on your own domain."],
        ["02", "Quote Submitted", "Buyer requests price on Stock #412 after hours with phone & company info."],
        ["03", "Instant Rep SMS", "Futuriloop texts the on-duty rep in <15s with stock # and buyer question."],
        ["04", "10-Min Escalation", "If unclaimed in 10 minutes, the sales manager receives a fallback alert."],
        ["05", "CRM + Ad Loop", "Deal logs to CRM and qualified conversions sync back to Google & Microsoft Ads."]
      ],
      deliverables: [
        ["01 · Inventory UX", "Flexible GVWR, body, chassis & upfit facet search on your own domain."],
        ["02 · Lead Rescue SMS", "On-duty rep rotation, stock # attachment & 10-min manager escalation."],
        ["03 · Live DMS Sync", "Scheduled XML/CSV/API feed sync removing sold units automatically."],
        ["04 · AI Spec Drafts", "AI-assisted truck descriptions drafted from VIN & upfit specs."],
        ["05 · CRM Webhooks", "Bi-directional sync into dealer CRM & BDC queues."],
        ["06 · Ad Attribution", "Offline conversion sync back to Google Ads & Microsoft Ads."]
      ]
    },
    {
      id: "3cx-call-control-api-openai-realtime-agent",
      title: "3CX + OpenAI Realtime Agent: Enterprise Voice AI Integration",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/3cx-cover-v2.webp?v=3",
      client: "Enterprise Telecom",
      industry: "B2B Software & SaaS · Voice AI",
      timeline: "Realtime API Build",
      outcome: "Sub-Second Voice AI",
      lead: "Connected the 3CX Call Control API directly to OpenAI's Realtime Voice model—enabling natural, low-latency inbound call handling, qualification, and live CRM logging.",
      kpis: [
        ["<500ms", "Voice Latency", "Real-time bidirectional audio stream via OpenAI."],
        ["3CX API", "Call Control", "Automated call answering, transfers & DTMF handling."],
        ["24/7", "Zero Missed Calls", "Handles after-hours & overflow calls automatically."],
        ["CRM", "Auto-Transcripts", "Structured call summaries & lead tags pushed to CRM."]
      ]
    },
    {
      id: "chiltern-surface-co-website-crm-seo",
      detailUrl: "case-study-chiltern-crm-seo.html",
      title: "Chiltern Surface Co: A Connected Website, CRM and Local SEO System",
      cats: ["Development", "Marketing"],
      catText: "Development, Marketing",
      cover: "assets/img/cases/chiltern-cover-v2.webp?v=3",
      client: "Chiltern Surface Co (Marlow, UK)",
      industry: "Exterior Restoration & Home Services",
      timeline: "Multi-Phase System",
      outcome: "3.2x Organic Enquiries",
      lead: "Running an exterior restoration business means managing two worlds: the office (quotes, invoicing, SEO) and the field crew. We unified five connected modules, a field app, and 238 local SEO pages into one loop.",
      kpis: [
        ["3.2x", "Organic Enquiries", "Driven by 238 structured local & service landing pages."],
        ["238", "SEO Pages Built", "Mapped to exact town, surface, and restoration search intent."],
        ["5 Apps", "Connected Platform", "Public site, CRM, crew app, partner portal & accounts."],
        ["AI Cited", "Google AI Overview", "Ranked top local result in Marlow & surrounding towns."]
      ],
      beforeTitle: "Before: Office & Crew Disconnected",
      beforeItems: [
        "Website enquiries landed in email with no structured tracking from quote to deposit.",
        "Field crews lacked mobile access to job notes, before/after photos, and weather reschedules.",
        "Generic 5-page site missed local searches across Buckinghamshire & Oxfordshire."
      ],
      afterTitle: "After: One Record From Search To Invoice",
      afterItems: [
        "Single connected record tracks every lead from Google search -> visit -> deposit -> invoice.",
        "Field crew mobile view logs site photos, sign-offs, and automated 5-star review SMS requests.",
        "238 geo-targeted service pages + LocalBusiness schema cited in Google AI Overviews."
      ],
      flow: [
        ["01", "Found on Google", "Homeowner searches local roof or patio restoration and lands on a town-specific page."],
        ["02", "Enquiry Logged", "Quote request enters the custom CRM immediately with surface type and postcode."],
        ["03", "Visit & Deposit", "Surveyor logs measurements, sends branded quote, and collects deposit online."],
        ["04", "Crew Field App", "Field team views job notes, uploads before/after photos, and marks job complete."],
        ["05", "Invoice & Review", "Invoice syncs to accounting while an automated SMS invites a 5-star Google review."]
      ],
      deliverables: [
        ["01 · 238-Page SEO Site", "Localized service pages across Marlow, Henley, Beaconsfield & beyond."],
        ["02 · Custom Service CRM", "Pipeline tracking from enquiry -> site visit -> deposit -> invoice."],
        ["03 · Crew Mobile App", "Field schedule, job checklists & before/after photo uploads."],
        ["04 · Partner Portal", "Referral partners see job progress without exposing private customer data."],
        ["05 · Google AI Schema", "Structured LocalBusiness & Service schema earning AI Overview citations."],
        ["06 · Auto Review Loop", "Post-job SMS sequences steadily compounding 5-star Google reviews."]
      ]
    },
    {
      id: "smartphone-free-childhood",
      title: "Smartphone Free Childhood: Giving a Fast-Growing Movement a Proper Home",
      cats: ["Development", "Marketing"],
      catText: "Development, Marketing",
      cover: "assets/img/cases/sfc-cover.webp?v=3",
      client: "Smartphone Free Childhood",
      industry: "Community Movement & Non-Profit",
      timeline: "Brand, UX & Web Platform",
      outcome: "Scalable National Parent Hub",
      lead: "Smartphone Free Childhood grew rapidly from a grassroots parent group into a national movement. We created a warm, high-converting digital home designed to turn media attention into Parent Pact sign-ups, local school communities, and practical family resources.",
      kpis: [
        ["Fast", "Movement Scale", "Architected to handle viral press spikes with zero downtime."],
        ["Clear UX", "Parent Pact Flow", "Streamlined onboarding connecting parents by school & region."],
        ["Modular", "Editorial CMS", "Empowered the core team to publish guides & campaigns in minutes."],
        ["High Trust", "Warm Identity", "Human, hopeful visual language built for parents and educators."]
      ],
      beforeTitle: "Before: Grassroots Growth Outpacing Tools",
      beforeItems: [
        "Explosive viral press and parent interest outgrew informal WhatsApp groups and basic pages.",
        "Parents struggled to find local school groups, research summaries, and how to sign the Parent Pact.",
        "Volunteers needed a fast CMS to publish regional guides and press kits without developer bottlenecks."
      ],
      afterTitle: "After: High-Converting Movement Platform",
      afterItems: [
        "Clear, welcoming homepage guiding parents directly to the Parent Pact and local school communities.",
        "Modular CMS component library so the team launches new campaigns and resources effortlessly.",
        "Fast, mobile-first performance engineered for national broadcast and social traffic spikes."
      ],
      showcase: [
        {
          tab: "Homepage & Pact",
          tag: "Movement Hub",
          title: "Warm, Action-First Parent Pact Mobile & Web Hub",
          img: "assets/img/cases/sfc-1.png",
          desc: "Immediately communicates the mission and funnels over 208,260+ families and 16,557+ schools into signing the Parent Pact.",
          points: ["Live national & school-level Parent Pact leaderboards", "Instant access to Good Tech Gift Guide & school groups", "Fast-loading edge-cached delivery built for viral press spikes"]
        },
        {
          tab: "Parent Pact Flow",
          tag: "Community Growth",
          title: "Connecting Families School-by-School",
          img: "assets/img/cases/sfc-2.png",
          desc: "Parents see exactly how many families at their child's school have already signed the Pact, turning individual hesitation into collective confidence.",
          points: ["Real-time school lookup & local WhatsApp community links", "Frictionless mobile sign-up flow", "Zero-code CMS management for regional organizers"]
        },
        {
          tab: "Mobile Experience",
          tag: "UI & Storytelling",
          title: "Human-Centered Mobile Design Built for Busy Parents",
          img: "assets/img/cases/sfc-3.png",
          desc: "Balances serious child-wellbeing research with an optimistic, energetic visual identity across phones and desktops.",
          points: ["High-contrast accessible typography & lime/forest palette", "Modular campaign & press kit pages", "Scaled nationwide across thousands of UK schools"]
        }
      ],
      flow: [
        ["01", "Discovery & Mission", "Aligned brand voice and user journeys for parents, schools, and press."],
        ["02", "Information Architecture", "Structured the Parent Pact, regional groups, and research library."],
        ["03", "Visual Design System", "Crafted a warm, trustworthy UI library with modular sections."],
        ["04", "High-Speed Build", "Engineered edge-cached web pages ready for viral media surges."],
        ["05", "Community Launch", "Handed over an intuitive CMS for rapid ongoing campaign growth."]
      ],
      deliverables: [
        ["01 · Web Design & UX", "Conversion-focused movement website & Parent Pact flow."],
        ["02 · Modular CMS", "Component library for publishing guides, press & local pages."],
        ["03 · Performance & SEO", "Edge-fast load speeds & clean search visibility."],
        ["04 · Brand Expression", "Cohesive typography, illustration framing & accessible palette."]
      ]
    },
    {
      id: "envision-art-ai-generator",
      title: "Envision Art: AI Art & Video Generator Mobile Application",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/envision-art-cover.webp?v=3",
      client: "Envision Art",
      industry: "Generative AI & Creative Mobile Apps",
      timeline: "Mobile Product & AI UX",
      outcome: "Prompt-to-Art Mobile Studio",
      lead: "Envision Art is a consumer mobile AI creative studio that turns text prompts and photos into styled artwork and AI video—combining powerful generative models with an effortless, approachable mobile interface anyone can use in seconds.",
      kpis: [
        ["Text-to-Art", "Instant Generation", "Turn simple prompts into high-resolution styled visuals on mobile."],
        ["AI Video", "Motion Creation", "Built-in creative tools extending stills into generative video."],
        ["Style Packs", "Curated Presets", "One-tap visual styles removing complex prompt engineering."],
        ["Mobile UX", "Zero Learning Curve", "Clean, immediate workflow from prompt input to shareable export."]
      ],
      beforeTitle: "Before: Complex AI Tools Built for Experts",
      beforeItems: [
        "Most generative AI tools required technical parameters, desktop setups, and trial-and-error prompting.",
        "Everyday mobile creators struggled to combine image generation, style presets, and editing in one flow."
      ],
      afterTitle: "After: One-Tap Mobile AI Creative Studio",
      afterItems: [
        "Intuitive mobile experience uniting text-to-image, AI video, curated styles, and editing tools.",
        "Fast, visually rich gallery and generation history built for effortless creative exploration and sharing."
      ],
      showcase: [
        {
          tab: "Creative Studio",
          tag: "Prompt-to-Image",
          title: "Effortless AI Image Generation on Mobile",
          img: "assets/img/cases/envision-art-cover.webp?v=3",
          desc: "A clean prompt bar paired with instant style cards lets users create studio-grade visuals without technical jargon.",
          points: ["One-tap visual style presets & aspect ratios", "Fast preview and high-res download pipeline", "Built for high daily creative retention"]
        },
        {
          tab: "Style Library",
          tag: "Visual Presets",
          title: "Curated Art Styles & Prompt Inspiration",
          img: "assets/img/cases/envision-art-1.webp",
          desc: "Explore curated visual aesthetics—from cinematic 3D to painterly illustration—to spark instant creations.",
          points: ["Visual-first style discovery feed", "Remixable prompt templates", "Smooth native scrolling & caching"]
        },
        {
          tab: "Editing Tools",
          tag: "AI Transform",
          title: "Image-to-Image & AI Video Workflows",
          img: "assets/img/cases/envision-art-2.webp",
          desc: "Upload any photo to restyle, enhance, or animate with guided mobile controls.",
          points: ["Photo restyling & creative filters", "Streamlined export to social channels", "Consistent dark-studio mobile aesthetic"]
        },
        {
          tab: "Gallery & Sharing",
          tag: "User Library",
          title: "Personal Creations & Instant Export",
          img: "assets/img/cases/envision-art-3.webp",
          desc: "Every generated artwork is organized cleanly so creators can revisit, iterate, or share in a tap.",
          points: ["Cloud-synced creation history", "High-resolution export options", "Polished onboarding & subscription UX"]
        }
      ],
      flow: [
        ["01", "Prompt or Upload", "User enters a short idea or selects a photo from their camera roll."],
        ["02", "Pick Visual Style", "Selects a curated art style, aspect ratio, or AI video mode."],
        ["03", "Cloud AI Inference", "Backend routes jobs to generative AI pipelines with progress feedback."],
        ["04", "Refine & Edit", "Apply quick enhancements, variations, or style adjustments."],
        ["05", "Save & Share", "Download high-res visuals or share directly to social platforms."]
      ],
      deliverables: [
        ["01 · Mobile App UI/UX", "End-to-end creative workflow designed for non-technical users."],
        ["02 · Generative AI Pipeline", "Text-to-image, image-to-image, and AI video integrations."],
        ["03 · Curated Style Engine", "Preset style library & prompt enhancement helpers."],
        ["04 · Export & Gallery", "Fast media storage, history management & one-tap sharing."]
      ]
    },
    {
      id: "footysquare-live-tv-sports",
      title: "FootySquare: Live TV & Interactive Football Fan Application",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/footysquare-cover.webp?v=3",
      client: "FootySquare",
      industry: "Sports Media & Live Fan Engagement",
      timeline: "Mobile App & Fan Platform",
      outcome: "Interactive Matchday Hub",
      lead: "FootySquare / Live TV brings football fans closer to every match—combining live sports content, match updates, and participatory fan engagement in one fast, direct mobile application.",
      kpis: [
        ["Live TV", "Match Access", "Direct mobile hub for live football streams & matchday coverage."],
        ["Real-Time", "Fan Interaction", "Built around match discussions, reactions, and fan participation."],
        ["Fast UX", "Zero Clutter", "Clean navigation from live fixtures to match rooms in one tap."],
        ["Scalable", "Matchday Spikes", "Engineered for high concurrent traffic during major kickoffs."]
      ],
      beforeTitle: "Before: Passive, Cluttered Sports Apps",
      beforeItems: [
        "Conventional sports portals offered static scores without real-time community participation.",
        "Fans had to juggle separate apps for live match access, commentary, and fan discussions."
      ],
      afterTitle: "After: Unified Live Football & Fan Experience",
      afterItems: [
        "Single mobile destination combining live match coverage with active fan engagement.",
        "Snappy, dark-mode sports UI highlighting live fixtures, leagues, and trending match rooms."
      ],
      showcase: [
        {
          tab: "Matchday Home",
          tag: "Live Hub",
          title: "Instant Access to Live Matches & Leagues",
          img: "assets/img/cases/footysquare-cover.webp?v=3",
          desc: "A bold sports-first home screen putting live kickoffs, featured games, and quick league filters front and center.",
          points: ["One-tap jump into live match feeds", "Clear fixture schedules & league navigation", "Optimized for matchday speed"]
        },
        {
          tab: "Live Experience",
          tag: "Streaming & Scores",
          title: "Immersive Live Match & Scoreboard View",
          img: "assets/img/cases/footysquare-1.webp",
          desc: "Follow live match action alongside real-time stats and key moments without leaving the screen.",
          points: ["Clean live player & match state layout", "Real-time score and timeline updates", "Designed for low-latency mobile viewing"]
        },
        {
          tab: "Fan Community",
          tag: "Engagement",
          title: "Participatory Fan Discussions & Reactions",
          img: "assets/img/cases/footysquare-2.webp",
          desc: "Turns passive match watching into a shared social experience with live fan reactions and matchday threads.",
          points: ["Interactive fan feeds & match commentary", "Personalized team & league following", "Built for high repeat matchday retention"]
        }
      ],
      flow: [
        ["01", "Pick Favorite Teams", "Fans personalize leagues and clubs for tailored matchday feeds."],
        ["02", "Kickoff Discovery", "Live matches and upcoming fixtures surface automatically at top."],
        ["03", "Watch & Follow", "Users stream live coverage and track real-time match stats."],
        ["04", "Engage Live", "Participate in fan reactions, discussions, and matchday polls."],
        ["05", "Post-Match Replay", "Catch highlights and ongoing league stories after full time."]
      ],
      deliverables: [
        ["01 · Mobile Sports App", "Responsive iOS & Android experience built for live football."],
        ["02 · Live Feed Architecture", "Real-time fixtures, match updates, and streaming integration."],
        ["03 · Fan Engagement UX", "Participatory matchday interaction & clean navigation."],
        ["04 · High-Concurrency Ready", "Built to stay fast during peak tournament kickoffs."]
      ]
    },
    {
      id: "zen-vpn-mobile-app",
      title: "Zen VPN: One-Tap Mobile Privacy & VPN Application",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/zen-vpn-cover.webp?v=3",
      client: "Zen VPN",
      industry: "Cybersecurity & Consumer Mobile Apps",
      timeline: "Mobile UI/UX & App Build",
      outcome: "Frictionless 1-Tap Protection",
      lead: "Zen VPN strips away the technical clutter of traditional VPN clients—delivering clear one-tap connection controls, instant connection-state feedback, and organized global server selection in a calm, everyday mobile interface.",
      kpis: [
        ["1-Tap", "Instant Connect", "Zero technical setup—connect or disconnect in a single tap."],
        ["Clear UI", "Live Status", "Unmistakable visual feedback showing protected vs. idle state."],
        ["Global", "Server Picker", "Cleanly organized country & city server list with latency cues."],
        ["Focused", "Everyday Privacy", "Complex networking handled silently in the background."]
      ],
      beforeTitle: "Before: Intimidating Technical VPN Interfaces",
      beforeItems: [
        "Many VPN apps overwhelm everyday users with protocol jargon, dense settings, and ambiguous connection states.",
        "Users often weren't sure whether their traffic was actively protected or which server to choose."
      ],
      afterTitle: "After: Calm, Predictable One-Tap VPN Experience",
      afterItems: [
        "Streamlined home screen with a single prominent connect action and crystal-clear status indicators.",
        "Clean server directory and intuitive settings keeping network complexity completely out of the user's way."
      ],
      showcase: [
        {
          tab: "One-Tap Connect",
          tag: "Home Screen",
          title: "Simple, Immediate Connection Control",
          img: "assets/img/cases/zen-vpn-cover.webp?v=3",
          desc: "A focused primary screen designed so anyone can secure their connection in one tap without hunting through menus.",
          points: ["High-contrast connect trigger & status ring", "Immediate visual confirmation of active protection", "Calm, clutter-free visual hierarchy"]
        },
        {
          tab: "Connected State",
          tag: "Session View",
          title: "Unmistakable Active Protection Feedback",
          img: "assets/img/cases/zen-vpn-1.webp",
          desc: "Users instantly see active server location, session status, and connection health at a glance.",
          points: ["Clear connected vs. disconnected state contrast", "Quick server switch without dropping flow", "Minimal battery & UI overhead"]
        },
        {
          tab: "Settings & Controls",
          tag: "Preferences",
          title: "Clean Privacy & Connection Settings",
          img: "assets/img/cases/zen-vpn-2.webp",
          desc: "Essential VPN preferences presented in plain language while keeping complex network protocols under the hood.",
          points: ["Plain-English security toggles", "Auto-connect & network protection options", "Consistent mobile design language"]
        },
        {
          tab: "Server Selection",
          tag: "Global Network",
          title: "Organized Global Server Directory",
          img: "assets/img/cases/zen-vpn-3.webp",
          desc: "Browse and select fast global regions effortlessly with smart search and clear location grouping.",
          points: ["Smart fastest-server recommendation", "Clean country list with quick selection", "Fast region switching"]
        }
      ],
      flow: [
        ["01", "Open & Tap", "User launches Zen VPN and taps the central connect button."],
        ["02", "Smart Routing", "App selects the optimal secure server automatically."],
        ["03", "Verified Shield", "UI transitions cleanly to show active encrypted protection."],
        ["04", "Switch Regions", "Users browse organized global servers in one swipe."],
        ["05", "Always-On Calm", "Background handling keeps everyday mobile browsing private."]
      ],
      deliverables: [
        ["01 · Consumer VPN UI/UX", "Simplified one-tap connection journey & state visual system."],
        ["02 · Global Server Browser", "Organized location list & fastest-node selection."],
        ["03 · Mobile App Build", "Smooth native-feel performance & intuitive settings."],
        ["04 · Brand & Visual Polish", "Calm, trustworthy privacy-first mobile design."]
      ]
    },
    {
      id: "diran-productions-platform",
      title: "Diran Productions: Creative Media & Production Digital Platform",
      cats: ["Development", "Marketing"],
      catText: "Development, Marketing",
      cover: "assets/img/cases/diran-cover.webp?v=3",
      client: "Diran Productions",
      industry: "Media Production & Creative Agency",
      timeline: "Digital Platform & Portfolio",
      outcome: "Unified Full-Service Showcase",
      lead: "Diran Productions needed a bold digital platform to present its full spectrum of creative services—video production, photography, animation, documentaries, event coverage, and digital advertising—in one structured, high-impact online showcase.",
      kpis: [
        ["Full-Scope", "Service Architecture", "7+ media & production disciplines organized with zero clutter."],
        ["Visual-First", "Portfolio Showcase", "High-impact project presentation built for corporate & NGO buyers."],
        ["Clear Path", "Lead Conversion", "Streamlined inquiry journeys for brands, artists, and organizations."],
        ["Cohesive", "Brand Authority", "Positioned Diran as an end-to-end creative media partner."]
      ],
      beforeTitle: "Before: Broad Capabilities Hard to Navigate",
      beforeItems: [
        "Spanning video, photography, animation, documentaries, and ads made it hard to present everything clearly.",
        "Prospective corporate, NGO, and artist clients lacked a single structured hub to review capabilities and inquire."
      ],
      afterTitle: "After: Structured, Visual-First Production Hub",
      afterItems: [
        "Clean digital architecture showcasing services, featured productions, client roster, and production capabilities.",
        "Strong visual editorial focus that lets media work shine while guiding visitors directly to project inquiries."
      ],
      showcase: [
        {
          tab: "Brand & Platform",
          tag: "Digital Identity",
          title: "Diran Productions — Structured Media Showcase",
          img: "assets/img/cases/diran-cover.webp",
          desc: "A bold, curated web presence uniting video production, photography, post-production, creative strategy, and event coverage for brands and NGOs.",
          points: ["Visual-first portfolio & service navigation", "Clear positioning for corporate, NGO, and artist clients", "Direct inquiry flows built for high-value production briefs"]
        }
      ],
      flow: [
        ["01", "Capability Mapping", "Structured video, photo, animation, documentary & ad offerings."],
        ["02", "Editorial UX", "Designed a visual-first layout that avoids information overload."],
        ["03", "Portfolio Curation", "Highlighted flagship productions, clients, and production depth."],
        ["04", "Conversion Paths", "Added clear project brief & inquiry touchpoints across pages."],
        ["05", "Platform Launch", "Delivered a fast, responsive digital home for Diran Productions."]
      ],
      deliverables: [
        ["01 · Digital Platform Design", "Editorial visual-first website tailored for a media studio."],
        ["02 · Service Architecture", "Clear presentation of 7+ creative & production disciplines."],
        ["03 · Portfolio Showcase", "Structured featured projects & client credibility sections."],
        ["04 · Inquiry Conversion UX", "Streamlined contact paths for brands, NGOs, and artists."]
      ]
    },
    {
      id: "legacystream-ai-biography-platform",
      title: "LegacyStream AI: An AI Biography Platform",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/legacystream-cover.webp?v=3",
      client: "LegacyStream AI",
      industry: "Consumer AI & Storytelling",
      timeline: "Full Product Build",
      outcome: "Voice-to-Book AI Engine",
      lead: "An AI-powered biography platform that interviews authors via guided voice conversations, structures life chapters automatically, and generates print-ready family keepsake books.",
      kpis: [
        ["Voice AI", "Guided Interviews", "Conversational prompts that draw out rich personal stories."],
        ["Auto-Chapters", "Structured Drafting", "AI organizes transcripts into chronological narrative chapters."],
        ["Print-Ready", "Book Export", "Formatted hardcover & PDF exports with family photo layouts."],
        ["99.9%", "Cloud Reliability", "Scalable media storage & real-time progress tracking."]
      ],
      beforeTitle: "Before: Blank-Page Friction",
      beforeItems: [
        "Most people want to record family stories but freeze when staring at a blank document.",
        "Raw voice recordings are tedious to transcribe, edit, and organize into chapters."
      ],
      afterTitle: "After: Guided AI Biographer",
      afterItems: [
        "Warm conversational voice interviews guide users topic by topic.",
        "Automated chapter synthesis preserves the storyteller's authentic voice."
      ],
      flow: [
        ["01", "Topic Selection", "Author picks life milestones or family prompts from their dashboard."],
        ["02", "Voice Interview", "AI interviewer asks natural follow-up questions over audio."],
        ["03", "Smart Transcription", "Speech-to-text cleans filler words while keeping personal tone."],
        ["04", "Chapter Assembly", "LLM weaves memories and photos into cohesive chapters."],
        ["05", "Print & Share", "One-click export to print-ready book PDF and private family portal."]
      ],
      deliverables: [
        ["01 · Web Platform", "Author dashboard tracking biography completion across life chapters."],
        ["02 · Voice AI Pipeline", "Guided audio recording, transcription & follow-up question engine."],
        ["03 · Chapter Editor", "Clean collaborative editor for refining stories and adding photos."],
        ["04 · Book Renderer", "Automated print-ready typography & hardcover layout generator."],
        ["05 · Family Sharing", "Private invite permissions for relatives to read & contribute."],
        ["06 · Cloud Storage", "Encrypted audio, image, and manuscript storage."]
      ]
    },
    {
      id: "shabist-fashion-ecommerce-store",
      title: "Shabist: A Fashion Ecommerce Store",
      cats: ["Development", "Marketing"],
      catText: "Development, Marketing",
      cover: "assets/img/cases/shabist-cover.webp?v=3",
      client: "Shabist",
      industry: "Fashion & Apparel",
      timeline: "End-to-End Launch",
      outcome: "+142% Revenue Lift",
      lead: "Modern fashion buyers expect magazine-grade editorial storytelling with instant mobile speed. We unified custom storefront engineering, smart size/fabric filtering, and Meta/Google conversion loops.",
      kpis: [
        ["+142%", "Online Revenue", "Driven by faster mobile discovery and streamlined checkout."],
        ["4.1x", "Blended ROAS", "Server-side Meta CAPI & Google Ads conversion feedback."],
        ["0.8s", "Mobile Load", "Edge-cached lookbooks and instant size/fabric filtering."],
        ["+38%", "Repeat Orders", "Automated post-purchase & VIP drop retention flows."]
      ],
      beforeTitle: "Before: Slow Template Storefront",
      beforeItems: [
        "Bloated theme scripts slowed mobile collection pages over 4 seconds.",
        "Ad platforms lacked clean server-side purchase signals."
      ],
      afterTitle: "After: Editorial Speed + Attribution",
      afterItems: [
        "Custom lightweight frontend with instant lookbook-to-cart drawer.",
        "Meta CAPI + Google Enhanced Conversions feeding real order margin back to ads."
      ],
      flow: [
        ["01", "UX & Speed Audit", "Identified script bottlenecks and checkout drop-off points."],
        ["02", "Editorial Lookbook", "Designed shoppable collection pages matching brand identity."],
        ["03", "Instant Filtering", "Built zero-reload size, color, and price filtering."],
        ["04", "Server-Side CAPI", "Wired Meta CAPI and Google Ads purchase events."],
        ["05", "Retention Flows", "Launched automated back-in-stock SMS & VIP flows."]
      ],
      deliverables: [
        ["01 · Custom Storefront", "Mobile-first Shopify Plus / React theme built for speed."],
        ["02 · Shoppable Lookbook", "Editorial collection layouts with quick-add size selectors."],
        ["03 · Conversion CRO", "Slide-out cart, upsells, and express checkout."],
        ["04 · Meta & Google CAPI", "Server-side conversion tracking immune to ad blockers."],
        ["05 · Technical SEO", "Clean collection hierarchy & product schema."],
        ["06 · Lifecycle Flows", "Automated abandoned-cart and retention sequences."]
      ]
    },
    {
      id: "khayest-fashion-ecommerce-growth",
      title: "Khayest Beauty: E-commerce Growth Transformation",
      cats: ["Development", "Marketing", "Operations"],
      catText: "Development, Marketing, Operations",
      cover: "assets/img/cases/khayest-cover-v2.webp?v=3",
      client: "Khayest Beauty",
      industry: "Beauty & E-Commerce",
      timeline: "Full Growth Retainer",
      outcome: "3.8x Order Growth",
      lead: "Transformed Khayest Beauty's e-commerce operations, storefront conversion rate, and multi-channel paid acquisition to scale daily order volume sustainably.",
      kpis: [
        ["3.8x", "Order Volume", "Scaled daily D2C orders across core skincare & beauty SKUs."],
        ["+64%", "Checkout Rate", "Simplified mobile product pages and bundle upsells."],
        ["Auto", "Fulfillment Sync", "Connected order inventory, courier tracking & SMS alerts."],
        ["3.6x", "Paid Social ROAS", "Creative testing tied directly to net contribution margin."]
      ],
      beforeTitle: "Before: Manual Ops & Flat ROAS",
      beforeItems: ["Manual order confirmation slowed dispatch.", "Product pages lacked clear shade/bundle selection."],
      afterTitle: "After: Automated D2C Growth Engine",
      afterItems: ["Automated order verification & courier sync.", "High-converting bundle builder & creative ad loop."]
    },
    {
      id: "soundcards-music-party-game",
      title: "Soundcards: Multiplayer Music Party Game Built in Flutter",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/soundcards-cover.webp?v=3",
      client: "Soundcards",
      industry: "Music & Gaming",
      timeline: "Cross-Platform App",
      outcome: "Real-Time Multiplayer",
      lead: "A real-time multiplayer music party game built in Flutter for iOS and Android, featuring synchronized audio rounds, live room lobbies, and instant scoring.",
      kpis: [
        ["iOS + Android", "Single Codebase", "Built in Flutter with 60fps animations."],
        ["<80ms", "Room Sync", "Real-time WebSocket/Firebase state across all players."],
        ["Audio", "Streaming Engine", "Seamless synchronized music clip playback."],
        ["App Store", "Production Launch", "Full store deployment, analytics & crash telemetry."]
      ]
    },
    {
      id: "blisschat-creator-marketplace",
      title: "BlissChat: Creator Marketplace with Paid Chat & Wallet",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/blisschat-cover.webp?v=3",
      client: "BlissChat",
      industry: "Creator Economy & SaaS",
      timeline: "Full Marketplace Build",
      outcome: "Live Wallet & Payouts",
      lead: "A two-sided creator marketplace featuring real-time paid messaging, in-app token wallets, creator payouts, and automated moderation.",
      kpis: [
        ["Real-Time", "Paid Messaging", "Instant WebSocket chat with per-message billing."],
        ["Wallet", "Stripe & Payouts", "Automated top-ups, creator splits & payout ledger."],
        ["2-Sided", "Creator + Fan UX", "Dedicated onboarding, discovery & analytics."],
        ["99.9%", "API Uptime", "Scalable cloud architecture built for concurrent rooms."]
      ]
    },
    {
      id: "wein-roadside-assistance-platform",
      title: "Wein: Roadside Assistance App Takeover & Release",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/wein-cover.webp?v=3",
      client: "Wein",
      industry: "Automotive & Mobility",
      timeline: "Rescue & Release",
      outcome: "Shipped to Stores",
      lead: "Took over a stalled roadside assistance mobile platform, resolved critical GPS dispatch and payment bugs, and shipped both customer and driver apps to production.",
      kpis: [
        ["2 Apps", "Driver + Customer", "Stabilized live GPS tracking & dispatch matching."],
        ["100%", "Bugs Resolved", "Cleared blocking checkout & background location issues."],
        ["Live", "App Store Release", "Approved and published on iOS & Google Play."],
        ["Real-Time", "Dispatch Alerts", "Instant push notifications for nearby recovery trucks."]
      ]
    },
    {
      id: "scrap-cars-4-cash",
      title: "Scrap Cars 4 Cash: Search Ads, Paid Social & SEO",
      cats: ["Marketing", "Social"],
      catText: "Marketing, Social",
      cover: "assets/img/cases/scrapcars4cash-cover.webp?v=3",
      client: "Scrap Cars 4 Cash",
      industry: "Automotive",
      timeline: "Multi-Channel Growth",
      outcome: "-41% Cost Per Lead",
      lead: "Unified Google Search Ads, Meta paid social, and local SEO landing pages to lower cost per vehicle quote and scale qualified collection bookings.",
      kpis: [
        ["-41%", "Cost Per Lead", "Eliminated wasted broad-match ad spend."],
        ["2.7x", "Quote Volume", "High-intent search & social landing pages."],
        ["Page 1", "Local SEO", "Ranked across regional vehicle collection keywords."],
        ["Verified", "Call & Form Sync", "Tracked every quote back to campaign source."]
      ]
    },
    {
      id: "letsput-3d-ai-web-application",
      title: "LetsPut: A Family Sharing App",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/letsput-cover-v2.webp?v=3",
      client: "LetsPut",
      industry: "Consumer Social & AI",
      timeline: "Web & 3D App",
      outcome: "Interactive 3D UX",
      lead: "An interactive 3D and AI-assisted web application designed for families to organize shared memories, milestones, and private media spaces.",
      kpis: [
        ["3D Web", "Interactive Space", "Smooth WebGL scenes running directly in browser."],
        ["AI", "Smart Tagging", "Automatic memory organization & search."],
        ["Private", "Family Vaults", "Role-based sharing controls for family members."],
        ["Fast", "Cloud Media", "Optimized image & video delivery across devices."]
      ]
    },
    {
      id: "wajahat-caricatures-digital-products",
      title: "Wajahat Caricatures: A Digital Products Platform Built From Zero",
      cats: ["Development", "Marketing"],
      catText: "Development, Marketing",
      cover: "assets/img/cases/wajahat-cover-v2.webp?v=3",
      client: "Wajahat Caricatures",
      industry: "Creative & Digital Commerce",
      timeline: "Zero-to-One Platform",
      outcome: "Global Digital Sales",
      lead: "Built a custom digital products storefront and order workflow from scratch—enabling global customers to commission artwork, upload references, and download deliverables seamlessly.",
      kpis: [
        ["0 -> 1", "Custom Platform", "Built bespoke order intake & digital delivery portal."],
        ["Global", "Multi-Currency", "Seamless international checkout & file delivery."],
        ["SEO", "Organic Discovery", "Portfolio & commission pages ranking for custom art."],
        ["4.9★", "Client Experience", "Automated revision status & instant download links."]
      ]
    },
    {
      id: "ai-sales-call-agent",
      title: "An AI Sales Call Agent for a UAE Insurer",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/ai-sales-call-agent-cover-v2.webp?v=3",
      client: "UAE Insurance Provider",
      industry: "Insurance & Fintech (GCC)",
      timeline: "Production Voice AI",
      outcome: "3x Lead Qualification",
      lead: "Built a bilingual-ready AI sales voice agent for a UAE insurance team that calls inbound quote leads within seconds, verifies policy details, and books qualified callbacks.",
      kpis: [
        ["3x", "Qualified Leads", "Instant outbound follow-up before buyer intent cools."],
        ["GCC", "UAE Compliance", "Tailored regional scripts & policy qualification flow."],
        ["24/7", "Instant Callback", "Calls every web lead in seconds, day or night."],
        ["100%", "CRM Synced", "Every call recording, score & booking logged live."]
      ]
    },
    {
      id: "to-her-focus-brand-transformation",
      title: "To Her Focus: Influencer to Multi-Platform Brand",
      cats: ["Development", "Marketing", "Social"],
      catText: "Development, Marketing, Social",
      cover: "assets/img/cases/toherfocus-cover-v2.webp?v=3",
      client: "To Her Focus",
      industry: "Media, Coaching & E-Commerce",
      timeline: "Brand + Web + Social",
      outcome: "Multi-Channel Launch",
      lead: "Transformed a fast-growing creator presence into a cohesive multi-platform digital brand with a custom website, digital product funnels, and structured social growth.",
      kpis: [
        ["Full", "Brand Identity", "Cohesive visual system across web, social & products."],
        ["Funnel", "Email & Checkout", "Automated lead magnets & digital product sales."],
        ["Social", "Content Engine", "Consistent multi-platform distribution strategy."],
        ["Owned", "Audience Hub", "Moved followers onto an owned web & email platform."]
      ]
    },
    {
      id: "kiwinz-ecommerce-national-growth",
      title: "Kiwinz E-commerce: National Growth Through Marketing",
      cats: ["Marketing", "Social", "Operations"],
      catText: "Marketing, Social, Operations",
      cover: "assets/img/cases/kiwinz-cover-v2.webp?v=3",
      client: "Kiwinz",
      industry: "Retail & E-Commerce",
      timeline: "National Scale",
      outcome: "Nationwide ROAS Scale",
      lead: "Scaled Kiwinz from regional awareness to nationwide e-commerce demand through structured paid social campaigns, conversion optimization, and fulfillment operations.",
      kpis: [
        ["National", "Market Reach", "Expanded profitable customer acquisition nationwide."],
        ["CRO", "Higher AOV", "Bundle offers & checkout optimization lifting cart value."],
        ["Social", "Paid + Organic", "High-converting video & catalog ad creatives."],
        ["Ops", "Inventory Sync", "Aligned ad spend with live warehouse stock levels."]
      ]
    },
    {
      id: "sartorial-thrifts-digital-success",
      title: "Sartorial Thrifts: Building a Fashion Brand from Zero",
      cats: ["Development", "Marketing", "Social"],
      catText: "Development, Marketing, Social",
      cover: "assets/img/cases/sartorial-thrifts-cover-v2.webp?v=3",
      client: "Sartorial Thrifts",
      industry: "Fashion & Apparel",
      timeline: "Zero-to-Launch",
      outcome: "Sold-Out Drops",
      lead: "Launched Sartorial Thrifts from scratch—combining custom e-commerce storefront design, editorial drop campaigns, and social community growth.",
      kpis: [
        ["0 -> 1", "Brand & Store", "Complete visual identity & curated drop storefront."],
        ["Drops", "Fast Sell-Through", "Countdown & SMS alert flows driving drop-day traffic."],
        ["Social", "Viral Reels", "Storytelling content building an organic buyer base."],
        ["Mobile", "Fast Checkout", "Streamlined mobile buying for Gen-Z shoppers."]
      ]
    },
    {
      id: "mauve-shopify-fashion-ecommerce-website",
      title: "Mauve: A Fashion Label's First Shopify Store",
      cats: ["Development", "Marketing"],
      catText: "Development, Marketing",
      cover: "assets/img/cases/mauve-cover.webp?v=3",
      client: "Mauve",
      industry: "Fashion & Apparel",
      timeline: "Shopify Launch",
      outcome: "First Store Live",
      lead: "Designed and launched Mauve's flagship Shopify store with refined editorial typography, clean size guides, and launch-ready SEO & pixel tracking.",
      kpis: [
        ["Shopify", "Custom Theme", "Clean, luxury-minimal storefront tailored to Mauve."],
        ["Mobile", "1-Tap Cart", "Frictionless mobile browsing and checkout."],
        ["SEO", "Clean Structure", "Search-ready collection and product metadata."],
        ["Pixels", "Ad-Ready", "Verified Meta & Google Analytics 4 event tracking."]
      ]
    },
    {
      id: "auris-ai-audiobook-app",
      title: "Auris: An AI Audiobook App for iOS and Android",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/auris-cover.webp?v=3",
      client: "Auris",
      industry: "Media & Applied AI",
      timeline: "Mobile AI App",
      outcome: "Natural AI Narration",
      lead: "Built Auris for iOS and Android—an AI-powered audiobook and document-to-audio app delivering natural neural narration, chapter bookmarks, and offline listening.",
      kpis: [
        ["iOS + Android", "Cross-Platform", "Smooth background audio & lock-screen controls."],
        ["AI Voice", "Neural Narration", "Expressive multi-voice synthesis from PDFs & EPUBs."],
        ["Offline", "Downloads", "Listen anywhere with synced reading position."],
        ["Fast", "Cloud Streaming", "Low-latency chunked audio playback."]
      ]
    },
    {
      id: "passgeni-ai-password-generator",
      title: "PassGeni: An AI Password Generator App",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/passgeni-cover.webp?v=3",
      client: "PassGeni",
      industry: "Cybersecurity & SaaS",
      timeline: "Web & Mobile Utility",
      outcome: "Zero-Knowledge Security",
      lead: "Created PassGeni—a fast, zero-knowledge password generation and security audit tool combining cryptographic randomness with memorable pattern rules.",
      kpis: [
        ["Zero-Know", "Client-Side", "Passwords generated locally with zero server storage."],
        ["Instant", "Entropy Meter", "Real-time crack-time & compliance strength scoring."],
        ["Team", "Policy Presets", "Custom character & length rules for IT teams."],
        ["Fast", "Sub-50ms UI", "Lightweight interface across desktop and mobile."]
      ]
    },
    {
      id: "ava-ai-voice-assistant-app",
      title: "Ava: A Voice-First AI Assistant on Gemini",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/ava-cover.webp?v=3",
      client: "Ava",
      industry: "Applied AI & Productivity",
      timeline: "Gemini Voice App",
      outcome: "Hands-Free AI",
      lead: "Built Ava, a voice-first AI personal assistant powered by Google Gemini—designed for fast hands-free task capture, summaries, and conversational answers.",
      kpis: [
        ["Gemini", "Multimodal AI", "Fast reasoning & natural spoken responses."],
        ["Voice", "Hands-Free UX", "One-tap wake & continuous conversation mode."],
        ["Tasks", "Smart Actions", "Turns spoken notes into structured reminders."],
        ["Mobile", "Low Latency", "Optimized streaming audio & clean dark UI."]
      ]
    },
    {
      id: "screviq-screen-scanner-app",
      title: "Screviq: An On-Device Screen Scanner App",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/screviq-cover.webp?v=3",
      client: "Screviq",
      industry: "Utilities & Mobile AI",
      timeline: "On-Device OCR",
      outcome: "Instant Text Capture",
      lead: "Engineered Screviq—an on-device screen and camera OCR scanner that extracts text, links, and tables instantly without uploading private screenshots to the cloud.",
      kpis: [
        ["On-Device", "Privacy First", "Fast local OCR with zero cloud image uploads."],
        ["<1s", "Text Extraction", "Copy phone numbers, code, or tables from any screen."],
        ["Smart", "Action Chips", "One-tap open URL, call, or export to notes."],
        ["Clean", "Native Speed", "Lightweight mobile footprint & battery efficiency."]
      ]
    },
    {
      id: "sortvolt-puzzle-game",
      title: "SortVolt: A Cable-Sorting Puzzle Game",
      cats: ["Development"],
      catText: "Development",
      cover: "assets/img/cases/sortvolt-cover.webp?v=3",
      client: "SortVolt",
      industry: "Mobile Gaming",
      timeline: "Game Build & Launch",
      outcome: "60fps Puzzle Mechanics",
      lead: "Designed and built SortVolt—a tactile cable-sorting puzzle game featuring progressive logic levels, haptic feedback, and smooth 60fps mobile performance.",
      kpis: [
        ["60fps", "Tactile Physics", "Responsive drag-and-snap cable interactions."],
        ["100+", "Crafted Levels", "Progressive difficulty curve & hint mechanics."],
        ["Haptics", "Polished Feel", "Crisp audio & vibration feedback on every solve."],
        ["Mobile", "Store Ready", "Built for high retention and smooth play."]
      ]
    }
];

  window.FUTURILOOP_CASES = CASES;
})();


