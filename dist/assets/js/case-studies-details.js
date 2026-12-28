/* ==========================================================================
   Rich Individual Case Study Detail Hydration for All 25 Hoop-Format Cases
   Merges in-depth architecture, real screenshots, interactive tabs, galleries,
   5-stage workflows, services, and project-specific FAQs into FUTURILOOP_CASES.
   ========================================================================== */
(function () {
  "use strict";
  const list = window.FUTURILOOP_CASES;
  if (!Array.isArray(list)) return;

  const DETAILS = {
    "letsput-3d-ai-web-application": {
      tags: ["Family SaaS", "Row-Level Security", "7 Languages", "Stripe Subscriptions", "Calm UX"],
      inShort: [
        "Private family memory & artwork wall built without public feeds, likes, or gamified noise",
        "Database-enforced Row-Level Security (RLS) isolating every family and child wall at the data layer",
        "Scoped owner vs. invited-viewer access so relatives view walls safely without account friction",
        "Subscription billing and 7-language interface shipped for international families"
      ],
      beforeTitle: "Before: Social Feeds Unsafe for Children's Memories",
      beforeItems: [
        "Parents sharing kids' drawings and photos had to choose between public social platforms or scattered chat threads.",
        "Standard apps rely on engagement tricks, comments, and public profiles inappropriate for young children.",
        "Sharing safely with grandparents across countries and languages required clunky folder permissions."
      ],
      afterTitle: "After: Privacy at the Data Layer, Calm at the UI Layer",
      afterItems: [
        "Playful corkboard 12-frame walls per child—zero likes, zero follower counts, zero competitive noise.",
        "Strict PostgreSQL Row-Level Security ensuring data isolation where the records actually live.",
        "One-tap camera/photo pinning, past-wall archives, subscription tiers, and 7 localized languages."
      ],
      showcase: [
        {
          tab: "Parent Dashboard",
          tag: "Owner Hub",
          title: "Calm Multi-Child Family Dashboard",
          img: "assets/img/cases/letsput-parent-dashboard.webp",
          desc: "Parents sign in to a serene sky-blue dashboard showing each child's active 12-frame wall progress and quick add-child controls.",
          points: ["Clear per-child frame counters (e.g., 4/12 frames)", "Zero feeds, ads, or distracting social counters", "Multi-language switcher supporting 7 languages"]
        },
        {
          tab: "Child's 12-Frame Wall",
          tag: "Interactive Corkboard",
          title: "Tactile 12-Frame Pinboard & Past-Wall Archives",
          img: "assets/img/cases/letsput-photo-wall.webp",
          desc: "Each wall holds twelve pinned artworks or moments on a warm tactile board—encouraging curation over endless scrolling.",
          points: ["Direct Camera & Photo upload buttons built for parents and kids", "Automatic Past Wall archiving once 12 frames are filled", "Scoped read-only sharing links for invited relatives"]
        },
        {
          tab: "Owner & Viewer Sign-In",
          tag: "Access Control",
          title: "Frictionless Sign-In With Strict Data Isolation",
          img: "assets/img/cases/letsput-login.webp",
          desc: "Separate authentication paths for account owners and invited family viewers backed by row-level security policies.",
          points: ["Row-level security enforced directly in the database", "Owner-revocable viewer invitations", "Encrypted scalable cloud media storage"]
        }
      ],
      flow: [
        ["01", "Parent Onboarding", "Owner creates a private family workspace and sets their preferred language."],
        ["02", "Child Wall Setup", "Parent adds a profile card and custom icon for each child's 12-frame wall."],
        ["03", "Pin Art & Moments", "Snap drawings or upload photos straight onto the tactile corkboard."],
        ["04", "Invite Relatives", "Share scoped, revocable viewer access with grandparents and close family."],
        ["05", "Archive & Grow", "Completed 12-frame boards archive cleanly into Past Walls via subscription tiers."]
      ],
      deliverables: [
        ["01 · Web Application", "Full-stack family sharing platform with calm, non-gamified UI."],
        ["02 · Row-Level Security", "Database-level tenant & viewer isolation protecting family media."],
        ["03 · 7-Language i18n", "Localized interface and subscription billing for global households."],
        ["04 · Media Pipeline", "Optimized cloud image uploads, thumbnails, and past-wall archives."],
        ["05 · Design System", "Playful sky-and-corkboard visual identity tailored for parents & children."],
        ["06 · SaaS SEO & Launch", "Search-ready landing architecture and subscription onboarding."]
      ],
      servicesUsed: [
        ["Web Development", "software-development.html"],
        ["Product Design & UX", "services.html"],
        ["SaaS SEO & Growth", "digital-marketing.html"]
      ],
      faqs: [
        ["How does LetsPut keep children's photos private compared to social apps?", "Isolation is enforced at the database row level rather than just hidden in the UI, with zero public profiles, search indexing, or social feeds."],
        ["Why limit each active wall to 12 frames?", "Limiting active boards to 12 pinned frames removes endless-scroll fatigue and turns each completed wall into a meaningful archived chapter."],
        ["Can relatives view a wall without paying or managing settings?", "Yes. Account owners invite relatives with scoped viewer permissions that can be revoked anytime."],
        ["How many languages does the platform support?", "LetsPut ships with seven interface languages and localized subscription checkout out of the box."]
      ]
    },

    "legacystream-ai-biography-platform": {
      tags: ["Claude AI", "ElevenLabs Voice", "6 User Roles", "Stripe Credits", "20 Life Domains"],
      inShort: [
        "AI voice biographer ('Clara') conducts natural phone/web interviews and drafts structured memoir chapters",
        "Six distinct workspaces: Author, Family Contributor, Biography Coach, Ghostwriter, Admin, and Billing",
        "20 structured life domains across 5 pillars so no chapter of a person's life story is missed",
        "Tiered Stripe subscriptions plus usage-based voice credit ledger and smart top-up alerts"
      ],
      beforeTitle: "Before: Scattered Memories & Stalled Memoirs",
      beforeItems: [
        "Writing a full life story overwhelmed authors staring at a blank page with decades of unorganized memories.",
        "Traditional ghostwriting cost tens of thousands of dollars with manual scheduling and transcription.",
        "Families, coaches, and editors had no shared workspace with role-appropriate privacy controls."
      ],
      afterTitle: "After: Guided AI Voice Interviews to Structured Book Drafts",
      afterItems: [
        "Clara calls or chats on schedule, asking warm follow-up questions across 20 structured life subsections.",
        "Six role-based dashboards coordinate authors, family contributors, human coaches, and ghostwriters.",
        "Automated Stripe subscription & credit ledger tracks every interview minute and chapter milestone."
      ],
      showcase: [
        {
          tab: "Clara Voice Call",
          tag: "AI Biographer",
          title: "Scheduled Incoming Call With Clara",
          img: "assets/img/cases/legacystream-clara-incoming-call.webp",
          desc: "Authors receive a friendly, familiar call interface—no technical prompting required, just natural storytelling.",
          points: ["Powered by conversational LLM reasoning & lifelike voice synthesis", "Remembers context from earlier chapters and sessions", "Accessible for seniors on desktop or phone"]
        },
        {
          tab: "Live Interview",
          tag: "Guided Session",
          title: "Real-Time Voice Session & Chapter Mapping",
          img: "assets/img/cases/legacystream-clara-live-session.webp",
          desc: "Live waveform, pause/resume controls, and real-time transcript structuring map spoken stories into 20 life domains.",
          points: ["Covers History, Family, Education, Associations & Passions", "Automatic chapter tagging & narrative continuity", "Seamless switch between voice and text chat"]
        },
        {
          tab: "Author Dashboard",
          tag: "20 Life Domains",
          title: "Visual Biography Completion Tracker",
          img: "assets/img/cases/legacystream-author-dashboard.webp",
          desc: "Authors see overall memoir completion and subsection progress across all five life pillars at a glance.",
          points: ["Clear subsection checklists & next-topic prompts", "Invite family members to contribute memories", "Review and refine AI-drafted chapters"]
        },
        {
          tab: "Coach & Admin",
          tag: "Multi-Role Ops",
          title: "Coach Oversight & Platform Administration",
          img: "assets/img/cases/legacystream-coach-dashboard.webp",
          desc: "Biography coaches and admins track cohort progress and credit health without intruding on private drafts unless invited.",
          points: ["Role-isolated permissions across 6 user types", "Full usage ledger & subscription management", "Built-in messaging between authors and coaches"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/legacystream-chat-ready.webp", title: "Conversational Chat Mode", desc: "Text-first storytelling option synced to the exact same 20-domain memoir graph." },
        { img: "assets/img/cases/legacystream-admin-dashboard.webp", title: "Platform Admin Console", desc: "System-wide user telemetry, session health, and billing oversight." },
        { img: "assets/img/cases/legacystream-credits.webp", title: "Stripe Subscriptions & Credit Ledger", desc: "Tiered plans, voice-minute top-ups, and transparent transaction history." },
        { img: "assets/img/cases/legacystream-messages.webp", title: "In-App Coach & Ghostwriter Messaging", desc: "Direct collaboration thread keeping feedback tied to memoir chapters." },
        { img: "assets/img/cases/legacystream-preferences.webp", title: "Interview & Voice Preferences", desc: "Customize call schedules, pacing, and biography tone." },
        { img: "assets/img/cases/legacystream-website.webp", title: "Warm Editorial Marketing Website", desc: "Public brand site matching the product's human storytelling craft." }
      ],
      flow: [
        ["01", "Schedule Session", "Author books a recurring interview slot or starts an instant voice/chat session."],
        ["02", "Clara Interviews", "AI biographer asks empathetic, context-aware questions across 20 life domains."],
        ["03", "Chapter Drafting", "Spoken answers are transcribed, organized, and woven into clean prose."],
        ["04", "Family & Coach Input", "Relatives add perspectives while human coaches & ghostwriters polish chapters."],
        ["05", "Memoir Ready", "Usage credits reconcile automatically as chapters compile into a finished book."]
      ],
      deliverables: [
        ["01 · AI Voice Biographer", "Real-time LLM + voice synthesis interview engine ('Clara')."],
        ["02 · 6-Role Web Platform", "Dedicated workspaces for Authors, Family, Coaches, Ghostwriters & Admins."],
        ["03 · 20-Domain Framework", "Structured memoir taxonomy tracking progress across life chapters."],
        ["04 · Stripe Credit Engine", "Subscriptions, top-up packs, ledger audit & low-balance alerts."],
        ["05 · Messaging & Alerts", "In-app collaboration and smart notification preferences."],
        ["06 · Public Brand Website", "High-converting marketing site unified with the app experience."]
      ],
      servicesUsed: [
        ["AI Development", "software-development.html"],
        ["SaaS Web Applications", "software-development.html"],
        ["Product Design & UX", "services.html"]
      ],
      faqs: [
        ["Can you integrate LLMs and natural voice synthesis into one real-time web app?", "Yes. We connect frontier LLMs with low-latency voice streaming, session memory, and structured chapter extraction."],
        ["How does role privacy work across 6 different user types?", "Role-based access controls ensure admins monitor platform health without reading private stories, while coaches and family see only granted sections."],
        ["How is usage-based voice AI monetized?", "Tiered Stripe subscriptions allocate monthly interview credits, paired with one-click credit top-ups and an auditable ledger."]
      ]
    },

    "beesapp-platform-system-rebuild": {
      tags: ["FastAPI", "Next.js", "Flutter iOS & Android", "Docker DevOps", "99.9% Uptime"],
      inShort: [
        "Complete clean-slate rebuild replacing three conflicting legacy codebases before market launch",
        "74% faster load times, 99.9% production uptime, and 40% lower monthly cloud infrastructure costs",
        "Unified FastAPI backend powering Next.js merchant/admin portals and native Flutter iOS & Android apps",
        "Hardened security, automated CI/CD container pipelines, and full bilingual Arabic/English support"
      ],
      beforeTitle: "Before: Three Conflicting Stacks & Launch Risk",
      beforeItems: [
        "Inherited platform suffered from mismatched codebases, zero documentation, and critical security gaps.",
        "Slow API responses and manual server deployments threatened to collapse under launch-day retail traffic.",
        "Fixing patches on top of broken foundations cost more than a clean architectural rebuild."
      ],
      afterTitle: "After: Unified FastAPI + Next.js + Flutter Ecosystem",
      afterItems: [
        "Single documented FastAPI core serving consumers, retail merchants, and platform admins reliably.",
        "74% faster screen loads and 40% lower hosting spend via containerized DevOps infrastructure.",
        "Flutter mobile app shipped live to both the Apple App Store and Google Play Store."
      ],
      showcase: [
        {
          tab: "Consumer Rewards App",
          tag: "Flutter Mobile",
          title: "Fast Bilingual Offers & Loyalty Discovery",
          img: "assets/img/cases/BeesAppNew1.webp",
          desc: "Shoppers browse nearby dining and retail offers, redeem rewards, and track points in a snappy Flutter experience.",
          points: ["74% faster load performance vs. legacy build", "Native RTL Arabic & English UI support", "Live on both App Store and Google Play"]
        },
        {
          tab: "Merchant & Admin Hub",
          tag: "Next.js Portal",
          title: "Real-Time Merchant Campaigns & Analytics",
          img: "assets/img/cases/beesapp-dashboard.webp",
          desc: "Partner brands manage offers, redemptions, and store performance from a clean web command center.",
          points: ["Unified FastAPI data model across web & mobile", "Role-based merchant & super-admin controls", "Hardened authentication & audit logging"]
        },
        {
          tab: "Offer Redemption",
          tag: "In-Store Flow",
          title: "Frictionless QR & Reward Redemption",
          img: "assets/img/cases/BeesAppnew2.webp",
          desc: "Instant redemption validation keeps checkout queues moving while logging attribution in real time.",
          points: ["Sub-second API verification", "Zero duplicate or fraudulent redemptions", "99.9% uptime through retail peak hours"]
        },
        {
          tab: "Public Launch Site",
          tag: "Web Presence",
          title: "High-Converting Consumer & Partner Landing Page",
          img: "assets/img/cases/beesapp-landingpage.webp",
          desc: "Drives app downloads and merchant sign-ups with clear value propositions and store links.",
          points: ["SEO-ready Next.js architecture", "40% lower cloud operating cost", "Containerized zero-downtime releases"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/BeesappNew.webp", title: "Unified Brand & App System", desc: "Cohesive visual identity across mobile, web dashboard, and partner touchpoints." },
        { img: "assets/img/cases/BeesAppnew3.webp", title: "Category & Venue Filtering", desc: "Instant category tabs for restaurants, cafes, and retail partners." },
        { img: "assets/img/cases/BeesAppnew4.webp", title: "Reward Wallet & History", desc: "Transparent point balances and past savings for repeat retention." }
      ],
      flow: [
        ["01", "Technical Audit", "Assessed legacy technical debt, security exposures, and data migration paths."],
        ["02", "FastAPI Core", "Engineered a clean, documented REST architecture and relational schema."],
        ["03", "Next.js & Flutter", "Built web dashboards and cross-platform iOS/Android apps in parallel."],
        ["04", "Hardened DevOps", "Containerized services with automated CI/CD, backups, and monitoring."],
        ["05", "Dual-Store Launch", "Passed App Store & Google Play review and sustained 99.9% live uptime."]
      ],
      deliverables: [
        ["01 · FastAPI Backend", "High-throughput Python API replacing three fragmented legacy services."],
        ["02 · Flutter Mobile Apps", "iOS & Android consumer apps with bilingual RTL/LTR support."],
        ["03 · Next.js Dashboards", "Merchant portal, admin console, and public marketing website."],
        ["04 · Security Hardening", "Patched auth flows, encrypted secrets, and strict input validation."],
        ["05 · Cloud & DevOps", "Containerized deployment cutting hosting costs by 40%."]
      ],
      servicesUsed: [
        ["Custom Software Development", "software-development.html"],
        ["Flutter Mobile Apps", "software-development.html"],
        ["Cloud & DevOps", "software-development.html"]
      ],
      faqs: [
        ["When is a full rebuild safer than patching an inherited codebase?", "When multiple undocumented stacks fight each other and security/deployment risks make incremental fixes slower and costlier than a clean core."],
        ["Did existing business logic survive the rebuild?", "Yes. We audited every rule first, preserved core domain logic, and eliminated redundant services."],
        ["How did hosting costs drop by 40% while speed improved 74%?", "Consolidating three bloated server stacks into a lean containerized FastAPI + Next.js architecture removed idle compute overhead."]
      ]
    },

    "shabist-fashion-ecommerce-store": {
      tags: ["Shopify + Custom Frontend", "Streetwear Brand", "Collection Taxonomy", "Ecommerce SEO", "Rebrand-Ready"],
      inShort: [
        "Art-led streetwear storefront balancing bold cultural graphics with frictionless 2-tap buying",
        "Structured collection taxonomy across Japanese Art, Peshawar Craft, Car Culture, and Nature lines",
        "Mobile-first product pages with instant size selection, clear fabric answers, and fast checkout",
        "Rebrand-ready architecture preserving catalogue URLs, SEO equity, and analytics tracking"
      ],
      beforeTitle: "Before: Bold Artwork Hidden Behind Cluttered Buying Paths",
      beforeItems: [
        "Expressive graphic apparel needed editorial presentation without burying sizes, pricing, and checkout.",
        "Growing artwork themes lacked a scalable collection taxonomy for search engines and repeat shoppers.",
        "An upcoming brand evolution required foundations that wouldn't reset SEO or catalogue data."
      ],
      afterTitle: "After: Culture Printed on Cotton—Engineered to Convert",
      afterItems: [
        "High-contrast storefront putting graphic tees and heavyweight hoodies front and center.",
        "Clean collection hierarchy + keyword-targeted metadata + GA4/Meta conversion tracking from day one.",
        "Thumb-friendly mobile product pages engineered for social traffic converting on phones."
      ],
      showcase: [
        {
          tab: "Art-Led Homepage",
          tag: "Storefront UX",
          title: "Editorial Streetwear Presence That Sells",
          img: "assets/img/cases/shabist-homepage.webp",
          desc: "Showcases signature cultural artwork drops while leading shoppers straight into core collections.",
          points: ["Curated cultural themes (Japanese Art, Peshawar Craft, Car Culture)", "Fast image delivery without sacrificing print detail", "Clear navigation from hero drop to collection grids"]
        },
        {
          tab: "Product Page",
          tag: "Conversion CRO",
          title: "Everything Needed to Buy, Nothing in the Way",
          img: "assets/img/cases/shabist-product-page.webp",
          desc: "Crisp garment photography, one-tap size selection, GSM fabric specs, and zero-friction checkout.",
          points: ["Upfront sizing, fit, and shipping clarity", "Fast cart drawer & accelerated checkout", "Structured Product schema for Google Shopping & organic search"]
        },
        {
          tab: "Mobile Shopping",
          tag: "Thumb-First UX",
          title: "Built for the Phone in the Buyer's Hand",
          img: "assets/img/cases/shabist-mobile.webp",
          desc: "Over 80% of streetwear traffic arrives on mobile—every tap, swipe, and sticky add-to-cart is tuned for speed.",
          points: ["Sub-2s mobile interaction feel", "Full-funnel GA4 & Meta Pixel purchase attribution", "Modular identity tokens ready for seamless rebrand"]
        }
      ],
      flow: [
        ["01", "Organic & Social Entry", "Shopper discovers a cultural graphic drop via Google search or Instagram."],
        ["02", "Collection Browse", "Filters cleanly by artwork theme, Core Collection, Tees, or Hoodies."],
        ["03", "Inspect & Size", "Views high-detail print closeups, fit guide, and selects size in one tap."],
        ["04", "Express Checkout", "Completes purchase via streamlined Shopify checkout with zero distractions."],
        ["05", "Measured Attribution", "Order and SKU events feed straight into analytics for ROAS & SEO scaling."]
      ],
      deliverables: [
        ["01 · Custom Storefront", "Art-forward Shopify storefront engineered for conversion."],
        ["02 · Collection Taxonomy", "Scalable category & theme architecture for drops and basics."],
        ["03 · Mobile CRO Pages", "High-converting PDPs with size guides and fast checkout."],
        ["04 · Ecommerce SEO", "Structured metadata, clean URLs, and Core Web Vitals optimization."],
        ["05 · Full Analytics", "End-to-end event tracking across search, social, and checkout."]
      ],
      servicesUsed: [
        ["Ecommerce Development", "software-development.html"],
        ["Technical & Store SEO", "digital-marketing.html"],
        ["Conversion Optimization", "digital-marketing.html"]
      ],
      faqs: [
        ["Should a growing fashion label use a stock Shopify theme or a custom storefront?", "A tailored storefront lets your visual identity stand apart from template stores while keeping Shopify's rock-solid checkout and inventory core."],
        ["Can an ecommerce store rebrand later without losing SEO rankings?", "Yes—by keeping clean product/collection data structures and planned 301 redirect mappings, brand visuals can evolve without starting over."]
      ]
    },

    "khayest-fashion-ecommerce-growth": {
      tags: ["+567% Monthly Sales", "~800ms → <50ms", "10x Traffic Spikes", "Ecommerce SEO", "Paid & Social"],
      inShort: [
        "+567% monthly sales growth after rebuilding platform speed, inventory sync, and acquisition",
        "Server response cut from ~800ms to under 50ms (LCP P75 2,000ms, INP P75 200ms), ready for 10x campaign spikes",
        "All-time record organic search traffic built from a standing start of near-zero visibility",
        "Unified operating system connecting storefront, automated inventory, SEO, Meta Ads, and Instagram"
      ],
      beforeTitle: "Before: Fragile Storefront Choking Rising Demand",
      beforeItems: [
        "~800ms sluggish responses and storefront instability turned paid campaign spikes into lost checkouts.",
        "Fragmented inventory caused overselling and manual stock headaches across beauty SKUs.",
        "Zero technical SEO foundation meant 100% dependence on unmeasured ad spend."
      ],
      afterTitle: "After: Sub-50ms Commerce Engine & +567% Sales Growth",
      afterItems: [
        "Sub-50ms server responses and green Core Web Vitals built to absorb 10x flash-sale traffic.",
        "Automated inventory & fulfillment sync paired with full-funnel ROAS attribution.",
        "Compounding organic search rankings hitting consecutive all-time traffic highs."
      ],
      approachImg: "assets/img/cases/khayest-fashion-ecommerce-growth-approach.webp",
      approachLabel: "Full Growth Operating System",
      approachCaption: "Platform resilience, operational automation, and measurable multi-channel acquisition working as one loop.",
      showcase: [
        {
          tab: "High-Speed Storefront",
          tag: "<50ms Response",
          title: "Beauty Storefront Built for 10x Campaign Spikes",
          img: "assets/img/cases/khayest-storefront.webp",
          desc: "Redesigned beauty shopping experience delivering instant category loads, shade clarity, and frictionless checkout.",
          points: ["Server response improved from ~800ms to <50ms", "LCP P75 at 2,000ms & INP P75 at 200ms", "+567% monthly revenue growth"]
        },
        {
          tab: "Record Organic SEO",
          tag: "Search Growth",
          title: "All-Time Organic Traffic Record From Zero",
          img: "assets/img/cases/khayest-organic-traffic-record.webp",
          desc: "Structured category SEO, product schema, and beauty search intent pages created a compounding free traffic channel.",
          points: ["Built from near-zero organic baseline to record clicks", "High-intent beauty & skincare keyword rankings", "Lower blended CAC across all channels"]
        },
        {
          tab: "Social & Brand Engine",
          tag: "Instagram & UGC",
          title: "Cohesive Social Commerce & Paid Acquisition",
          img: "assets/img/cases/khayest-instagram.webp",
          desc: "Aligned Instagram creative, influencer proof, and paid social funnels directly with high-converting landing pages.",
          points: ["Pixel + server-side conversion tracking", "Synchronized stock so promoted items never 404", "Repeat buyer retention flows"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/khayest-seo-1.webp", title: "Search Console Growth Curve", desc: "Sustained upward trajectory in impressions and non-branded beauty clicks." },
        { img: "assets/img/cases/khayest-seo-2.webp", title: "Category Keyword Rankings", desc: "First-page positions across commercial beauty and cosmetics queries." },
        { img: "assets/img/cases/khayest-seo-3.webp", title: "Technical Core Web Vitals", desc: "Verified mobile speed gains protecting paid and organic conversion rates." },
        { img: "assets/img/cases/khayest-seo-4.webp", title: "Organic Landing Page Performance", desc: "Product and collection hubs driving consistent daily orders." }
      ],
      flow: [
        ["01", "Audit & Bottlenecks", "Benchmarked ~800ms latency, checkout leaks, and inventory mismatches."],
        ["02", "Platform & Inventory", "Engineered sub-50ms storefront delivery and automated SKU stock sync."],
        ["03", "Technical & Store SEO", "Rolled out structured collection taxonomy, schema, and search copy."],
        ["04", "Paid & Social Scaling", "Launched measured Meta campaigns backed by fast product pages."],
        ["05", "+567% Compounding", "Scaled monthly sales 6.6x while organic traffic hit all-time highs."]
      ],
      deliverables: [
        ["01 · High-Speed Storefront", "Sub-50ms ecommerce architecture built for 10x traffic surges."],
        ["02 · Inventory Automation", "Real-time SKU sync eliminating oversells and manual updates."],
        ["03 · Ecommerce SEO Engine", "Technical SEO, schema, and category pages driving record organic clicks."],
        ["04 · Paid & Social Growth", "Measured Meta Ads and Instagram content funnels."]
      ],
      servicesUsed: [
        ["Ecommerce Development", "software-development.html"],
        ["SEO & Organic Growth", "digital-marketing.html"],
        ["Paid Advertising", "digital-marketing.html"]
      ],
    },

    "soundcards-music-party-game": {
      tags: ["Flutter iOS & Android", "Firebase Realtime", "Spotify & SoundCloud", "RevenueCat", "1,200+ Automated Tests"],
      inShort: [
        "One Flutter codebase shipped live to both the Apple App Store and Google Play Store",
        "Four play modes: Pass-the-Phone local party, Online Matchmaking, Private Room Codes, and AI Practice",
        "Real song search & 30-second in-app previews powered by Spotify and SoundCloud integrations",
        "1,200+ automated tests, Soundcards Plus subscriptions via RevenueCat, and dedicated marketing site"
      ],
      beforeTitle: "Before: Physical Card Game Idea Needing Dual-Store Multiplayer",
      beforeItems: [
        "Bringing a lively physical music party game to mobile meant working both in a living room and across continents.",
        "Players needed real songs playing instantly without leaving the app or breaking round timers.",
        "Short-handed lobbies and app-store safety/moderation rules can sink multiplayer launches."
      ],
      afterTitle: "After: 4-Mode Realtime Flutter Game With 1,200+ Automated Tests",
      afterItems: [
        "Firebase keeps Judge rotation, round timers, blind song playback, and winner reveals synced in milliseconds.",
        "AI bots fill empty seats or power solo Practice Mode so a match is never short a player.",
        "Passed both App Store and Google Play reviews on launch with RevenueCat subscriptions and safety moderation."
      ],
      approachImg: "assets/img/cases/soundcards-music-party-game-approach.webp",
      approachLabel: "Realtime Multiplayer Architecture",
      approachCaption: "Single Flutter build on Firebase Auth, Firestore & Cloud Functions—connected to Spotify, SoundCloud, and RevenueCat.",
      showcase: [
        {
          tab: "4 Play Modes",
          tag: "Game UX",
          title: "Local Pass-the-Phone, Online, Rooms & AI Practice",
          img: "assets/img/cases/soundcards-select-mode.webp",
          desc: "One intuitive mode picker supports couch parties, friend room codes, global matchmaking, and solo AI warmups.",
          points: ["Seamless local & global multiplayer in one app", "AI opponents ensure zero dead lobbies", "Backed by 1,200+ automated unit & integration tests"]
        },
        {
          tab: "Private Room Codes",
          tag: "Realtime Sync",
          title: "Instant Lobby Codes & Live Round State",
          img: "assets/img/cases/soundcards-room-code.webp",
          desc: "Friends join in seconds with a short code while Firestore synchronizes every submission and timer tick.",
          points: ["Sub-second state sync across iOS & Android", "Built-in reporting, blocking & name filtering", "Zero dropped rounds on mobile networks"]
        },
        {
          tab: "Vibe Locked & Songs",
          tag: "Spotify & SoundCloud",
          title: "Real Tracks & Blind 30-Second Judge Previews",
          img: "assets/img/cases/soundcards-vibe-locked.webp",
          desc: "The Judge locks the prompt card, players race to pick real songs, and the Judge listens blind before crowning a winner.",
          points: ["In-app 30-second song previews", "Haptic buzz cues when rounds begin", "Fair blind judging mechanics"]
        },
        {
          tab: "Soundcards Plus",
          tag: "Monetization",
          title: "Subscriptions, Profiles & Marketing Website",
          img: "assets/img/cases/soundcards-plus.webp",
          desc: "RevenueCat powers trials, Soundcards Plus perks, and referral rewards alongside a bold web launch hub.",
          points: ["Cross-platform subscription entitlements", "Player stats, progression & custom profiles", "Dedicated marketing website built for downloads"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/soundcards-practice-ai.webp", title: "AI Practice Mode", desc: "Solo players test song picks against smart AI personalities anytime." },
        { img: "assets/img/cases/soundcards-profile.webp", title: "Player Profile & Trophies", desc: "Tracks wins, favorite genres, and referral unlocks." },
        { img: "assets/img/cases/soundcards-app-row.webp", title: "Cohesive Multi-Screen Game Craft", desc: "Vibrant card art, dark/light contrast, and tactile motion." },
        { img: "assets/img/cases/soundcards-marketing-hero.webp", title: "Companion Marketing Website", desc: "Web launchpad funneling social traffic straight to iOS & Android stores." }
      ],
      servicesUsed: [
        ["Flutter Game & App Dev", "software-development.html"],
        ["Realtime Firebase Backend", "software-development.html"],
        ["Web & Launch Marketing", "digital-marketing.html"]
      ]
    },

    "blisschat-creator-marketplace": {
      tags: ["Creator Marketplace", "Paid Timed Chat", "Digital Wallet", "Affiliate Splits", "Trust & Moderation"],
      inShort: [
        "All-in-one creator marketplace uniting discovery, digital orders, and paid time-metered live chat",
        "Built-in wallet, automated creator payouts, and multi-tier affiliate commission tracking",
        "Server-enforced session timers, escrow rules, and trust/abuse moderation controls",
        "Live production platform replacing manual DMs, spreadsheets, and off-platform payment links"
      ],
      approachImg: "assets/img/cases/blisschat-creator-marketplace-approach.webp",
      approachLabel: "Marketplace & Wallet Architecture",
      approachCaption: "Discovery, timed paid chat sessions, escrow rules, creator payouts, and affiliate attribution in one system.",
      showcase: [
        {
          tab: "Marketplace Home",
          tag: "blisschat.live",
          title: "Creator Discovery, Orders & Live Paid Sessions",
          img: "assets/img/cases/blisschat-homepage.webp",
          desc: "Fans discover verified creators, book custom orders or timed 1-on-1 chat sessions, and pay securely in one flow.",
          points: ["Real-time availability & timed chat billing", "Automated creator & affiliate revenue splits", "Abuse reporting, blocking, and admin oversight"]
        },
        {
          tab: "System Architecture",
          tag: "Business Rules",
          title: "Escrow, Session Timers & Payout Ledger",
          img: "assets/img/cases/blisschat-creator-marketplace-approach.webp",
          desc: "Every credit top-up, minute billed, refund rule, and creator payout is enforced by auditable server state.",
          points: ["Zero manual spreadsheet reconciliation", "Instant wallet top-ups & ledger history", "SEO-ready creator profile pages"]
        }
      ],
      servicesUsed: [
        ["Marketplace Development", "software-development.html"],
        ["Payments & Wallet Systems", "software-development.html"],
        ["Technical SEO", "digital-marketing.html"]
      ]
    },

    "wein-roadside-assistance-platform": {
      tags: ["Codebase Takeover", "2 Flutter Apps", "Laravel Recovery", "3 Languages", "Realtime Dispatch"],
      inShort: [
        "Rescued an unfinished two-sided roadside assistance marketplace in Algeria and brought it to release",
        "Stabilized both the Customer Flutter app and Wein Partner provider app from an inherited codebase",
        "Relocated and recovered the Laravel backend onto EU cloud infrastructure with realtime request/offer sync",
        "Trilingual support (Arabic, French, English) shipped to Google Play closed testing"
      ],
      approachImg: "assets/img/cases/wein-roadside-assistance-platform-approach.webp",
      approachLabel: "Two-Sided Rescue & Dispatch Lifecycle",
      approachCaption: "Customer app, Wein Partner tow/mechanic app, and recovered Laravel backend sharing one live request lifecycle.",
      showcase: [
        {
          tab: "Customer Breakdown Flow",
          tag: "Driver App",
          title: "Pin Roadside Location & Request Immediate Help",
          img: "assets/img/cases/wein-customer-home.webp",
          desc: "Stranded drivers select towing, tire, battery, or mechanic help and broadcast their GPS pin in seconds.",
          points: ["GPS location pinning & service category picker", "Live provider offers & ETA visibility", "Arabic, French & English localization"]
        },
        {
          tab: "GPS Pin & Requests",
          tag: "Live Tracking",
          title: "Real-Time Request Tracking & Status Updates",
          img: "assets/img/cases/wein-customer-location.webp",
          desc: "Customers follow their active request from provider offer acceptance through arrival and completion.",
          points: ["Synchronized request states across both apps", "Push notifications on every status change", "In-app support & request history"]
        },
        {
          tab: "Partner Dispatch App",
          tag: "Provider Side",
          title: "Wein Partner Dashboard for Tow Trucks & Mechanics",
          img: "assets/img/cases/wein-partner-dashboard.webp",
          desc: "Nearby service providers receive live breakdown alerts, send price/ETA offers, and manage active jobs.",
          points: ["Online/offline availability toggle", "Service radius & capability configuration", "Subscription & earnings tracking"]
        },
        {
          tab: "Partner Earnings",
          tag: "Provider Wallet",
          title: "Transparent Job Earnings & Subscription Tiers",
          img: "assets/img/cases/wein-partner-earnings.webp",
          desc: "Providers track completed rescues, revenue summaries, and partner plan status right from their phone.",
          points: ["Recovered & hardened Laravel API on EU cloud", "All inherited crash & state bugs resolved", "Delivered to Google Play closed testing"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/wein-customer-requests.webp", title: "Customer Request Lifecycle", desc: "Clear history of active, accepted, and completed roadside rescues." },
        { img: "assets/img/cases/wein-customer-support.webp", title: "In-App Driver Support", desc: "Direct assistance and profile controls in three languages." },
        { img: "assets/img/cases/wein-partner-requests.webp", title: "Incoming Provider Requests", desc: "Realtime breakdown queue for nearby tow and mechanic partners." },
        { img: "assets/img/cases/wein-partner-services.webp", title: "Provider Service Setup", desc: "Partners configure vehicle types and roadside capabilities offered." },
        { img: "assets/img/cases/wein-partner-subscription.webp", title: "Partner Subscription Management", desc: "Built-in provider plan activation and billing status." }
      ],
      servicesUsed: [
        ["App Takeover & Rescue", "software-development.html"],
        ["Flutter Mobile Development", "software-development.html"],
        ["Backend Cloud Migration", "software-development.html"]
      ]
    },

    "scrap-cars-4-cash": {
      tags: ["Google Search Ads", "Google Business Profile", "Meta Paid Social", "Local SEO", "Toronto & GTA"],
      inShort: [
        "Multi-channel local lead engine keeping inbound phone calls ringing across Toronto and the GTA",
        "High-intent Google Search Ads + Google Business Profile optimization capturing urgent same-day sellers",
        "Conversion-focused homepage answering payout, towing, and paperwork questions upfront",
        "Unified messaging across Google Ads, GBP, Meta Ads, Instagram, and Facebook"
      ],
      approachImg: "assets/img/cases/scrap-cars-4-cash-approach.webp",
      approachLabel: "Multi-Channel Local Acquisition Loop",
      approachCaption: "Search intent, Maps visibility, paid social recall, and a phone-first landing experience aligned around qualified calls.",
      showcase: [
        {
          tab: "Conversion Homepage",
          tag: "Phone-First UX",
          title: "Built for Urgent Same-Day Car Sellers",
          img: "assets/img/cases/scrapcars4cash-homepage.webp",
          desc: "Answers cash payout, free towing, and GTA coverage immediately with tap-to-call and instant quote CTAs.",
          points: ["Clear GTA service-area trust signals", "Frictionless mobile tap-to-call triggers", "Practical FAQ copy removing seller hesitation"]
        },
        {
          tab: "GBP Inbound Calls",
          tag: "Local Pack Proof",
          title: "Consistent Direct Calls From Google Maps & Search",
          img: "assets/img/cases/scrapcars4cash-gbp-calls.webp",
          desc: "Optimized Google Business Profile categories, posts, and local authority turned urgent Map searches into direct calls.",
          points: ["Verified growth in direct GBP phone enquiries", "Synchronized Google Ads & negative keyword hygiene", "Paid social retargeting across GTA postcodes"]
        }
      ],
      servicesUsed: [
        ["Google Ads & PPC", "digital-marketing.html"],
        ["Local SEO & GBP", "digital-marketing.html"],
        ["Paid Social & CRO", "digital-marketing.html"]
      ]
    },

    "qalbsync-flutter-mobile-app": {
      tags: ["Flutter iOS & Android", "Multi-Habit Data Model", "Calendar & Streaks", "Cultural Visual Craft", "Early Access"],
      inShort: [
        "Cross-platform spiritual & daily habit-tracking app engineered from a single Flutter codebase",
        "Unified data model supporting yes/no completions, counted repetitions, and scheduled gatherings",
        "Calm, culturally authentic emerald-and-cream visual identity without noisy gamification",
        "Complete account lifecycle: onboarding, email verification, calendar history, progress charts, and settings"
      ],
      approachImg: "assets/img/cases/qalbsync-flutter-mobile-app-approach.webp",
      approachLabel: "Unified Flutter Habit Architecture",
      approachCaption: "One coherent Flutter codebase powering onboarding, flexible habit schemas, calendar views, and progress insights.",
      showcase: [
        {
          tab: "Onboarding & Auth",
          tag: "Account Lifecycle",
          title: "Warm Onboarding & Verified Sign-In",
          img: "assets/img/cases/qalbsync-onboarding.webp",
          desc: "Welcomes users into a serene, intentional interface with secure verification and personalized habit setup.",
          points: ["Clean onboarding & email verification flow", "Culturally authentic typography & iconography", "Native 60fps feel on iOS and Android"]
        },
        {
          tab: "Calendar & Events",
          tag: "Daily Rhythm",
          title: "Monthly Habit Calendar & Upcoming Gatherings",
          img: "assets/img/cases/qalbsync-calendar.webp",
          desc: "Users review completed days at a glance and track upcoming community or family gatherings.",
          points: ["Clear visual completion markers per day", "Integrated event & gathering reminders", "Zero cluttered menus"]
        },
        {
          tab: "Progress Analytics",
          tag: "Consistency Insights",
          title: "Encouraging Progress Trends Without Guilt",
          img: "assets/img/cases/qalbsync-progress.webp",
          desc: "Visualizes weekly and monthly consistency across diverse habit types in a calm, motivating layout.",
          points: ["Supports binary, count-based & timed habits", "Fast local responsiveness with cloud sync", "Privacy-respecting account settings"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/qalbsync-habits-banner.webp", title: "Flexible Multi-Habit Cards", desc: "Track daily prayers, reading, reflection, and custom routines in one model." },
        { img: "assets/img/cases/qalbsync-progress-banner.webp", title: "Longitudinal Streak & Trend Views", desc: "Spot steady personal momentum across weeks and months." },
        { img: "assets/img/cases/qalbsync-verification.webp", title: "Secure Verification Flow", desc: "Frictionless OTP verification protecting user journals." },
        { img: "assets/img/cases/qalbsync-settings.webp", title: "Preferences & Account Control", desc: "Notification schedules, themes, and full data control." }
      ],
      servicesUsed: [
        ["Flutter Mobile Development", "software-development.html"],
        ["Product Design & Branding", "services.html"],
        ["App Launch & Growth", "digital-marketing.html"]
      ]
    },

    "wajahat-caricatures-digital-products": {
      tags: ["React + Headless WP", "Automated Digital Delivery", "Meta Ads Funnel", "Technical SEO", "4.9 Customer Rating"],
      inShort: [
        "Transformed a solo artist's custom caricature skill into a scalable digital products store",
        "React frontend paired with a WordPress commerce backend for fast browsing and simple catalog updates",
        "Automated digital delivery removing the artist from manual per-order file fulfillment",
        "Meta Ads + conversion landing pages + technical SEO driving global orders across business & couple categories"
      ],
      showcase: [
        {
          tab: "Digital Storefront",
          tag: "React + WordPress",
          title: "Productized Art Store Built to Convert Globally",
          img: "assets/img/cases/wajahat-homepage.webp",
          desc: "Organizes Business, Couple, and Professional caricature lines with clear turnaround expectations, reviews, and instant checkout.",
          points: ["Automated post-purchase digital fulfillment", "Conversion-tuned landing pages for Meta Ads traffic", "On-page & technical SEO compounding organic orders"]
        }
      ],
      servicesUsed: [
        ["Web & Ecommerce Dev", "software-development.html"],
        ["Meta Paid Social", "digital-marketing.html"],
        ["Technical SEO", "digital-marketing.html"]
      ]
    },

    "facelyzer-ai-facial-analysis-platform": {
      tags: ["Flutter Mobile App", "OpenCV Backend", "Computer Vision", "AI Style Chat", "Freemium Subscriptions"],
      inShort: [
        "Mobile computer-vision app turning any smartphone selfie into structured face-shape & proportion readings",
        "OpenCV feature-extraction pipeline tuned for diverse phone cameras, lighting, and framing",
        "Plain-language style & grooming recommendations plus an interactive AI style chat assistant",
        "End-to-end flow from guided camera framing to analysis results and premium unlocks"
      ],
      approachImg: "assets/img/cases/facelyzer-ai-facial-analysis-platform-approach.webp",
      approachLabel: "Flutter + OpenCV Vision Pipeline",
      approachCaption: "Guided mobile capture feeds an OpenCV landmark & proportion backend, returning actionable style insights in seconds.",
      showcase: [
        {
          tab: "Guided Capture",
          tag: "Camera UX",
          title: "Frame-Guided Upload for Reliable Landmark Detection",
          img: "assets/img/cases/facelyzer-upload.webp",
          desc: "Clear framing prompts help users capture an aligned photo on any phone camera so downstream CV readings stay accurate.",
          points: ["Handles varied front-camera focal lengths", "Instant pre-upload alignment checks", "Privacy-first photo handling"]
        },
        {
          tab: "OpenCV Analysis",
          tag: "Vision Pipeline",
          title: "Real-Time Landmark & Proportion Extraction",
          img: "assets/img/cases/facelyzer-processing.webp",
          desc: "Backend vision pipeline extracts key facial ratios and classifies face geometry in seconds.",
          points: ["Low-latency mobile-to-API roundtrip", "Clear visual progress feedback", "Deterministic geometric measurements"]
        },
        {
          tab: "Actionable Results",
          tag: "User Value",
          title: "Readable Face Shape & Style Recommendations",
          img: "assets/img/cases/facelyzer-result.webp",
          desc: "Translates raw geometric ratios into practical hairstyle, eyewear, and styling guidance anyone can use.",
          points: ["Visual proportion breakdown cards", "Save & compare past readings", "High shareability & retention"]
        },
        {
          tab: "AI Style Chat",
          tag: "Conversational AI",
          title: "Follow-Up Styling Q&A & Premium Tier",
          img: "assets/img/cases/facelyzer-ai-chat.webp",
          desc: "Users ask personalized grooming and style questions grounded in their analysis profile.",
          points: ["Context-aware AI styling assistant", "Clean freemium-to-premium upgrade path", "Polished warm editorial UI"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/facelyzer-premium.webp", title: "Premium Unlock Experience", desc: "Clear value framing for deep proportion reports and unlimited AI style chat." }
      ],
      servicesUsed: [
        ["Computer Vision & AI", "software-development.html"],
        ["Flutter Mobile Apps", "software-development.html"],
        ["Product Design & UX", "services.html"]
      ]
    },

    "3cx-call-control-api-openai-realtime-agent": {
      tags: ["3CX Enterprise PBX", "GPT-4o Realtime API", "Python FastAPI", "8kHz ↔ 24kHz Audio", "Docker"],
      inShort: [
        "Embedded OpenAI's GPT-4o Realtime voice agent directly inside an enterprise 3CX PBX for UAE vehicle insurance callbacks",
        "Bidirectional persistent WebSocket bridge resampling 8kHz telephony audio ↔ 24kHz OpenAI audio with RMS normalization",
        "Automated OAuth 2.0 token lifecycle keeping 3CX Call Control API sessions alive mid-call",
        "Per-call dynamic system prompt compilation + live database tool calls packaged in Docker"
      ],
      approachImg: "assets/img/cases/3cx-call-control-api-openai-realtime-agent-approach.webp",
      approachLabel: "5-Component FastAPI PBX Bridge",
      approachCaption: "Caller → 3CX SIP Trunk → FastAPI Integration Layer (Event Listener, Audio Resampler, OAuth Manager, Prompt Compiler) → GPT-4o Realtime.",
      showcase: [
        {
          tab: "Solution Overview",
          tag: "PBX Integration",
          title: "Bridging 3CX Telephony With GPT-4o Realtime",
          img: "assets/img/cases/3cx-call-control-api-openai-realtime-agent-approach.webp",
          desc: "Sits natively inside existing enterprise 3CX routing rules rather than forcing a separate phone system.",
          points: ["8kHz ↔ 24kHz real-time audio resampling & RMS leveling", "Auto-refreshing OAuth 2.0 token manager", "Sub-second conversational turn latency"]
        },
        {
          tab: "System Architecture",
          tag: "Technical Diagram",
          title: "Event Listener, WebSockets & Live Tool Execution",
          img: "assets/img/cases/3cx-architecture-diagram.webp",
          desc: "Compiles caller metadata into tailored insurance prompts on ring and executes backend tool calls during live speech.",
          points: ["Per-caller dynamic prompt compilation", "Mid-call policy lookup & callback logging", "Reproducible Docker container deployment"]
        }
      ],
      servicesUsed: [
        ["Voice AI Engineering", "software-development.html"],
        ["Enterprise API Integration", "software-development.html"],
        ["Docker & Cloud Ops", "software-development.html"]
      ]
    },

    "ai-sales-call-agent": {
      tags: ["Twilio Voice", "OpenAI Realtime", "WhatsApp Handoff", "Python FastAPI", "UAE InsurTech"],
      inShort: [
        "Automated inbound/outbound phone qualification for a UAE insurer without expanding call-center headcount",
        "Python & FastAPI voice bridge connecting Twilio telephony streams to OpenAI's Realtime Voice API",
        "Category-specific insurance conversation branches extracting structured quote fields from natural speech",
        "Instant automated WhatsApp quote delivery and human-agent escalation at the exact right moment"
      ],
      approachImg: "assets/img/cases/ai-sales-call-agent-approach.webp",
      approachLabel: "Twilio ↔ FastAPI ↔ OpenAI ↔ WhatsApp Loop",
      approachCaption: "From first phone ring through natural voice qualification to an instant written insurance quote on WhatsApp.",
      showcase: [
        {
          tab: "Voice-to-WhatsApp Flow",
          tag: "Sales Automation",
          title: "Natural Voice Qualification With Instant WhatsApp Quote",
          img: "assets/img/cases/ai-sales-call-agent-approach.webp",
          desc: "Greets callers immediately, gathers vehicle/policy details conversationally, and delivers a ready-to-buy quote straight to WhatsApp.",
          points: ["Zero hold time on inbound insurance leads", "Structured JSON extraction from natural speech", "Smart warm handoff to human specialists for complex policies"]
        }
      ],
      servicesUsed: [
        ["Conversational Voice AI", "software-development.html"],
        ["Telephony & WhatsApp APIs", "software-development.html"],
        ["CRM & Lead Automation", "digital-marketing.html"]
      ]
    },

    "to-her-focus-brand-transformation": {
      tags: ["280K+ Audience", "5 Revenue Streams", "LaGrub iOS & Android App", "15 Digital Cookbooks", "YouTube & Email"],
      inShort: [
        "Transformed a 280K+ single-platform Instagram creator into an owned multi-platform consumer brand",
        "Built 5 diversified revenue streams across custom website, YouTube, email automation, digital cookbooks, and mobile app",
        "Designed and shipped LaGrub—a native recipe & digital cookbook app live on the App Store and Google Play with 15 cookbooks",
        "Eliminated single-algorithm risk by converting social followers into owned subscribers and paying app members"
      ],
      approachImg: "assets/img/cases/to-her-focus-brand-transformation-approach.webp",
      approachLabel: "Owned 4-Platform Brand Ecosystem",
      approachCaption: "Connecting Instagram discovery to owned web, YouTube long-form, automated email funnels, and the LaGrub mobile app.",
      showcase: [
        {
          tab: "LaGrub Mobile App",
          tag: "iOS & Android",
          title: "15 Digital Cookbooks & Guided Recipes in One App",
          img: "assets/img/cases/LagrubNew.webp",
          desc: "Turned culinary expertise into a recurring consumer product live on both major app stores with glowing reader reviews.",
          points: ["Live on Apple App Store & Google Play", "Step-by-step recipe mode & cookbook library", "Direct ownership of customer relationships"]
        },
        {
          tab: "5-Stream Ecosystem",
          tag: "Monetization",
          title: "From Rented Followers to Owned Recurring Revenue",
          img: "assets/img/cases/to-her-focus-brand-transformation-approach.webp",
          desc: "Unified brand identity, web store, YouTube engine, email sequences, and mobile app purchases.",
          points: ["280K+ social reach funneled into owned email & app", "5 distinct monetization streams", "Cohesive visual identity across every channel"]
        }
      ],
      servicesUsed: [
        ["Mobile App Development", "software-development.html"],
        ["Brand & Web Ecosystem", "services.html"],
        ["Growth & Email Funnels", "digital-marketing.html"]
      ]
    },

    "kiwinz-ecommerce-national-growth": {
      tags: ["Meta Ads Scaling", "Ambassador Program", "Affiliate Network", "Shopify SEO", "National Expansion"],
      inShort: [
        "Scaled a haircare ecommerce brand from narrow local ad targeting into profitable nationwide demand",
        "Three-channel compounding engine combining Meta Ads, Brand Ambassadors/UGC, and Affiliate partners",
        "Turned clean-ingredient transparency into high-converting static & video ad creative",
        "Paired paid social acquisition with Shopify SEO for sustainable national ROAS"
      ],
      approachImg: "assets/img/cases/kiwinz-ecommerce-national-growth-approach.webp",
      approachLabel: "Three-Channel Compounding Growth Engine",
      approachCaption: "Meta Paid Social, Creator Ambassadors, and Affiliate distribution reinforcing Shopify conversion and organic search.",
      showcase: [
        {
          tab: "Growth Architecture",
          tag: "3-Channel Loop",
          title: "Scaling From Local Spend to National Demand",
          img: "assets/img/cases/kiwinz-ecommerce-national-growth-approach.webp",
          desc: "Replaced fatigued local ad sets with segmented national audiences, creator proof, and performance affiliates.",
          points: ["Full-funnel Meta prospecting & retargeting", "Creator UGC lowering customer acquisition cost", "Commission-aligned affiliate partner growth"]
        },
        {
          tab: "Conversion Creative",
          tag: "Ingredient Proof",
          title: "Clean Ingredients Positioned as a Conversion Lever",
          img: "assets/img/cases/kiwinznew1.webp",
          desc: "High-clarity product creative highlighting real haircare outcomes and natural formulations.",
          points: ["Thumb-stopping static & social creative", "Matched directly to Shopify product landing pages", "Improved click-through and checkout rates"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/kiwinznew2.webp", title: "Campaign Creative System", desc: "Consistent visual messaging across Meta feeds, stories, and reels." },
        { img: "assets/img/cases/kiwinznew3.webp", title: "Product Line Positioning", desc: "Clear men's and women's haircare bundles driving higher AOV." }
      ],
      servicesUsed: [
        ["Meta & Paid Social Ads", "digital-marketing.html"],
        ["Influencer & Affiliate Growth", "digital-marketing.html"],
        ["Shopify SEO", "digital-marketing.html"]
      ]
    },

    "sartorial-thrifts-digital-success": {
      tags: ["Zero-to-One Brand", "Visual Identity", "Ecommerce Website", "Small-Business SEO", "Social Creative"],
      inShort: [
        "Built a curated vintage & menswear fashion brand from absolute zero—no prior logo, site, or audience",
        "Four-pillar launch covering heritage visual identity, custom web storefront, organic SEO, and social storytelling",
        "Editorial art direction celebrating classic tailoring, ties, and timeless wardrobe pieces",
        "Cohesive brand system across web, packaging, and Instagram content"
      ],
      approachImg: "assets/img/cases/sartorial-thrifts-digital-success-approach.webp",
      approachLabel: "Four-Pillar Zero-to-One Launch",
      approachCaption: "Brand Identity, Web Storefront, Search Visibility, and Editorial Social Management built together from day one.",
      showcase: [
        {
          tab: "Social & Editorial Craft",
          tag: "Brand in the Wild",
          title: "Heritage Menswear Aesthetic Across Instagram",
          img: "assets/img/cases/sartorial-thrifts-insta.webp",
          desc: "Rich warm tones, editorial typography, and curated drop storytelling that turned first-time visitors into collectors.",
          points: ["Built from zero pre-existing digital footprint", "Recognizable heritage typography & color palette", "Consistent organic engagement & drop sell-through"]
        },
        {
          tab: "Storefront & Identity",
          tag: "Web + SEO",
          title: "Curated Online Store & Search Foundation",
          img: "assets/img/cases/sartorial2.webp",
          desc: "Clean browsing experience organized by garment era, style, and curated menswear accessories.",
          points: ["Search-optimized category & product metadata", "Mobile-first shopping flow for social drops", "End-to-end brand guidelines & social templates"]
        }
      ],
      servicesUsed: [
        ["Branding & Visual Identity", "services.html"],
        ["Ecommerce Web Development", "software-development.html"],
        ["SEO & Social Media", "digital-marketing.html"]
      ]
    },

    "mauve-shopify-fashion-ecommerce-website": {
      tags: ["Shopify Storefront", "UK Fashion Label", "Image-Led UX", "Search-Ready Taxonomy", "Day-One Analytics"],
      inShort: [
        "Designed and launched a fashion label's first Shopify store to look like an established house—never a stock template",
        "Image-led editorial lookbooks paired with clean collection structures and 2-click size-to-checkout",
        "On-page fashion SEO, structured product schema, and fast mobile Core Web Vitals baked in before launch",
        "Future-proof catalogue architecture allowing brand evolution without losing product data or search equity"
      ],
      approachImg: "assets/img/cases/mauve-shopify-fashion-ecommerce-website-approach.webp",
      approachLabel: "Editorial Shopify Commerce Architecture",
      approachCaption: "Campaign photography, clean collection taxonomy, fast mobile PDPs, and full attribution wired from day one.",
      showcase: [
        {
          tab: "Editorial Homepage",
          tag: "Brand-First UX",
          title: "Look Like a Fashion Label, Not a Generic Template",
          img: "assets/img/cases/mauve-01.webp",
          desc: "Full-bleed campaign imagery and refined typography guide shoppers effortlessly into seasonal co-ords and collections.",
          points: ["Editorial pacing with clear buy paths", "UK-wide shipping & trust bar cues", "Fast responsive image loading"]
        },
        {
          tab: "Collections & Garments",
          tag: "Catalogue UX",
          title: "Structured Collections & High-Clarity Product Views",
          img: "assets/img/cases/mauve-02.webp",
          desc: "Clean filtering, fabric drape closeups, and intuitive variant selection keep focus on the garments.",
          points: ["SEO-friendly collection & product URLs", "Streamlined mobile cart & Shopify Pay checkout", "GA4 & Meta conversion tracking verified"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/mauve-03.webp", title: "Garment Detail & Sizing Flow", desc: "Clear fit notes and variant selection designed to reduce returns." },
        { img: "assets/img/cases/mauve-04.webp", title: "Mobile Lookbook & Checkout", desc: "Seamless social-to-checkout journey on mobile browsers." }
      ],
      servicesUsed: [
        ["Shopify Storefront Design", "software-development.html"],
        ["Fashion Ecommerce SEO", "digital-marketing.html"]
      ]
    },

    "auris-ai-audiobook-app": {
      tags: ["Flutter iOS & Android", "OCR + File Intake", "AI Voice Narration", "10 UI Languages", "Offline Library"],
      inShort: [
        "Turns personal books, PDFs, and photographed pages into natural-sounding audiobooks on iOS and Android",
        "Voice-up-front UX: listeners preview and pick their preferred narrator and language before conversion begins",
        "10 localized interface languages plus full offline playback library for commuting and travel",
        "Built-in free sample preview, referral rewards, and tiered subscription design"
      ],
      approachImg: "assets/img/cases/auris-ai-audiobook-app-approach.webp",
      approachLabel: "Guided Book-to-Audio Pipeline",
      approachCaption: "File or camera page intake → voice preview selection → AI narration synthesis → offline-capable personal audiobook player.",
      showcase: [
        {
          tab: "Intake & Voice Picker",
          tag: "Guided Flow",
          title: "Upload or Photograph Pages & Preview Voices Up Front",
          img: "assets/img/cases/auris-01.webp",
          desc: "Listeners add a file or snap book pages, sample narrator voices first, and start conversion with total confidence.",
          points: ["Supports document uploads & camera page capture", "Short voice previews before spending credits", "10 global interface languages"]
        },
        {
          tab: "Audiobook Player",
          tag: "Offline Listening",
          title: "Chapter-Synced Playback Online or Offline",
          img: "assets/img/cases/auris-02.webp",
          desc: "Clean chapter navigation, speed controls, sleep timer, and offline downloads built for long listening sessions.",
          points: ["Automatic resume across sessions", "Downloaded chapters play without signal", "Calm editorial purple-and-cream UI"]
        },
        {
          tab: "Personal Library",
          tag: "Shelf & Monetization",
          title: "Organized Shelf, Free Previews & Subscriptions",
          img: "assets/img/cases/auris-03.webp",
          desc: "Tracks conversion progress, completed audiobooks, referral bonuses, and subscription plans cleanly.",
          points: ["Try-before-paying audio preview flow", "Single Flutter codebase for iOS & Android", "Complete API & service specification"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/auris-04.webp", title: "Camera Page Capture", desc: "Snap physical book pages straight into the narration queue." },
        { img: "assets/img/cases/auris-05.webp", title: "Narrator Voice Gallery", desc: "Filter voices by tone, accent, and language." },
        { img: "assets/img/cases/auris-06.webp", title: "Conversion Progress & Queue", desc: "Transparent chapter processing feedback." },
        { img: "assets/img/cases/auris-07.webp", title: "Multi-Language & Referral Settings", desc: "10 UI languages and built-in listener referral rewards." }
      ],
      servicesUsed: [
        ["Flutter iOS & Android Dev", "software-development.html"],
        ["Voice AI Product Design", "services.html"]
      ]
    },

    "apaale-freight-logistics-app": {
      tags: ["2 Flutter Apps", "Saudi Arabia Logistics", "Google Maps Live", "Firebase Realtime", "Admin REST API"],
      inShort: [
        "Dual Flutter mobile ecosystem for Saudi freight & transport: a Customer Booking App and a Driver Operations App",
        "Customers book cargo or passenger transport in steps and watch live vehicle movement on Google Maps",
        "Drivers browse orders, inspect cargo context, navigate turn-by-turn, update milestones, and track earnings",
        "Connected via REST APIs and Firebase push notifications to one central administration panel (live at apaale.com)"
      ],
      approachImg: "assets/img/cases/apaale-freight-logistics-app-approach.webp",
      approachLabel: "Two Companion Apps, One Shared Booking Source of Truth",
      approachCaption: "Customer Flutter app and Driver Flutter app synchronized via REST APIs, Google Maps telemetry, and Firebase notifications.",
      showcase: [
        {
          tab: "Customer Booking",
          tag: "Shipper App",
          title: "Clear Cargo & Transport Booking in Minutes",
          img: "assets/img/cases/apaale-01.webp",
          desc: "Customers specify pickup, drop-off, vehicle class, and schedule with transparent status updates.",
          points: ["Supports freight cargo & passenger transport", "Tailored for Saudi cities & corridors", "Instant Firebase booking confirmations"]
        },
        {
          tab: "Live Map Tracking",
          tag: "Google Maps",
          title: "Real-Time Shipment Visibility From Pickup to Drop",
          img: "assets/img/cases/apaale-02.webp",
          desc: "Live driver pin, route progress, and milestone alerts eliminate 'where is my truck?' phone calls.",
          points: ["Google Maps live vehicle telemetry", "Direct driver contact & trip timeline", "Synced with central admin operations"]
        },
        {
          tab: "Driver Dispatch",
          tag: "Driver App",
          title: "Order Context, Turn-by-Turn Navigation & Trip Control",
          img: "assets/img/cases/apaale-03.webp",
          desc: "Drivers see route distance, cargo specs, and payout details upfront before accepting and navigating.",
          points: ["One-tap milestone status transitions", "Integrated navigation & trip queue", "Built for bright-daylight cab readability"]
        },
        {
          tab: "Driver Earnings",
          tag: "Fleet Ledger",
          title: "Completed Trips & Transparent Driver Payouts",
          img: "assets/img/cases/apaale-04.webp",
          desc: "Drivers monitor daily/weekly trip earnings and history directly inside the companion app.",
          points: ["Real-time earnings breakdown", "Bilingual-ready Saudi market UX", "Single shared booking record across all 3 systems"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/apaale-05.webp", title: "Vehicle & Load Selection", desc: "Match cargo weight and dimensions to the right truck class." },
        { img: "assets/img/cases/apaale-06.webp", title: "Active Trip Milestones", desc: "Step-by-step pickup, in-transit, and proof-of-delivery states." },
        { img: "assets/img/cases/apaale-07.webp", title: "Order History & Receipts", desc: "Searchable ledger of past shipments for business shippers." },
        { img: "assets/img/cases/apaale-08.webp", title: "Driver Profile & Compliance", desc: "Vehicle documents, ratings, and account verification." }
      ],
      servicesUsed: [
        ["Dual-App Flutter Dev", "software-development.html"],
        ["Maps & Realtime Systems", "software-development.html"]
      ]
    },

    "m3kom-consultation-app": {
      tags: ["Two Flutter Apps", "Client + Consultant", "Shared REST API", "Booking & Scheduling", "Dual Store Publishing"],
      inShort: [
        "Two purpose-built Flutter apps—one for clients seeking advice, one for consultants running their practice",
        "Shared REST API keeps availability calendars, bookings, notifications, and session states in lockstep",
        "Clients search specialists, compare profiles, book slots, and join sessions cleanly",
        "Consultants manage schedules, incoming bookings, client threads, and earnings without consumer UI clutter"
      ],
      approachImg: "assets/img/cases/m3kom-consultation-app-approach.webp",
      approachLabel: "Two Focused Flutter Apps on One Shared REST API",
      approachCaption: "Separate tailored UX for advice-seekers and professional consultants, synchronized in real time through one core service.",
      showcase: [
        {
          tab: "Two-App Architecture",
          tag: "Marketplace Sync",
          title: "Client Discovery App + Consultant Practice App",
          img: "assets/img/cases/m3kom-consultation-app-approach.webp",
          desc: "Separating the two roles kept each app fast and intuitive while every booking and notification syncs instantly.",
          points: ["Dedicated User App & Consultant App in Flutter", "Unified REST API booking & calendar sync", "End-to-end App Store & Google Play publishing"]
        }
      ],
      servicesUsed: [
        ["Flutter Marketplace Apps", "software-development.html"],
        ["API Integration & Launch", "software-development.html"]
      ]
    },

    "passgeni-ai-password-generator": {
      tags: ["Flutter Mobile App", "OpenAI GPT API", "Memorable Entropy", "Custom Site Rules", "Companion Website"],
      inShort: [
        "Solves password reuse by generating passwords that are both cryptographically strong and human-memorable",
        "Users pick a theme/feel and exact website character rules (length, symbols, digits, case) in seconds",
        "Flutter mobile app connected to GPT & REST APIs for instant tailored suggestions and one-tap copy",
        "Delivered alongside the product's first launch website"
      ],
      approachImg: "assets/img/cases/passgeni-ai-password-generator-approach.webp",
      approachLabel: "Prompt + Rule Engine → Strong Memorable Passwords",
      approachCaption: "Combines user-chosen mnemonics/themes with strict character constraints so strong passwords don't get forgotten.",
      showcase: [
        {
          tab: "Prompt & Rules",
          tag: "Generator UX",
          title: "Set Website Rules & Generate in Seconds",
          img: "assets/img/cases/passgeni-01.webp",
          desc: "Toggle length, uppercase, numbers, and symbols, add an optional cue word, and generate strong memorable options instantly.",
          points: ["Respects strict per-website password rules", "Strength indicator & one-tap clipboard copy", "Zero Vault lock-in required to use"]
        },
        {
          tab: "Worked Suggestions",
          tag: "AI + Entropy",
          title: "Human-Memorable Patterns With High Entropy",
          img: "assets/img/cases/passgeni-02.webp",
          desc: "Replaces impossible random strings and weak reused passwords with vivid combinations users actually recall.",
          points: ["Fast GPT-backed suggestion loop", "Clean high-contrast mobile UI", "Shipped with companion product website"]
        }
      ],
      servicesUsed: [
        ["Flutter App Development", "software-development.html"],
        ["OpenAI API Integration", "software-development.html"],
        ["Product Website", "software-development.html"]
      ]
    },

    "ava-ai-voice-assistant-app": {
      tags: ["Voice-First Mobile UX", "Google Gemini AI", "Natural TTS", "Firebase Backend", "Hands-Free Loop"],
      inShort: [
        "Voice-first mobile AI assistant built around speaking rhythm—not a typing chat box with a mic tacked on",
        "Continuous loop: clean speech capture → Google Gemini reasoning → natural spoken TTS reply",
        "Hands-free interaction ideal for eyes-busy, on-the-move tasks without touching a keyboard",
        "Firebase backend managing authentication, conversation context, and low-latency state"
      ],
      approachImg: "assets/img/cases/ava-ai-voice-assistant-app-approach.webp",
      approachLabel: "Continuous Voice-In → Gemini → Speech-Out Loop",
      approachCaption: "Speech capture, Google Gemini intelligence, natural text-to-speech playback, and Firebase session sync.",
      showcase: [
        {
          tab: "Voice Loop Architecture",
          tag: "Google Gemini",
          title: "Designed for Talking Rhythm, Not Typing",
          img: "assets/img/cases/ava-ai-voice-assistant-app-approach.webp",
          desc: "Tap once, speak naturally, and hear concise spoken answers synthesized cleanly without screen clutter.",
          points: ["Clean speech-to-text capture & silence detection", "Prompted for concise spoken Gemini responses", "Firebase auth & multi-turn session continuity"]
        }
      ],
      servicesUsed: [
        ["Gemini AI Integration", "software-development.html"],
        ["Voice Mobile Apps", "software-development.html"]
      ]
    },

    "screviq-screen-scanner-app": {
      tags: ["On-Device Computer Vision", "Android App", "4-Corner Perspective Fix", "100% Local Privacy", "Companion Web"],
      inShort: [
        "Turns angled photos of laptops, monitors, TVs, and lecture slides into flat, crisp, shareable screen captures",
        "100% on-device computer vision—photos never leave the user's phone for cloud processing",
        "Automatic screen border detection with manual 4-corner fine-tuning and color-preserving enhancement",
        "Shipped with local scan history, instant export, and a clean desktop/mobile product website"
      ],
      approachImg: "assets/img/cases/screviq-screen-scanner-app-approach.webp",
      approachLabel: "100% On-Device Detection & Perspective Pipeline",
      approachCaption: "Capture → auto-detect screen quad → 4-corner refine → screen-tuned color enhancement → instant save/share.",
      showcase: [
        {
          tab: "Auto Screen Detection",
          tag: "On-Device CV",
          title: "Finds Monitor & TV Edges From Any Angle",
          img: "assets/img/cases/screviq-01.webp",
          desc: "Point at a laptop, monitor, or projector screen—Screviq locks onto the display boundary automatically.",
          points: ["Runs 100% locally on the Android device", "Zero cloud upload—private work screens stay private", "Seconds from shutter to clean export"]
        },
        {
          tab: "4-Corner Precision",
          tag: "Perspective Warp",
          title: "Interactive Four-Corner Refinement & Straightening",
          img: "assets/img/cases/screviq-02.webp",
          desc: "Drag any corner handle with magnifier precision before applying perspective homography.",
          points: ["Eliminates desk & bezel clutter", "True-aspect rectangular reconstruction", "Smooth touch loupe handles"]
        },
        {
          tab: "Screen-Tuned Clarity",
          tag: "Color & Export",
          title: "Enhancement Built for Lit Displays, Not Paper",
          img: "assets/img/cases/screviq-03.webp",
          desc: "Unlike paper document scanners that bleach dark UIs, Screviq preserves dark-mode contrast and UI colors.",
          points: ["Preserves dark & light UI colour fidelity", "Local history gallery & 1-tap share", "Companion desktop/mobile marketing site"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/screviq-04.webp", title: "Clean Rectified Result", desc: "Angled monitor photo transformed into a flat screenshot-grade image." },
        { img: "assets/img/cases/screviq-05.webp", title: "Private Local Scan History", desc: "Organize and re-share past captures with explicit on-device privacy cues." },
        { img: "assets/img/cases/screviq-web-desktop.webp", title: "Screviq Product Website", desc: "Clear visual demonstration of before/after screen straightening." }
      ],
      servicesUsed: [
        ["Android & On-Device CV", "software-development.html"],
        ["Product Design & Web", "services.html"]
      ]
    },

    "sortvolt-puzzle-game": {
      tags: ["Android Puzzle Game", "100 Levels · 5 Chapters", "Colorblind-Safe Dual IDs", "Daily Circuit", "60fps Haptics"],
      inShort: [
        "Tactile cable-sorting logic puzzle game featuring 100 handcrafted levels across 5 progressive chapters",
        "Accessible by design: every cable pairs colour with a distinct geometric symbol so colour alone is never required",
        "Daily Circuit challenge, smart assist tools (Undo, Hint, Extra Port), and crisp 60fps haptic feedback",
        "Delivered complete with game design, progression curve, store listing assets, and product website"
      ],
      approachImg: "assets/img/cases/sortvolt-puzzle-game-approach.webp",
      approachLabel: "Accessible Game Mechanics & Progression Design",
      approachCaption: "Dual colour + shape identifiers, 5-chapter difficulty curve, player assists, and Daily Circuit retention loop.",
      showcase: [
        {
          tab: "Core Puzzle Board",
          tag: "60fps Gameplay",
          title: "Sort the Cables. Complete & Power the Circuit.",
          img: "assets/img/cases/sortvolt-01.webp",
          desc: "Lift matching cable plugs, route them into unified ports, and watch the board light up when powered.",
          points: ["Dual colour + icon badges for colour-vision accessibility", "Crisp haptic & visual power-up feedback", "Readable rules learned in 10 seconds"]
        },
        {
          tab: "100-Level Progression",
          tag: "5 Chapters",
          title: "Hand-Tuned Difficulty Curve & Chapter Milestones",
          img: "assets/img/cases/sortvolt-02.webp",
          desc: "Five themed chapters introduce new port constraints and board sizes without unfair difficulty walls.",
          points: ["100 progressive levels across 5 chapters", "Undo, Hint & Extra Port assists prevent frustration", "Offline-ready instant launch"]
        },
        {
          tab: "Daily Circuit",
          tag: "Retention Loop",
          title: "Fresh Daily Puzzle & Streak Rewards",
          img: "assets/img/cases/sortvolt-03.webp",
          desc: "Gives puzzle players a reason to return every day alongside the main 100-level campaign.",
          points: ["Daily Circuit mode boosting D7/D30 retention", "Neon cyber-circuit aesthetic", "Companion game landing page"]
        }
      ],
      gallery: [
        { img: "assets/img/cases/sortvolt-04.webp", title: "Mid-Game Multi-Port Logic", desc: "Layered cable groups requiring strategic staging." },
        { img: "assets/img/cases/sortvolt-05.webp", title: "Circuit Powered Celebration", desc: "Rewarding glow and level completion summary." },
        { img: "assets/img/cases/sortvolt-06.webp", title: "Chapter Select Map", desc: "Clear progression tracking across all five chapters." },
        { img: "assets/img/cases/sortvolt-07.webp", title: "Accessibility & Assist Controls", desc: "Symbol badges and fair player assists built into the HUD." },
        { img: "assets/img/cases/sortvolt-08.webp", title: "High-Tier Challenge Boards", desc: "Dense late-chapter puzzles for veteran logic players." }
      ],
      servicesUsed: [
        ["Mobile Game Development", "software-development.html"],
        ["UI/UX & Visual Craft", "services.html"]
      ]
    }
  };

  list.forEach((item) => {
    const ext = DETAILS[item.id];
    if (ext) Object.assign(item, ext);
  });
})();
