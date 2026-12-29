/* ==========================================================================
   futuriloop — Interactive Components & Motion Controller
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Scroll Progress Bar, Sticky Header Shrink & Back-to-Top */
  const scrollBar = $("#scrollProgress");
  const header = $("#siteHeader");
  const backTop = $("#backTop");

  function onScroll() {
    const y = window.scrollY || 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar && max > 0) {
      scrollBar.style.width = Math.min(100, (y / max) * 100).toFixed(1) + "%";
    }
    if (header) header.classList.toggle("is-shrunk", y > 40);
    if (backTop) backTop.classList.toggle("is-visible", y > 420);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" }));
  }

  /* ---------- 2. Mobile Slide-in Menu */
  const mobMenu = $("#mobileMenu");
  const mobOpen = $("#mobOpen");
  const mobClose = $("#mobClose");
  function setMob(open) {
    if (!mobMenu) return;
    mobMenu.setAttribute("data-open", String(open));
    mobMenu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (mobOpen) mobOpen.addEventListener("click", () => setMob(true));
  if (mobClose) mobClose.addEventListener("click", () => setMob(false));
  $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => setMob(false)));

  /* ---------- 3. ⌘K / Ctrl+K Search Overlay */
  const cmdModal = $("#cmdModal");
  const cmdOpen = $("#cmdOpen");
  const cmdInput = $("#cmdInput");
  const cmdResults = $("#cmdResults");
  const SEARCH_ROUTES = [
    { title: "Services — Engineering, AI & Growth", href: "#services" },
    { title: "Why Us — One Connected Team", href: "#why-us" },
    { title: "Process — Discovery to Scale", href: "#process" },
    { title: "Case Studies — 01 / 08", href: "#work" },
    { title: "Our Products — In-House SaaS", href: "#products" },
    { title: "Tech Stack & Toolkit", href: "#toolkit" },
    { title: "Client Testimonials", href: "#testimonials" },
    { title: "Industries We Serve", href: "#industries" },
    { title: "Ask futuriloop — FAQ Chat", href: "#faq" },
    { title: "Start Your Project — Contact", href: "#contact" }
  ];

  function renderCmd(q) {
    if (!cmdResults) return;
    const term = (q || "").trim().toLowerCase();
    const list = term ? SEARCH_ROUTES.filter((r) => r.title.toLowerCase().includes(term)) : SEARCH_ROUTES;
    cmdResults.innerHTML = list.length
      ? list.map((r) => `<a class="mega-item" href="${r.href}"><strong>${r.title}</strong></a>`).join("")
      : `<p style="padding:14px;font-size:13px;color:var(--ink-muted);">No matching sections found.</p>`;
  }

  function toggleCmd(force) {
    if (!cmdModal) return;
    const open = force !== undefined ? force : cmdModal.getAttribute("data-open") !== "true";
    cmdModal.setAttribute("data-open", String(open));
    cmdModal.setAttribute("aria-hidden", String(!open));
    if (open) {
      renderCmd("");
      if (cmdInput) { cmdInput.value = ""; setTimeout(() => cmdInput.focus(), 40); }
    }
  }
  if (cmdOpen) cmdOpen.addEventListener("click", () => toggleCmd(true));
  if (cmdModal) cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) toggleCmd(false); });
  if (cmdInput) cmdInput.addEventListener("input", (e) => renderCmd(e.target.value));
  if (cmdResults) cmdResults.addEventListener("click", (e) => { if (e.target.closest("a")) toggleCmd(false); });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleCmd();
    } else if (e.key === "Escape") {
      toggleCmd(false);
      setMob(false);
    }
  });

  /* ---------- 4. Hero Mouse-Move Subtle Parallax on Möbius Loop */
  const orbitScene = $("#orbitScene");
  const mobiusWrap = $("#mobiusWrap");
  if (orbitScene && mobiusWrap && !prefersReduced) {
    orbitScene.addEventListener("mousemove", (e) => {
      const rect = orbitScene.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      mobiusWrap.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    orbitScene.addEventListener("mouseleave", () => {
      mobiusWrap.style.transform = "";
    });
  }

  /* ---------- 5. Scroll-Reveal (fade-up 24px, 0.6s, stagger 80ms) + Count-Up */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length && !prefersReduced) {
    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach((el) => {
        if (el.classList.contains("active")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 60) {
          el.classList.add("active");
        }
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-stagger") || "0";
            entry.target.style.transitionDelay = delay + "ms";
            entry.target.classList.add("active");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
    let revealRaf = 0;
    const onScrollReveal = () => {
      if (revealRaf) return;
      revealRaf = requestAnimationFrame(() => {
        revealRaf = 0;
        revealVisible();
      });
    };
    window.addEventListener("scroll", onScrollReveal, { passive: true });
    window.addEventListener("hashchange", revealVisible);
    revealVisible();
  } else {
    revealEls.forEach((el) => el.classList.add("active"));
  }

  const countEls = $$("[data-count]");
  if ("IntersectionObserver" in window && countEls.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-count"));
        const suffix = el.getAttribute("data-suffix") || "";
        const prefix = el.getAttribute("data-prefix") || "";
        const decimals = el.getAttribute("data-decimals") ? 1 : 0;
        if (prefersReduced) {
          el.textContent = prefix + target.toFixed(decimals) + suffix;
          cio.unobserve(el);
          return;
        }
        const start = performance.now();
        function tick(now) {
          const t = Math.min(1, (now - start) / 1100);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    countEls.forEach((el) => cio.observe(el));
  }

  /* ---------- 6. Case Studies Carousel (01 / 08) */
  const CASES = [
    { tag: "FinTech SaaS", title: "Northstar Ledger — Real-Time Treasury & Payouts Platform", desc: "Rebuilt legacy monolith into a Next.js + FastAPI platform with automated reconciliation and instant bank rails.", metrics: ["+142% conversions", "99.9% uptime", "4× faster checkout"], img: "assets/img/service-dms.jpg" },
    { tag: "Commercial Fleet", title: "TruckFlow — Dealer Inventory & Instant SMS Lead Routing", desc: "Connected DMS inventory feeds, spec search, and sub-second rep SMS routing across multi-rooftop dealerships.", metrics: ["<3s lead delivery", "100% CRM sync", "3.4× reply speed"], img: "assets/img/service-routing.jpg" },
    { tag: "AI Automation", title: "DocuPulse AI — Autonomous Contract Extraction Engine", desc: "Deployed a domain-tuned LLM extraction pipeline with human-in-the-loop verification and audit trails.", metrics: ["94.6% accuracy", "70% faster review", "120+ API endpoints"], img: "assets/img/thumb-hub.webp" },
    { tag: "E-Commerce", title: "VerveCart — Headless Storefront & CRO Growth Engine", desc: "Custom headless storefront paired with technical SEO and paid acquisition across Google and Meta.", metrics: ["+218% organic traffic", "3.8× ROAS", "1.1s mobile LCP"], img: "assets/img/service-upfit.jpg" },
    { tag: "HealthTech", title: "CareLoop — Telehealth Intake & Scheduling Portal", desc: "HIPAA-ready patient onboarding, encrypted video consults, and automated appointment reminders.", metrics: ["-44% no-shows", "99.95% uptime", "4.9★ patient score"], img: "assets/img/hero-dealer-gm.webp" },
    { tag: "Logistics", title: "FreightGrid — Live Dispatch & Upfit Order Tracking", desc: "Unified order portal connecting fleet buyers, upfitters, and delivery schedules in one live timeline.", metrics: ["0 missed revisions", "50% fewer status calls", "40+ fleets live"], img: "assets/img/truck-l1.webp" },
    { tag: "EdTech", title: "SkillForge — Cohort Learning & AI Tutor Platform", desc: "Interactive curriculum builder, adaptive AI study assistant, and Stripe subscription billing.", metrics: ["28K+ active learners", "62% completion", "2.6× retention"], img: "assets/img/truck-l2.webp" },
    { tag: "PropTech", title: "Keystone — Automated Disclosure & Field Inspection App", desc: "Mobile-first field capture app synced directly to cloud document generation and client portals.", metrics: ["5× faster filings", "99.8% sync rate", "4.9★ client rating"], img: "assets/img/truck-l3.webp" }
  ];

  let caseIdx = 0;
  const caseCounter = $("#caseCounter");
  const caseTag = $("#caseTag");
  const caseTitle = $("#caseTitle");
  const caseDesc = $("#caseDesc");
  const caseMetrics = $("#caseMetrics");
  const caseImg = $("#caseImg");
  const casePrev = $("#casePrev");
  const caseNext = $("#caseNext");

  function renderCase(idx) {
    caseIdx = ((idx % CASES.length) + CASES.length) % CASES.length;
    const c = CASES[caseIdx];
    if (caseCounter) caseCounter.textContent = `${String(caseIdx + 1).padStart(2, "0")} / ${String(CASES.length).padStart(2, "0")}`;
    if (caseTag) caseTag.textContent = c.tag;
    if (caseTitle) caseTitle.textContent = c.title;
    if (caseDesc) caseDesc.textContent = c.desc;
    if (caseMetrics) caseMetrics.innerHTML = c.metrics.map((m) => `<span class="metric-chip">${m}</span>`).join("");
    if (caseImg) { caseImg.src = c.img; caseImg.alt = c.title; }
  }
  if (casePrev) casePrev.addEventListener("click", () => renderCase(caseIdx - 1));
  if (caseNext) caseNext.addEventListener("click", () => renderCase(caseIdx + 1));
  renderCase(0);

  /* ---------- 7. Industries Carousel Controls */
  const indTrack = $("#indTrack");
  const indPrev = $("#indPrev");
  const indNext = $("#indNext");
  if (indTrack && indPrev && indNext) {
    indPrev.addEventListener("click", () => indTrack.scrollBy({ left: -300, behavior: "smooth" }));
    indNext.addEventListener("click", () => indTrack.scrollBy({ left: 300, behavior: "smooth" }));
  }

  /* ---------- 8. FAQ Chat Window with Typing Dots Animation */
  const FAQS = [
    { q: "How does one connected team replace multiple agencies?", a: "Our engineers, AI specialists, product designers, and performance marketers work from the same sprint board. Your product is built SEO-ready and conversion-tracked from day one—zero handoffs." },
    { q: "How quickly can we kick off and ship an MVP?", a: "Discovery starts within 24 hours. Most marketing sites ship in 3–5 weeks, and custom web/AI MVPs launch their first testable release in 4–8 weeks with weekly live demos." },
    { q: "Do you lock clients into long-term contracts?", a: "No lock-in contracts. Projects are scoped in clear milestones, and ongoing engineering or growth retainers run month-to-month." },
    { q: "Can you integrate AI into our existing software stack?", a: "Yes. We build custom RAG pipelines, voice/chat agents, and automated workflows directly on top of your existing CRM, database, and APIs." },
    { q: "Who owns the source code and cloud accounts?", a: "You do—100%. Every repository, design file, and cloud resource lives under your organization from day one." }
  ];

  const faqQ = $("#faqQ");
  const faqA = $("#faqA");
  const faqBtns = $$(".faq-prompt-btn");
  let typingTimer = null;

  faqBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-faq"), 10) || 0;
      faqBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (!FAQS[idx] || !faqQ || !faqA) return;
      faqQ.textContent = FAQS[idx].q;
      clearTimeout(typingTimer);
      if (prefersReduced) {
        faqA.textContent = FAQS[idx].a;
        return;
      }
      faqA.innerHTML = `<span class="typing-dots" aria-label="Typing"><i></i><i></i><i></i></span>`;
      typingTimer = setTimeout(() => {
        faqA.textContent = FAQS[idx].a;
      }, 420);
    });
  });

  /* ---------- 9. Contact Form Validation & Success State */
  const contactForm = $("#contactForm");
  const formError = $("#formError");
  const formSuccess = $("#formSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = ($("#cName")?.value || "").trim();
      const email = ($("#cEmail")?.value || "").trim();
      const service = ($("#cService")?.value || "").trim();
      const msg = ($("#cMsg")?.value || "").trim();

      if (formError) formError.hidden = true;
      if (!name || !email || !email.includes("@") || !service || !msg) {
        if (formError) {
          formError.textContent = "Please fill in your name, a valid email address, a service, and a short project brief.";
          formError.hidden = false;
        }
        return;
      }

      contactForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }
})();
