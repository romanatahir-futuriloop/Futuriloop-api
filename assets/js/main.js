/* ==========================================================================
   Futuriloop Interactive Controller (Hoop Interactive Parity)
   ========================================================================== */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 0. Sticky Glass Header Scroll State */
  const siteHeader = $(".site-header");
  if (siteHeader) {
    const onScrollHeader = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();
  }

  /* ---------- 1. Desktop Mega Dropdowns */
  const dropdowns = $$(".nav-dropdown");
  function closeAllDropdowns() {
    dropdowns.forEach((dd) => {
      const btn = $(".nav-item", dd);
      const panel = $(".nav-panel", dd);
      if (btn) btn.setAttribute("aria-expanded", "false");
      if (panel) panel.setAttribute("data-open", "false");
    });
  }

  dropdowns.forEach((dd) => {
    const btn = $(".nav-item", dd);
    const panel = $(".nav-panel", dd);
    if (!btn || !panel) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      closeAllDropdowns();
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        panel.setAttribute("data-open", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-dropdown")) closeAllDropdowns();
  });

  /* ---------- 2. Mobile Glass Drawer */
  const mobileToggle = $("#mobileToggle");
  const mobileDrawer = $("#mobileDrawer");
  const mobileClose = $("#mobileClose");
  const mobileScrim = $("#mobileScrim");

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.setAttribute("data-open", "true");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.setAttribute("data-open", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (mobileToggle) mobileToggle.addEventListener("click", openMobileDrawer);
  if (mobileClose) mobileClose.addEventListener("click", closeMobileDrawer);
  if (mobileScrim) mobileScrim.addEventListener("click", closeMobileDrawer);
  $$(".mobile-drawer__links a, .mobile-drawer__foot a").forEach((a) => {
    a.addEventListener("click", closeMobileDrawer);
  });

  /* ---------- 3. Command Search Modal (⌘K / Ctrl+K) */
  const cmdModal = $("#cmdModal");
  const cmdOpen = $("#cmdOpen");
  const cmdInput = $("#cmdInput");
  const cmdResults = $("#cmdResults");

  const SEARCH_ITEMS = [
    { title: "Truck Lead Rescue", desc: "Quote requests texted to the on-duty rep in seconds", href: "truck-lead-routing.html" },
    { title: "Commercial Truck Websites & SEO", desc: "Searchable by GVWR, body & upfit on your own domain", href: "truck-dealer-websites.html" },
    { title: "DMS Integrations & Custom Upfit Software", desc: "Inventory feed sync, CRM routing & Rev A → Rev B approvals", href: "dms-integrations.html" },
    { title: "About Futuriloop", desc: "New Mexico LLC · Software, AI & Growth under one roof", href: "about.html" },
    { title: "Case Studies & Shipped Engineering", desc: "~1M truck URLs migrated, ad lead sync & 94.6% AI parser", href: "case-studies.html" },
    { title: "Friday 9:14 PM Live Demo", desc: "Watch a weekend fleet quote route to Mike or escalate to Luis", href: "index.html#demo" },
    { title: "Store ROI & Rent-vs-Own Calculators", desc: "Run the monthly gross & 3-year website rent math", href: "index.html#math" },
    { title: "Dealer Hub (Early Access)", desc: "One login for the truck, the lead, and the rep", href: "index.html#products" },
    { title: "Free 3-Minute Website Review", desc: "10-point report card video within 24 hours", href: "index.html#contact" }
  ];

  function renderSearch(query) {
    if (!cmdResults) return;
    const q = (query || "").trim().toLowerCase();
    const filtered = q
      ? SEARCH_ITEMS.filter((it) => it.title.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q))
      : SEARCH_ITEMS;
    if (!filtered.length) {
      cmdResults.innerHTML = `<div style="padding:18px;text-align:center;color:var(--color-grey);font-size:13px;">No matching Futuriloop pages found.</div>`;
      return;
    }
    cmdResults.innerHTML = filtered
      .map(
        (it) =>
          `<a class="cmd-item" href="${it.href}"><div><strong>${it.title}</strong><span>${it.desc}</span></div><span aria-hidden="true">→</span></a>`
      )
      .join("");
  }

  function openCmd() {
    if (!cmdModal) return;
    closeAllDropdowns();
    cmdModal.setAttribute("data-open", "true");
    cmdModal.setAttribute("aria-hidden", "false");
    renderSearch("");
    if (cmdInput) {
      cmdInput.value = "";
      setTimeout(() => cmdInput.focus(), 40);
    }
  }

  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.setAttribute("data-open", "false");
    cmdModal.setAttribute("aria-hidden", "true");
  }

  if (cmdOpen) cmdOpen.addEventListener("click", openCmd);
  $$("[data-open-search]").forEach((btn) => btn.addEventListener("click", openCmd));
  if (cmdModal) {
    cmdModal.addEventListener("click", (e) => {
      if (e.target === cmdModal) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", (e) => renderSearch(e.target.value));
  }
  if (cmdResults) {
    cmdResults.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeCmd();
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const isOpen = cmdModal && cmdModal.getAttribute("data-open") === "true";
      isOpen ? closeCmd() : openCmd();
    } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      openCmd();
    } else if (e.key === "Escape") {
      closeAllDropdowns();
      closeMobileDrawer();
      closeCmd();
    }
  });

  /* ---------- 4. Scroll Reveal */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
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

  /* ---------- 5. Stacked Case Studies Deck (Hoop #case-studies Interactive 3D Fan) */
  const deckRoot = $("#caseDeck");
  const deckDotsRoot = $("#deckDots");
  const deckCounter = $("#deckCounter");
  const deckNextLabel = $("#deckNextLabel");
  const deckPrev = $("#deckPrev");
  const deckNext = $("#deckNext");

  const escapeHtml = (str) =>
    String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Hydrate #caseDeck with ALL case studies from FUTURILOOP_CASES in priority order
  // (Top: Industrial Distributors, B2B Software & SaaS, Freight & Logistics)
  const rawCases = window.FUTURILOOP_CASES || [];
  if (deckRoot && rawCases.length) {
    const orderedCases = rawCases.slice();

    deckRoot.innerHTML = orderedCases
      .map((c, i) => {
        const href = c.detailUrl ? c.detailUrl : `case-study.html?id=${encodeURIComponent(c.id)}`;
        const kpis = Array.isArray(c.kpis) ? c.kpis : [];
        const heroMetric = (kpis[0] && kpis[0][0]) || c.outcome || "Live";
        const heroLabel = c.title || (kpis[0] && kpis[0][1]) || c.client;
        const submetrics = kpis.slice(1, 4);
        const statusLabel =
          c.id === "commercial-truck-dealers" || c.id === "fastenal-digital-eprocurement-inventory" ? "Live" : "Completed";
        const tags = (Array.isArray(c.cats) ? c.cats : []).slice(0, 4);

        return `
          <article class="deck-card" data-pos="${Math.min(i, 5)}" data-short="${escapeHtml(c.client || c.title)}" aria-hidden="${i !== 0}">
            <ul class="deck-tags">
              ${tags.map((t) => `<li class="deck-tag">${escapeHtml(t)}</li>`).join("")}
            </ul>
            <dl class="deck-meta">
              <div><dt>Client</dt><dd>${escapeHtml(c.client)}</dd></div>
              <div><dt>Industry</dt><dd>${escapeHtml(c.industry)}</dd></div>
              <div><dt>Scope</dt><dd>${escapeHtml(c.timeline || c.outcome)}</dd></div>
              <div><dt>Status</dt><dd>${statusLabel}</dd></div>
            </dl>
            <div class="deck-body">
              <div class="deck-copy">
                <div class="text-number">${escapeHtml(heroMetric)}</div>
                <h3 class="text-title">${escapeHtml(heroLabel)}</h3>
                <p class="text-body">${escapeHtml(c.lead)}</p>
                ${
                  submetrics.length
                    ? `<div class="deck-submetrics">${submetrics
                        .map((m) => `<div><strong>${escapeHtml(m[0])}</strong><span>${escapeHtml(m[1])}</span></div>`)
                        .join("")}</div>`
                    : ""
                }
                <div class="deck-cta-row">
                  <a class="deck-cta-btn" href="${escapeHtml(href)}">
                    <span>&rarr;</span><span>Read Full Case Study</span>
                  </a>
                </div>
              </div>
              <a class="deck-visual" href="${escapeHtml(href)}" aria-label="Open ${escapeHtml(c.client || c.title)} case study">
                <img src="${escapeHtml(c.cover)}" alt="${escapeHtml(c.title)}" loading="${i < 2 ? "eager" : "lazy"}">
              </a>
            </div>
          </article>`;
      })
      .join("");

    if (deckDotsRoot) {
      deckDotsRoot.innerHTML = orderedCases
        .map(
          (c, i) =>
            `<button type="button" data-deck-jump="${i}" aria-pressed="${i === 0}" aria-label="${escapeHtml(
              c.client || c.title
            )}"></button>`
        )
        .join("");
    }
  }

  const deckCards = $$(".deck-card");
  const deckPills = $$("[data-deck-jump]");
  let activeDeck = 0;
  let deckBusy = false;

  function renderDeckState() {
    if (!deckCards.length) return;
    const total = deckCards.length;
    deckCards.forEach((card, i) => {
      const offset = (i - activeDeck + total) % total;
      card.setAttribute("data-pos", String(Math.min(offset, 5)));
      card.setAttribute("aria-hidden", String(offset !== 0));
    });
    if (deckCounter) {
      deckCounter.textContent = `${String(activeDeck + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (deckNextLabel) {
      const nextCard = deckCards[(activeDeck + 1) % total];
      const nextTitle = nextCard ? (nextCard.getAttribute("data-short") || "Next Study") : "";
      deckNextLabel.innerHTML = `Next: <strong>${nextTitle}</strong>`;
    }
    deckPills.forEach((pill) => {
      const idx = parseInt(pill.getAttribute("data-deck-jump"), 10);
      pill.setAttribute("aria-pressed", String(idx === activeDeck));
    });
  }

  function setDeck(index, direction) {
    if (!deckCards.length || deckBusy) return;
    const total = deckCards.length;
    const target = ((index % total) + total) % total;
    if (target === activeDeck) {
      renderDeckState();
      return;
    }

    const dir = direction || (index > activeDeck ? "next" : "prev");
    const leaving = deckCards[activeDeck];
    deckBusy = true;
    leaving.classList.add(dir === "prev" ? "is-throwing-prev" : "is-throwing-next");

    activeDeck = target;
    renderDeckState();

    setTimeout(() => {
      leaving.classList.remove("is-throwing-next", "is-throwing-prev");
      deckBusy = false;
    }, 340);
  }

  if (deckCards.length) {
    renderDeckState();
    if (deckPrev) deckPrev.addEventListener("click", (e) => { e.stopPropagation(); setDeck(activeDeck - 1, "prev"); });
    if (deckNext) deckNext.addEventListener("click", (e) => { e.stopPropagation(); setDeck(activeDeck + 1, "next"); });

    deckCards.forEach((card, i) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        const pos = card.getAttribute("data-pos");
        if (pos !== "0") {
          setDeck(i, "next");
        }
      });
    });

    deckPills.forEach((p) => {
      p.addEventListener("click", () => {
        const idx = parseInt(p.getAttribute("data-deck-jump"), 10) || 0;
        setDeck(idx, idx > activeDeck ? "next" : "prev");
      });
    });

    // Touch / pointer swipe support on the stacked deck
    if (deckRoot) {
      let startX = null;
      deckRoot.addEventListener("pointerdown", (e) => {
        if (e.target.closest("a, button")) return;
        startX = e.clientX;
      });
      deckRoot.addEventListener("pointerup", (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 48) {
          setDeck(dx < 0 ? activeDeck + 1 : activeDeck - 1, dx < 0 ? "next" : "prev");
        }
      });
      deckRoot.addEventListener("pointercancel", () => { startX = null; });
    }

    // Keyboard navigation when focused or hovering inside #case-studies
    const csSection = $("#case-studies");
    if (csSection) {
      document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        const r = csSection.getBoundingClientRect();
        const inView = r.top < window.innerHeight * 0.65 && r.bottom > window.innerHeight * 0.35;
        if (!inView) return;
        if (e.key === "ArrowRight") setDeck(activeDeck + 1, "next");
        if (e.key === "ArrowLeft") setDeck(activeDeck - 1, "prev");
      });
    }
  }

  /* Scroll-progress fallback for .hww-fill when animation-timeline is unsupported */
  const hwwFills = $$(".hww-fill");
  if (hwwFills.length && (!window.CSS || !CSS.supports("animation-timeline: view()"))) {
    const updateHww = () => {
      const vh = window.innerHeight || 800;
      hwwFills.forEach((el) => {
        const rect = el.parentElement.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / Math.max(rect.height, 1)));
        el.style.setProperty("--hww-progress", prog.toFixed(2));
      });
    };
    window.addEventListener("scroll", updateHww, { passive: true });
    updateHww();
  }

  /* ---------- 6. Friday 9:14 PM Truck Lead Rescue Simulator */
  const demoRoot = $("#lead-simulator");
  if (demoRoot) {
    const TRUCKS = [
      { stock: "412", name: "2025 Ford F-550", spec: "11 ft service body", img: "assets/img/truck-l1.webp" },
      { stock: "388", name: "2026 Isuzu NPR HD", spec: "16 ft box", img: "assets/img/truck-l2.webp" },
      { stock: "377", name: "2024 Ram 5500", spec: "Flatbed", img: "assets/img/truck-l3.webp" }
    ];

    let truckIdx = 0;
    let repState = "on";
    let timers = [];
    let autoPlayed = false;

    const imgEl = $("#d2Img");
    const nameEl = $("#d2Name");
    const specEl = $("#d2Spec");
    const sendBtn = $("#d2Send");
    const badLane = $("#d2Bad");
    const goodLane = $("#d2Good");
    const phoneBox = $("#d2Phone");
    const phoneWho = $("#d2Who");
    const phoneClock = $("#d2Clock");
    const goodRes = $("#d2Res");

    function fillTruck() {
      const t = TRUCKS[truckIdx];
      if (imgEl) imgEl.src = t.img;
      if (nameEl) nameEl.textContent = t.name;
      if (specEl) specEl.textContent = t.spec;
      $$("[data-d2-stock]", demoRoot).forEach((el) => (el.textContent = t.stock));
      $$("[data-d2-name]", demoRoot).forEach((el) => (el.textContent = t.name));
    }

    function shapePath() {
      $$("[data-path]", goodLane).forEach((el) => {
        const allowed = (el.getAttribute("data-path") || "").split(" ");
        el.hidden = !allowed.includes(repState);
      });
      if (goodRes) {
        goodRes.textContent =
          repState === "on"
            ? "Mike got it at 9:14 PM. Nobody had to check an inbox."
            : "Luis got it at 9:25 PM. The manager saw the gap.";
      }
    }

    function resetSim() {
      timers.forEach(clearTimeout);
      timers = [];
      $$(".demo-event, .demo-result", demoRoot).forEach((el) => el.classList.remove("on"));
      if (phoneBox) phoneBox.style.opacity = "0.55";
      if (phoneWho) phoneWho.textContent = "Mike’s phone";
      if (phoneClock) phoneClock.textContent = "9:14 PM";
    }

    function lightStep(lane, stepNum) {
      $$(`.demo-event[data-s="${stepNum}"]`, lane).forEach((el) => {
        if (!el.hidden) el.classList.add("on");
      });
    }

    function runSim() {
      resetSim();
      fillTruck();
      shapePath();

      if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.querySelector("span").textContent = "Routing quote…";
      }

      timers.push(
        setTimeout(() => {
          if (phoneBox) phoneBox.style.opacity = "1";
          lightStep(goodLane, "0");
        }, 450)
      );

      if (repState === "on") {
        timers.push(setTimeout(() => lightStep(goodLane, "1"), 1200));
        timers.push(
          setTimeout(() => {
            const res = $(".demo-result", goodLane);
            if (res) res.classList.add("on");
          }, 1900)
        );
      } else {
        timers.push(
          setTimeout(() => {
            lightStep(goodLane, "1");
            if (phoneClock) phoneClock.textContent = "9:24 PM";
          }, 1350)
        );
        timers.push(
          setTimeout(() => {
            lightStep(goodLane, "2");
            if (phoneWho) phoneWho.textContent = "Luis’s phone";
            if (phoneClock) phoneClock.textContent = "9:25 PM";
          }, 2350)
        );
        timers.push(
          setTimeout(() => {
            const res = $(".demo-result", goodLane);
            if (res) res.classList.add("on");
          }, 3050)
        );
      }

      timers.push(setTimeout(() => lightStep(badLane, "0"), 600));
      timers.push(setTimeout(() => lightStep(badLane, "1"), 1500));
      timers.push(setTimeout(() => lightStep(badLane, "2"), 2400));
      timers.push(
        setTimeout(() => {
          const res = $(".demo-result", badLane);
          if (res) res.classList.add("on");
          if (sendBtn) {
            sendBtn.disabled = false;
            sendBtn.querySelector("span").textContent = "Send test quote again";
          }
        }, 3200)
      );
    }

    if (sendBtn) sendBtn.addEventListener("click", runSim);

    $$("[data-k]", demoRoot).forEach((btn) => {
      btn.addEventListener("click", () => {
        truckIdx = parseInt(btn.getAttribute("data-k"), 10) || 0;
        $$("[data-k]", demoRoot).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        runSim();
      });
    });

    $$("[data-rep]", demoRoot).forEach((btn) => {
      btn.addEventListener("click", () => {
        repState = btn.getAttribute("data-rep") || "on";
        $$("[data-rep]", demoRoot).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        runSim();
      });
    });

    fillTruck();
    shapePath();

    if ("IntersectionObserver" in window) {
      const simIo = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !autoPlayed) {
            autoPlayed = true;
            simIo.disconnect();
            setTimeout(runSim, 300);
          }
        },
        { threshold: 0.25 }
      );
      simIo.observe(demoRoot);
    }
  }

  /* ---------- 7. Store Math Calculators (Slow Leads + Rent vs Own) */
  const rLeads = $("#r-leads");
  const rAfter = $("#r-after");
  const rWait = $("#r-wait");
  const rClose = $("#r-close");
  const rGross = $("#r-gross");
  const rRent = $("#r-rent");

  const fmtUsd = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function updateSlowCalc() {
    if (!rLeads || !rAfter || !rWait || !rClose || !rGross) return;
    const leads = Number(rLeads.value);
    const afterPct = Number(rAfter.value);
    const waitPct = Number(rWait.value);
    const closePct = Number(rClose.value);
    const gross = Number(rGross.value);

    $("#o-leads").textContent = leads + " / mo";
    $("#o-after").textContent = afterPct + "%";
    $("#o-wait").textContent = waitPct + "%";
    $("#o-close").textContent = closePct + "%";
    $("#o-gross").textContent = fmtUsd(gross);

    const slowLeads = leads * (afterPct / 100) * (waitPct / 100);
    const trucksPerMonth = slowLeads * (closePct / 100);
    const lostMonthly = trucksPerMonth * gross;

    $("#o-lost").textContent = fmtUsd(lostMonthly);
    $("#o-trucks").textContent = trucksPerMonth.toFixed(1);
    $("#o-year").textContent = Math.round(trucksPerMonth * 12);

    const mirrorLost = $("#offer-lost-mirror");
    if (mirrorLost) mirrorLost.textContent = fmtUsd(lostMonthly);
  }

  function updateRentCalc() {
    if (!rRent) return;
    const monthly = Number(rRent.value);
    $("#o-rent").textContent = fmtUsd(monthly) + " / mo";
    $("#o-rent3").textContent = fmtUsd(monthly * 36);
    $("#o-rent1").textContent = fmtUsd(monthly * 12);
    $("#o-rent5").textContent = fmtUsd(monthly * 60);
  }

  [rLeads, rAfter, rWait, rClose, rGross].forEach((input) => {
    if (input) input.addEventListener("input", updateSlowCalc);
  });
  if (rRent) rRent.addEventListener("input", updateRentCalc);
  updateSlowCalc();
  updateRentCalc();

  const calcTabBtns = $$("[data-rvo]");
  const calcSlowPane = $("#calc-slow");
  const calcRentPane = $("#calc-rent");
  calcTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isRent = btn.getAttribute("data-rvo") === "rent";
      calcTabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (calcSlowPane) calcSlowPane.hidden = isRent;
      if (calcRentPane) calcRentPane.hidden = !isRent;
    });
  });

  /* ---------- 8. Futuriloop Client Feedback Switcher */
  const PEOPLE = [
    {
      tag: "Dealer website project · Dealership website and CRM integration",
      quote:
        "Futuriloop helped make our dealership website more flexible. Buyers can narrow down inventory with advanced filters, inquiries go straight into our CRM, and our team can draft truck descriptions with AI. The site fits the way we sell trucks.",
      name: "Emmett Narsi",
      role: "Texas Truck Sales · Feedback summary",
      img: "assets/img/t-emmett-narsi.webp"
    },
    {
      tag: "Dealer website project · Organic search for dealership listings",
      quote:
        "Futuriloop helped improve the visibility of our dealership listings in organic search. When buyers search for a specific truck, they can find what we have more easily. That’s what we wanted from the work.",
      name: "Christian Levin",
      role: "President & CEO · Feedback summary",
      img: "assets/img/t-christian-levin.webp"
    },
    {
      tag: "Worked with Futuriloop · Real estate disclosure form software",
      quote:
        "Futuriloop helped us build and update the software we use to generate real estate disclosure forms. We were really pleased with their work on the project.",
      name: "Courtney Goodman",
      role: "Product · Sellers Shield · Feedback summary",
      img: "assets/img/t-courtney.webp"
    },
    {
      tag: "Worked with Futuriloop · Public LinkedIn recommendation",
      quote:
        "“I had the pleasure of seeing the Futuriloop team excel as a key partner, delivering an online learning management system project with exceptional quality and efficiency.”",
      name: "Ali Faraz",
      role: "Founder & CEO · ACS Global Consultants",
      img: "assets/img/t-ali-faraz.webp"
    }
  ];

  const peopleTabs = $$("[data-person]");
  const personAvatar = $("#personAvatar");
  const personTag = $("#personTag");
  const personQuote = $("#personQuote");
  const personName = $("#personName");
  const personRole = $("#personRole");

  peopleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = parseInt(tab.getAttribute("data-person"), 10) || 0;
      peopleTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      const p = PEOPLE[idx];
      if (!p) return;
      if (personAvatar) {
        personAvatar.src = p.img;
        personAvatar.alt = "Portrait of " + p.name;
      }
      if (personTag) personTag.textContent = p.tag;
      if (personQuote) personQuote.textContent = p.quote;
      if (personName) personName.textContent = p.name;
      if (personRole) personRole.textContent = p.role;
    });
  });

  /* ---------- 9. Futuriloop "Ask Futuriloop" Interactive FAQ Widget */
  const FAQS = [
    {
      q: "What does “One Tech Partner” mean in practice?",
      a: "Instead of juggling a freelance developer, an AI consultant, and a separate marketing agency, you get one accountable team. We handle architecture, custom software, AI automation, rescue sprints, and acquisition under one loop—so nothing falls through the cracks."
    },
    {
      q: "How does AI Rescue work if our project is stuck?",
      a: "We audit your stalled AI app, broken agent workflow, or half-finished codebase in 48 hours. We pinpoint hallucinations, latency bottlenecks, API failures, or messy architecture—then stabilize, test, and ship it to production with clear milestones."
    },
    {
      q: "Can we hire dedicated engineers (Resource Augmentation)?",
      a: "Yes. Plug senior full-stack, mobile, AI/LLM, QA, or DevOps engineers straight into your Slack, Jira, and GitHub. You skip months of recruiting, scale capacity up or down month to month, and work with engineers active during US business hours."
    },
    {
      q: "Do you build software AND run digital growth?",
      a: "Yes—our engineering and growth divisions share one backlog. We build the platform (web, mobile, SaaS, AI) and connect it directly to technical SEO, paid acquisition, CRM automation, and conversion tracking so traffic turns into tracked revenue."
    },
    {
      q: "How fast can we launch an MVP or fix a live system?",
      a: "Focused fixes and Lead Rescue setups can go live in 7 days. Custom MVPs, AI integrations, and platform rebuilds are delivered in weekly sprints with working staging previews so you see real progress every week."
    },
    {
      q: "Will we own 100% of our code, data, and accounts?",
      a: "Always. Every repository, cloud account, ad account, database, and design file lives under your ownership with zero vendor lock-in or hidden site rent."
    },
    {
      q: "How do you work with startups vs. established teams?",
      a: "Startups rely on us as their end-to-end product and CTO partner from napkin idea to launch. Established businesses bring us in for AI Rescue, system modernization, integrations, or dedicated Resource Augmentation alongside internal teams."
    },
    {
      q: "Which hours do your engineers operate in?",
      a: "Futuriloop LLC is a US-registered engineering and growth agency based in New Mexico, USA—operating live during US business hours so standups, reviews, and urgent fixes happen in real time."
    },
    {
      q: "How is pricing structured—sprint or monthly?",
      a: "Both options are transparent and written before work starts. Choose a fixed-scope sprint for defined builds or rescue audits, or flexible month-to-month retainers for ongoing engineering, growth, and resource augmentation."
    },
    {
      q: "What happens after launch if something breaks?",
      a: "You reach the engineers who actually built your system—never a scripted ticket queue. We offer optional monitoring, SLA support, QA maintenance, and iterative growth sprints as your user base grows."
    }
  ];

  const askQ = $("#askQuestion");
  const askA = $("#askAnswer");
  const askPills = $$(".ask-pill");
  if (askQ && askA && askPills.length) {
    askPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const idx = parseInt(pill.getAttribute("data-faq"), 10) || 0;
        askPills.forEach((p) => p.setAttribute("aria-selected", String(p === pill)));
        if (FAQS[idx]) {
          askQ.textContent = FAQS[idx].q;
          askA.textContent = FAQS[idx].a;
          [askQ, askA.closest(".ask-a-row")].forEach((node) => {
            if (!node) return;
            node.classList.remove("ask-msg-animate");
            void node.offsetWidth;
            node.classList.add("ask-msg-animate");
          });
        }
      });
    });
  }

  /* Subpage FAQ Accordion — initialize collapsed/expanded state + smooth toggle */
  $$(".faq-q").forEach((btn) => {
    const item = btn.closest(".faq-item, .csd-faq-item");
    const panel = btn.nextElementSibling;
    const initialOpen = btn.getAttribute("aria-expanded") === "true" || (item && item.getAttribute("data-open") === "true");
    btn.setAttribute("aria-expanded", String(initialOpen));
    if (item) item.setAttribute("data-open", String(initialOpen));
    if (panel) panel.hidden = !initialOpen;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const nextOpen = !expanded;
      btn.setAttribute("aria-expanded", String(nextOpen));
      if (item) item.setAttribute("data-open", String(nextOpen));
      if (panel) panel.hidden = !nextOpen;
    });
  });

  /* ---------- 10. Contact Tabs & Form Handler */
  const contactTabs = $$("[data-contact-tab]");
  const reviewPane = $("#pane-review");
  const callPane = $("#pane-call");
  contactTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-contact-tab");
      contactTabs.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (reviewPane) reviewPane.hidden = mode !== "review";
      if (callPane) callPane.hidden = mode !== "call";
    });
  });

  $$("[data-open-tab]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetTab = trigger.getAttribute("data-open-tab");
      const btn = $(`[data-contact-tab="${targetTab}"]`);
      if (btn) btn.click();
    });
  });

  const phoneCodeSel = $("#revPhoneCode");
  const phoneBadge = $("#revPhoneBadge");
  const phoneInput = $("#revPhone");
  if (phoneCodeSel) {
    phoneCodeSel.addEventListener("change", () => {
      const opt = phoneCodeSel.options[phoneCodeSel.selectedIndex];
      if (phoneBadge && opt?.dataset?.cc) phoneBadge.textContent = opt.dataset.cc;
      if (phoneInput && opt?.dataset?.ph) phoneInput.placeholder = opt.dataset.ph;
    });
  }

  const reviewForm = $("#reviewForm");
  const reviewStatus = $("#reviewFormStatus");
  if (reviewForm) {
    reviewForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = ($("#revName")?.value || "").trim();
      const email = ($("#revEmail")?.value || "").trim();
      const phoneCode = ($("#revPhoneCode")?.value || "+1").trim();
      const phoneRaw = ($("#revPhone")?.value || "").trim();
      const phone = phoneRaw ? `${phoneCode} ${phoneRaw}` : "";
      const company = ($("#revCompany")?.value || "").trim();
      const site = ($("#revSite")?.value || "").trim();
      const note = ($("#revNote")?.value || "").trim();
      const smsOptIn = Boolean($("#revSmsOptIn")?.checked);
      if (!name || !email) return;

      const safeName = name.replace(/[<>&"]/g, "");
      const safeEmail = email.replace(/[<>&"]/g, "");
      const submitBtn = reviewForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      if (reviewStatus) {
        reviewStatus.hidden = false;
        reviewStatus.innerHTML = `Sending your project request, <strong>${safeName}</strong>&hellip;`;
      }

      // Direct serverless lead delivery via FormSubmit AJAX to support@futuriloop.com + fallback mailto link
      let sentOk = false;
      try {
        const res = await fetch("https://formsubmit.co/ajax/support@futuriloop.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `New Project Inquiry from ${name}${company ? " (" + company + ")" : ""}`,
            name,
            email,
            phone: phone || "Not provided",
            company: company || "Not provided",
            website: site || "Not provided",
            project_details: note || "Requested project discussion.",
            sms_updates: smsOptIn ? "Yes" : "No",
            source: "Futuriloop Homepage Contact Form"
          })
        });
        if (res.ok) sentOk = true;
      } catch (_) {}

      const subject = encodeURIComponent(`Project Inquiry: ${name}${company ? " — " + company : ""}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company || "N/A"}${site ? "\nWebsite: " + site : ""}\nSMS Updates: ${smsOptIn ? "Yes" : "No"}\n\nProject Details:\n${note || "Please reach out to discuss our project."}`
      );

      if (reviewStatus) {
        reviewStatus.hidden = false;
        if (sentOk) {
          reviewStatus.innerHTML = `&#10003; Thanks, <strong>${safeName}</strong>! Our engineering team will reach out to <strong>${safeEmail}</strong> within one business hour. Want to talk sooner? <a href="https://calendly.com/faizanbinnaeem/20min" target="_blank" rel="noopener" style="color:#c6f432;text-decoration:underline;">Book 20 minutes on Calendly &rarr;</a>`;
        } else {
          reviewStatus.innerHTML = `Opening your email client to send your inquiry to <strong>support@futuriloop.com</strong> &mdash; or <a href="https://calendly.com/faizanbinnaeem/20min" target="_blank" rel="noopener" style="color:#c6f432;text-decoration:underline;">pick a 20-minute Calendly slot</a>.`;
          window.location.href = `mailto:support@futuriloop.com?subject=${subject}&body=${body}`;
        }
      }
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  /* ---------- 11. 3D Warp-Depth Holographic Tunnel Canvas (#contact) */
  const globeCanvas = $("#globeCanvas");
  if (globeCanvas && globeCanvas.getContext) {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = globeCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cw = 1200;
    let ch = 1080;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let isVisible = true;
    let rafId = null;

    function resizeGlobe() {
      const rect = globeCanvas.getBoundingClientRect();
      cw = Math.max(320, rect.width || window.innerWidth);
      ch = Math.max(520, rect.height || 1080);
      globeCanvas.width = cw * dpr;
      globeCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const contactSec = $("#contact");
    if (contactSec) {
      contactSec.addEventListener("pointermove", (e) => {
        const rect = contactSec.getBoundingClientRect();
        pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      });
      contactSec.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
      });
    }

    // 3D Tunnel Rings (hexagonal + circular holographic frames)
    const RING_COUNT = 16;
    const MAX_Z = 1400;
    const tunnelRings = Array.from({ length: RING_COUNT }, (_, i) => ({
      z: (i / RING_COUNT) * MAX_Z + 40,
      lime: i % 2 === 0,
      sides: i % 3 === 0 ? 8 : 6
    }));

    // 3D Warp Star-Streaks flying outward from the tunnel core
    const STAR_COUNT = 88;
    const warpStars = Array.from({ length: STAR_COUNT }, (_, i) => {
      const ang = (i / STAR_COUNT) * Math.PI * 2 + (i % 5) * 0.19;
      const dist = 260 + ((i * 53) % 520);
      return {
        x: Math.cos(ang) * dist,
        y: Math.sin(ang) * dist * 0.78,
        z: ((i * 97) % MAX_Z) + 40,
        lime: i % 3 === 0
      };
    });

    let t = 0;
    function drawTunnel() {
      ctx.clearRect(0, 0, cw, ch);

      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      const fov = Math.min(cw * 0.72, 740);
      const vpX = cw * 0.5 + smoothX * 95;
      const vpY = ch * 0.46 + smoothY * 65;

      // Subtle deep vanishing-point lime glow
      const coreR = Math.min(cw * 0.34, 420);
      const coreGrad = ctx.createRadialGradient(vpX, vpY, 0, vpX, vpY, coreR);
      coreGrad.addColorStop(0, "rgba(198, 244, 50, 0.14)");
      coreGrad.addColorStop(0.45, "rgba(198, 244, 50, 0.04)");
      coreGrad.addColorStop(1, "rgba(11, 31, 51, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(vpX, vpY, coreR, 0, Math.PI * 2);
      ctx.fill();

      // 1. Perspective tunnel guide rails (6 glowing radial rails)
      const railBaseR = Math.min(cw * 0.52, 640);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + t * 0.16;
        const farScale = fov / (fov + MAX_Z);
        const nearScale = fov / (fov + 40);
        const x1 = vpX + Math.cos(a) * railBaseR * farScale;
        const y1 = vpY + Math.sin(a) * railBaseR * 0.72 * farScale;
        const x2 = vpX + Math.cos(a) * railBaseR * nearScale * 1.4;
        const y2 = vpY + Math.sin(a) * railBaseR * 0.72 * nearScale * 1.4;
        const lg = ctx.createLinearGradient(x1, y1, x2, y2);
        lg.addColorStop(0, "rgba(198, 244, 50, 0)");
        lg.addColorStop(0.65, "rgba(198, 244, 50, 0.16)");
        lg.addColorStop(1, "rgba(198, 244, 50, 0.04)");
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // 2. Concentric 3D Holographic Rings rushing forward
      const ringRadius = Math.min(cw * 0.56, 680);
      // Sort farthest-to-nearest for clean depth layering
      tunnelRings.sort((a, b) => b.z - a.z);

      for (let i = 0; i < tunnelRings.length; i++) {
        const rg = tunnelRings[i];
        if (!prefersReduced) {
          rg.z -= 4.2;
          if (rg.z <= 25) rg.z += MAX_Z;
        }
        const scale = fov / (fov + rg.z);
        const depthRatio = 1 - rg.z / MAX_Z;
        const alpha = Math.sin(depthRatio * Math.PI) * (rg.lime ? 0.48 : 0.24);
        if (alpha <= 0.01) continue;

        const rx = ringRadius * scale;
        const ry = ringRadius * 0.74 * scale;
        const cx = cw * 0.5 + (vpX - cw * 0.5) * (1 - depthRatio * 0.75);
        const cy = ch * 0.46 + (vpY - ch * 0.46) * (1 - depthRatio * 0.75);
        const rot = t * (rg.lime ? 0.22 : -0.15) + rg.z * 0.0009;

        ctx.beginPath();
        for (let s = 0; s <= rg.sides; s++) {
          const a = (s / rg.sides) * Math.PI * 2 + rot;
          const px = cx + Math.cos(a) * rx;
          const py = cy + Math.sin(a) * ry;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = rg.lime
          ? `rgba(198, 244, 50, ${alpha.toFixed(3)})`
          : `rgba(232, 238, 244, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, 2.2 * scale);
        ctx.stroke();

        // Glowing corner nodes on lime rings
        if (rg.lime && depthRatio > 0.25) {
          ctx.fillStyle = `rgba(198, 244, 50, ${(alpha * 1.4).toFixed(3)})`;
          for (let s = 0; s < rg.sides; s++) {
            const a = (s / rg.sides) * Math.PI * 2 + rot;
            const px = cx + Math.cos(a) * rx;
            const py = cy + Math.sin(a) * ry;
            ctx.beginPath();
            ctx.arc(px, py, Math.max(1.5, 3.2 * scale), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 3. 3D Warp Star-Streaks
      for (let i = 0; i < warpStars.length; i++) {
        const st = warpStars[i];
        const prevZ = st.z;
        if (!prefersReduced) {
          st.z -= 7.5;
          if (st.z <= 25) st.z += MAX_Z;
        }
        const s1 = fov / (fov + st.z);
        const s0 = fov / (fov + Math.min(MAX_Z, prevZ + 38));
        const x1 = vpX + st.x * s1;
        const y1 = vpY + st.y * s1;
        const x0 = vpX + st.x * s0;
        const y0 = vpY + st.y * s0;
        const alpha = Math.max(0.06, Math.min(0.85, (1 - st.z / MAX_Z) * 0.9));

        ctx.strokeStyle = st.lime
          ? `rgba(198, 244, 50, ${alpha.toFixed(2)})`
          : `rgba(232, 238, 244, ${(alpha * 0.7).toFixed(2)})`;
        ctx.lineWidth = Math.max(1, 2.2 * s1);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      if (!prefersReduced && isVisible) {
        t += 0.014;
        rafId = requestAnimationFrame(drawTunnel);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (!rafId && isVisible) drawTunnel();
    }

    resizeGlobe();
    window.addEventListener("resize", resizeGlobe);

    if ("IntersectionObserver" in window && contactSec) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) startLoop();
        },
        { threshold: 0.01 }
      );
      io.observe(contactSec);
    }

    startLoop();
  }

  /* ---------- 12. Scroll Progress Bar & Back-to-Top */
  const scrollProgress = $("#scrollProgress");
  const backToTop = $("#backToTop");
  if (scrollProgress || backToTop) {
    const updateScrollUI = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollProgress && docH > 0) {
        scrollProgress.style.width = `${Math.min(100, (scrollTop / docH) * 100).toFixed(2)}%`;
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollTop > 460);
      }
    };
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();
    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- 13. Hero 3D Mouse Parallax & Interactive Loop Phase Selector */
  const heroSection = $("#hero");
  const heroLoopCore = $("#heroLoopCore");
  if (heroSection && heroLoopCore && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroLoopCore.style.setProperty("--tilt-x", `${(nx * 14).toFixed(2)}deg`);
      heroLoopCore.style.setProperty("--tilt-y", `${(-ny * 10).toFixed(2)}deg`);
    });
    heroSection.addEventListener("mouseleave", () => {
      heroLoopCore.style.setProperty("--tilt-x", "0deg");
      heroLoopCore.style.setProperty("--tilt-y", "0deg");
    });
  }

  const loopChips = $$("[data-loop-phase]");
  const phaseBadge = $("#heroPhaseBadge");
  const phaseText = $("#heroPhaseText");
  const journeyPills = $$("#heroJourneyPills [data-journey]");

  if (loopChips.length) {
    let phaseTimer = null;
    let currentIdx = Math.max(0, loopChips.findIndex((c) => c.classList.contains("is-active")));

    function activatePhase(chip) {
      loopChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      const badge = chip.getAttribute("data-phase-badge");
      const text = chip.getAttribute("data-phase-text");
      const phase = chip.getAttribute("data-loop-phase");
      if (phaseBadge && badge) phaseBadge.textContent = badge;
      if (phaseText && text) phaseText.textContent = text;
      const stage = $("#heroStage");
      if (stage && phase) stage.setAttribute("data-active-orbit", phase);

      journeyPills.forEach((pill) => {
        const key = pill.getAttribute("data-journey");
        const matched = key === phase || (phase === "design" && key === "idea");
        pill.style.background = matched ? "#0B1F33" : "#E8EEF4";
        pill.style.color = matched ? "#C6F432" : "#0B1F33";
      });
    }

    loopChips.forEach((chip, idx) => {
      chip.addEventListener("click", () => {
        if (phaseTimer) { clearInterval(phaseTimer); phaseTimer = null; }
        currentIdx = idx;
        activatePhase(chip);
      });
      chip.addEventListener("mouseenter", () => {
        if (phaseTimer) { clearInterval(phaseTimer); phaseTimer = null; }
        currentIdx = idx;
        activatePhase(chip);
      });
    });

    phaseTimer = setInterval(() => {
      currentIdx = (currentIdx + 1) % loopChips.length;
      activatePhase(loopChips[currentIdx]);
    }, 4500);
  }

  /* ---------- 14. Interactive Expanding Service Panels (Horizontal Desktop + Vertical Tablet/Mobile) */
  const accPanels = $$("#svcAccStage .svc-acc-panel");
  if (accPanels.length) {
    const activatePanel = (panel, shouldScroll) => {
      accPanels.forEach((p) => p.classList.toggle("is-active", p === panel));
      if (shouldScroll && window.innerWidth <= 1024) {
        setTimeout(() => {
          panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 280);
      }
    };

    accPanels.forEach((panel) => {
      // Hover expands immediately on desktop pointer devices
      panel.addEventListener("mouseenter", () => {
        if (window.innerWidth > 1024) activatePanel(panel, false);
      });

      const link = panel.querySelector("a");
      if (link) {
        // Keyboard-only focus expands (avoid pointer focus firing before click on mobile)
        link.addEventListener("focus", () => {
          if (link.matches && link.matches(":focus-visible")) {
            activatePanel(panel, false);
          }
        });
        // Clicking/tapping a collapsed panel smoothly expands it first; tapping the expanded panel navigates to the service page
        link.addEventListener("click", (e) => {
          if (!panel.classList.contains("is-active")) {
            e.preventDefault();
            activatePanel(panel, true);
          }
        });
      }
    });
  }

  $$(".service-card, .bento-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    });
  });

  /* ---------- 15. Interactive Process Steps & Live Studio Window */
  const processCards = $$("#processGrid .fl-step-card");
  const processPanes = $$("#processGrid .fl-studio-pane");
  const studioTabs = $$("#processGrid .fl-studio-tab");
  const studioStepLabel = $("#studioStepLabel");
  if (processCards.length) {
    const activateStep = (stepNum) => {
      processCards.forEach((c) => c.classList.toggle("fl-step-card--active", c.getAttribute("data-step") === stepNum));
      processPanes.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-mockup") === stepNum));
      studioTabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-mockup-tab") === stepNum));
      if (studioStepLabel) studioStepLabel.textContent = `Futuriloop Live Studio · Step 0${stepNum} / 04`;
    };
    processCards.forEach((card) => {
      const stepNum = card.getAttribute("data-step") || "1";
      card.addEventListener("click", () => activateStep(stepNum));
      card.addEventListener("mouseenter", () => activateStep(stepNum));
      card.addEventListener("focus", () => activateStep(stepNum));
    });
    studioTabs.forEach((tab) => {
      const stepNum = tab.getAttribute("data-mockup-tab") || "1";
      tab.addEventListener("click", () => activateStep(stepNum));
    });
  }

  /* ---------- 16. Case Studies Category Filter */
  const csFilterBtns = $$("[data-cs-filter]");
  const csCards = $$("#csPortfolioGrid .cs-card");
  if (csFilterBtns.length && csCards.length) {
    csFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-cs-filter") || "all";
        csFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        csCards.forEach((card) => {
          const cats = (card.getAttribute("data-cs-cat") || "").split(" ");
          card.hidden = cat !== "all" && !cats.includes(cat);
        });
      });
    });
  }

  /* ---------- 17. Hoop-Parity Case Studies Grid & Dynamic Detail Hydration */
  const hoopGrid = $("#hoopCaseGrid");
  const allCases = window.FUTURILOOP_CASES || [];
  if (hoopGrid && allCases.length) {
    hoopGrid.innerHTML = allCases
      .map(
        (c) => `
      <a class="hoop-cs-white-card" href="${c.detailUrl ? c.detailUrl : `case-study.html?id=${encodeURIComponent(c.id)}`}" data-hoop-cats="${c.cats.join(",")}">
        <div class="hoop-cs-white-card__media">
          <img src="${c.cover}" alt="${c.title.replace(/"/g, "&quot;")}" loading="lazy">
        </div>
        <div class="hoop-cs-white-card__foot">
          <div style="flex:1;min-width:0;">
            <span class="hoop-cs-white-card__cats">${c.catText}</span>
            <h3 class="hoop-cs-white-card__title">${c.title}</h3>
          </div>
          <span class="hoop-cs-arrow-btn" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          </span>
        </div>
      </a>`
      )
      .join("");

    const filterPills = $$("[data-hoop-filter]");
    const renderedCards = $$("#hoopCaseGrid .hoop-cs-white-card");
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const f = pill.getAttribute("data-hoop-filter") || "all";
        filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
        renderedCards.forEach((card) => {
          const cats = (card.getAttribute("data-hoop-cats") || "").split(",");
          card.hidden = f !== "all" && !cats.includes(f);
        });
      });
    });
  }

  const csdTitle = $("#csdTitle");
  if (csdTitle && allCases.length) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || allCases[0].id;
    const item = allCases.find((c) => c.id === id) || allCases[0];

    document.title = `${item.title} | Futuriloop Case Study`;
    const crumb = $("#csdCrumb");
    const eyebrow = $("#csdEyebrow");
    const lead = $("#csdLead");
    const meta = $("#csdMeta");
    const cover = $("#csdCover");
    const kpis = $("#csdKpis");
    const split = $("#csdSplit");
    const flow = $("#csdFlow");
    const deliv = $("#csdDeliverables");

    if (crumb) crumb.textContent = item.client;
    if (eyebrow) eyebrow.textContent = `${item.industry} · ${item.catText}`;
    csdTitle.textContent = item.title;
    if (lead) lead.textContent = item.lead;
    if (cover) { cover.src = item.cover; cover.alt = item.title; }

    const tagsEl = $("#csdTags");
    if (tagsEl && Array.isArray(item.tags) && item.tags.length) {
      tagsEl.hidden = false;
      tagsEl.innerHTML = item.tags.map((t) => `<span class="csd-tag-pill">${t}</span>`).join("");
    }

    const inShortEl = $("#csdInShort");
    if (inShortEl && Array.isArray(item.inShort) && item.inShort.length) {
      inShortEl.hidden = false;
      inShortEl.innerHTML = `<span class="csd-inshort__head">In Short · Key Engineering &amp; Growth Highlights</span><ul>${item.inShort.map((b) => `<li>${b}</li>`).join("")}</ul>`;
    }
    if (meta) {
      meta.innerHTML = `
        <div><dt>Client</dt><dd>${item.client}</dd></div>
        <div><dt>Industry</dt><dd>${item.industry}</dd></div>
        <div><dt>Scope</dt><dd>${item.timeline}</dd></div>
        <div><dt>Outcome</dt><dd>${item.outcome}</dd></div>`;
    }
    if (kpis && item.kpis) {
      kpis.innerHTML = item.kpis
        .map((k) => `<article class="csd-kpi-card"><strong>${k[0]}</strong><span>${k[1]}</span><p>${k[2]}</p></article>`)
        .join("");
    }
    const bTitle = item.beforeTitle || "Before: Disconnected Tools & Manual Friction";
    const bItems = item.beforeItems || [
      "Fragmented workflows slowed team delivery and buyer response speed.",
      "Lack of unified analytics made attribution and scaling difficult."
    ];
    const aTitle = item.afterTitle || "After: Unified Futuriloop Architecture";
    const aItems = item.afterItems || [
      "One connected platform engineered for speed, reliability, and scale.",
      "Real-time telemetry, clean UX, and measurable conversion growth."
    ];
    if (split) {
      split.innerHTML = `
        <div class="csd-box"><span class="csd-box__tag">Before Futuriloop</span><h3 class="text-title">${bTitle}</h3><ul>${bItems.map((i) => `<li>${i}</li>`).join("")}</ul></div>
        <div class="csd-box csd-box--after"><span class="csd-box__tag">With Futuriloop</span><h3 class="text-title" style="color:#fff;">${aTitle}</h3><ul>${aItems.map((i) => `<li>${i}</li>`).join("")}</ul></div>`;
    }
    const flowSteps = item.flow || [
      ["01", "Discovery & Spec", "Mapped user journeys, technical constraints, and KPIs."],
      ["02", "UX & Architecture", "Designed high-converting interfaces and clean data models."],
      ["03", "Agile Engineering", "Shipped production code with automated testing & CI/CD."],
      ["04", "Integration & QA", "Connected APIs, payments, CRM, and analytics telemetry."],
      ["05", "Launch & Growth", "Deployed on client-owned infrastructure with ongoing scale."]
    ];
    if (flow) {
      flow.innerHTML = flowSteps
        .map((s) => `<article class="csd-flow-step"><span>${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></article>`)
        .join("");
    }
    const delItems = item.deliverables || [
      ["01 · Custom Engineering", `Full-stack ${item.catText} delivery tailored to ${item.client}.`],
      ["02 · UI/UX Design", "Responsive desktop & mobile interfaces built for conversion."],
      ["03 · Full Ownership", "100% client-owned codebase, domain, and cloud infrastructure."]
    ];
    if (deliv) {
      deliv.innerHTML = delItems
        .map((d) => `<div class="csd-del-item"><strong>${d[0]}</strong>${d[1]}</div>`)
        .join("");
    }

    const approachEl = $("#csdApproachCard");
    if (approachEl && item.approachImg) {
      approachEl.hidden = false;
      approachEl.innerHTML = `
        <span class="csd-approach-card__label">${item.approachLabel || "System Architecture & Solution"}</span>
        <img src="${item.approachImg}" alt="${(item.approachCaption || item.title).replace(/"/g, "&quot;")}" loading="lazy">
        ${item.approachCaption ? `<p class="text-small text-muted-light" style="margin:12px 0 0;">${item.approachCaption}</p>` : ""}`;
    }

    const showcaseSec = $("#csdShowcaseSection");
    const showcaseMount = $("#csdShowcaseMount");
    if (showcaseSec && showcaseMount && Array.isArray(item.showcase) && item.showcase.length) {
      showcaseSec.hidden = false;
      const tabsHtml = item.showcase
        .map((s, idx) => `<button class="csd-tab-btn${idx === 0 ? " is-active" : ""}" type="button" data-csd-tab="sc-${idx}">${s.tab}</button>`)
        .join("");
      const panesHtml = item.showcase
        .map(
          (s, idx) => `
          <div class="csd-tab-pane${idx === 0 ? " is-active" : ""}" data-csd-pane="sc-${idx}">
            <figure class="csd-shot" style="margin:0;">
              <img src="${s.img}" alt="${s.title.replace(/"/g, "&quot;")}" loading="lazy">
            </figure>
            <div class="csd-tab-copy">
              <span class="csd-box__tag">${s.tag || s.tab}</span>
              <h3 class="text-title" style="color:#fff;margin-top:8px;">${s.title}</h3>
              <p class="text-body text-muted-dark" style="margin-top:10px;">${s.desc}</p>
              ${s.points ? `<ul class="csd-tab-points">${s.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>` : ""}
            </div>
          </div>`
        )
        .join("");
      showcaseMount.innerHTML = `<div data-csd-tab-group><div class="csd-tabs-bar">${tabsHtml}</div><div class="csd-tab-stage">${panesHtml}</div></div>`;
    }

    const galSec = $("#csdGallerySection");
    const galMount = $("#csdGalleryMount");
    if (galSec && galMount && Array.isArray(item.gallery) && item.gallery.length) {
      galSec.hidden = false;
      galMount.innerHTML = item.gallery
        .map(
          (g) => `
          <figure class="csd-screen-card">
            <div class="csd-screen-card__img"><img src="${g.img}" alt="${g.title.replace(/"/g, "&quot;")}" loading="lazy"></div>
            <figcaption><strong>${g.title}</strong><span>${g.desc}</span></figcaption>
          </figure>`
        )
        .join("");
    }

    const svcEl = $("#csdServicesUsed");
    if (svcEl && Array.isArray(item.servicesUsed) && item.servicesUsed.length) {
      svcEl.hidden = false;
      svcEl.innerHTML = `<span class="csd-services-strip__label">Services Behind This Project:</span>` +
        item.servicesUsed.map((s) => `<a class="csd-service-pill" href="${s[1] || "services.html"}">${s[0]} &rarr;</a>`).join("");
    }

    const faqList = $("#csdFaqList");
    if (faqList && Array.isArray(item.faqs) && item.faqs.length) {
      faqList.innerHTML = item.faqs
        .map(
          (f, idx) => `
          <div class="csd-faq-item">
            <button class="faq-q" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span>${f[0]}</span>
              <span class="csd-faq-plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>
            </button>
            <div class="faq-a"${idx === 0 ? "" : " hidden"}><p>${f[1]}</p></div>
          </div>`
        )
        .join("");
      $$(".faq-q", faqList).forEach((btn) => {
        btn.addEventListener("click", () => {
          const exp = btn.getAttribute("aria-expanded") === "true";
          const panel = btn.nextElementSibling;
          btn.setAttribute("aria-expanded", String(!exp));
          if (panel) panel.hidden = exp;
        });
      });
    }

    const moreWrap = $("#csdMoreWrap");
    const moreGrid = $("#csdMoreGrid");
    if (moreWrap && moreGrid && allCases.length > 2) {
      const curIdx = allCases.findIndex((c) => c.id === item.id);
      const next1 = allCases[(curIdx + 1) % allCases.length];
      const next2 = allCases[(curIdx + 2) % allCases.length];
      moreWrap.hidden = false;
      moreGrid.innerHTML = [next1, next2]
        .map(
          (c) => `
          <a class="hoop-cs-white-card" href="${c.detailUrl ? c.detailUrl : `case-study.html?id=${encodeURIComponent(c.id)}`}">
            <div class="hoop-cs-white-card__media"><img src="${c.cover}" alt="${c.title.replace(/"/g, "&quot;")}" loading="lazy"></div>
            <div class="hoop-cs-white-card__foot">
              <div style="flex:1;min-width:0;">
                <span class="hoop-cs-white-card__cats">${c.catText}</span>
                <h3 class="hoop-cs-white-card__title">${c.title}</h3>
              </div>
              <span class="hoop-cs-arrow-btn" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg></span>
            </div>
          </a>`
        )
        .join("");
    }
  }

  /* ---------- 18. Case Study Interactive Showcase Tabs */
  $$("[data-csd-tab-group]").forEach((group) => {
    const btns = $$("[data-csd-tab]", group);
    const panes = $$("[data-csd-pane]", group);
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-csd-tab");
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        panes.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-csd-pane") === key));
      });
    });
  });
})();

/* ---------- 19. Service card thumbnails: pointer parallax + floating chips */
(function () {
  const cards = document.querySelectorAll(".services-grid-6 .service-card");
  if (!cards.length) return;
  const chips = ["Scales with you", "Runs on autopilot", "Ranked #1", "Built to convert", "Alert in 15s", "Instantly on-brand"];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  cards.forEach((card, i) => {
    const media = card.querySelector(".service-card__media");
    if (!media) return;
    const chip = document.createElement("span");
    chip.className = "service-card__chip";
    chip.textContent = chips[i] || "";
    media.appendChild(chip);
    if (reduce) return;
    media.addEventListener("pointermove", (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      media.style.setProperty("--px", (x * 14).toFixed(1) + "px");
      media.style.setProperty("--py", (y * 10).toFixed(1) + "px");
      media.style.setProperty("--cx", (x * -22).toFixed(1) + "px");
      media.style.setProperty("--cy", (y * -16).toFixed(1) + "px");
    });
    media.addEventListener("pointerleave", () => {
      ["--px", "--py", "--cx", "--cy"].forEach((p) => media.style.setProperty(p, "0px"));
    });
  });
})();

/* ---------- 20. 3D Pointer Tilt for White Services Cards */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".service-card--3d").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
      card.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
})();

/* ---------- 21. About Page Interactive Widgets (Clarity Loop, Founder Tabs, Growth Telemetry) */
(function () {
  // 1. Hero 4-Phase Clarity Loop Switcher
  const phaseData = {
    discover: {
      title: "01 · Discover — Audit leaks & revenue bottlenecks first",
      desc: "We inspect your live funnel, tech stack, search visibility, and response speed before writing a single line of spec."
    },
    define: {
      title: "02 · Define — One fixed-milestone roadmap, zero handoffs",
      desc: "Architecture, UX flows, CRM/API integrations, and growth targets scoped in plain English with clear delivery dates."
    },
    design: {
      title: "03 · Design — Interfaces engineered for trust & conversion",
      desc: "Clickable prototypes and design systems tailored so buyers find answers fast and take action on any device."
    },
    deliver: {
      title: "04 · Deliver — Staging-first ship, then compound pipeline",
      desc: "Production code you own 100%, paired with SEO, paid attribution, and instant lead routing under one roof."
    }
  };
  const phaseBtns = document.querySelectorAll("[data-abt-phase]");
  const phaseTitle = document.getElementById("abtPhaseTitle");
  const phaseDesc = document.getElementById("abtPhaseDesc");
  if (phaseBtns.length && phaseTitle && phaseDesc) {
    phaseBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-abt-phase");
        const d = phaseData[k];
        if (!d) return;
        phaseBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        phaseTitle.textContent = d.title;
        phaseDesc.textContent = d.desc;
      });
    });
  }

  // 2. Futuriloop Story Interactive Tabs
  const fTabs = document.querySelectorAll("[data-founder-tab]");
  const fPanes = document.querySelectorAll("[data-founder-pane]");
  if (fTabs.length && fPanes.length) {
    fTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-founder-tab");
        fTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        fPanes.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-founder-pane") === key));
      });
    });
  }

  // 3. One-Roof Growth Telemetry Horizon Switcher
  const horizons = {
    "30d": { rev: "$84,600", revD: "↑ 18.2% MoM", usr: "19.4K", usrD: "+11.4% organic", cvr: "3.48%", cvrD: "+0.9% lift", spd: "<15s", spdD: "100% SMS routed" },
    "90d": { rev: "$278,420", revD: "↑ 42.6% QoQ", usr: "47.8K", usrD: "3.2× search clicks", cvr: "4.12%", cvrD: "+1.5% lift", spd: "<12s", spdD: "Zero missed leads" },
    "12m": { rev: "$1.14M", revD: "↑ +567% peak", usr: "214.5K", usrD: "394 Page-1 terms", cvr: "4.85%", cvrD: "2.4× baseline", spd: "99.9%", spdD: "Production uptime" }
  };
  const hBtns = document.querySelectorAll("[data-abt-horizon]");
  if (hBtns.length) {
    hBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = horizons[btn.getAttribute("data-abt-horizon")];
        if (!d) return;
        hBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        const map = [
          ["abtValRev", d.rev], ["abtDelRev", d.revD],
          ["abtValUsr", d.usr], ["abtDelUsr", d.usrD],
          ["abtValCvr", d.cvr], ["abtDelCvr", d.cvrD],
          ["abtValSpd", d.spd], ["abtDelSpd", d.spdD]
        ];
        map.forEach(([id, val]) => {
          const el = document.getElementById(id);
          if (el) el.textContent = val;
        });
      });
    });
  }

  // 4. Global Interactive WhatsApp Floating Connect Widget (+92 313 4633066)
  if (!document.getElementById("flWaWidget")) {
    const WA_PHONE = "923134633066";
    const WA_DISPLAY = "+92 313 4633066";
    const CALENDLY_URL = "https://calendly.com/faizanbinnaeem/20min";

    const waOpenUrl = (msg) =>
      `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg || "Hi Futuriloop! I'd like to talk about a project.")}`;

    const widget = document.createElement("div");
    widget.id = "flWaWidget";
    widget.className = "fl-wa-widget";
    widget.innerHTML = `
      <div class="fl-wa-card" id="flWaCard" role="dialog" aria-label="Chat with Futuriloop on WhatsApp" aria-hidden="true">
        <div class="fl-wa-card__head">
          <div class="fl-wa-card__who">
            <img src="assets/logo/futuriloop-symbol-lime.svg?v=walogo1" alt="Futuriloop" width="40" height="40">
            <div>
              <strong>Talk to Futuriloop</strong>
              <span class="fl-wa-card__status"><i></i>Online on WhatsApp &middot; Fast reply</span>
            </div>
          </div>
          <button class="fl-wa-card__close" id="flWaClose" type="button" aria-label="Close WhatsApp chat">&times;</button>
        </div>
        <div class="fl-wa-card__body">
          <div class="fl-wa-bubble">
            Hey! Need a <strong>tech partner</strong> for software, AI, or growth? Send us a quick message &mdash; no commitment, no sales pitch.
          </div>
          <div class="fl-wa-chips" aria-label="Quick message options">
            <button class="fl-wa-chip" type="button" data-wa-msg="Hi Futuriloop! I'd like to discuss custom software or an AI solution.">Software &amp; AI</button>
            <button class="fl-wa-chip" type="button" data-wa-msg="Hi Futuriloop! Can I get a free 3-minute website audit?">Free Site Audit</button>
            <button class="fl-wa-chip" type="button" data-wa-msg="Hi Futuriloop! I'd love to book a quick chat about my business.">Quick Intro</button>
          </div>
          <form class="fl-wa-form" id="flWaForm">
            <input class="fl-wa-input" id="flWaInput" type="text" placeholder="Type your message…" aria-label="Message to send on WhatsApp">
            <button class="fl-wa-send" type="submit">Send &rarr;</button>
          </form>
          <div class="fl-wa-card__foot">
            <span class="fl-wa-phone">${WA_DISPLAY}</span>
            <a href="${CALENDLY_URL}" target="_blank" rel="noopener">Book Calendly &rarr;</a>
          </div>
        </div>
      </div>
      <div class="fl-wa-fab-wrap">
        <span class="fl-wa-label" id="flWaLabel">Got a project? <strong>Let&rsquo;s Chat!</strong></span>
        <button class="fl-wa-fab" id="flWaFab" type="button" aria-label="Let's Chat on WhatsApp (${WA_DISPLAY})" aria-expanded="false" aria-controls="flWaCard">
          <span class="fl-wa-online-dot" aria-hidden="true"></span>
          <svg class="fl-wa-ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id="flWaRingPath" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
            </defs>
            <text>
              <textPath href="#flWaRingPath" startOffset="0%">LET'S CHAT &bull; LET'S CHAT &bull; </textPath>
            </text>
          </svg>
          <span class="fl-wa-core" aria-hidden="true">
            <svg class="fl-wa-ico-wa" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.42-.13-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.29.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.2.73-.85.93-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.71-.17 1.39Z"/>
            </svg>
            <svg class="fl-wa-ico-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </span>
        </button>
      </div>
    `;
    document.body.appendChild(widget);

    const fab = document.getElementById("flWaFab");
    const closeBtn = document.getElementById("flWaClose");
    const card = document.getElementById("flWaCard");
    const label = document.getElementById("flWaLabel");
    const form = document.getElementById("flWaForm");
    const input = document.getElementById("flWaInput");

    const setOpen = (open) => {
      widget.classList.toggle("is-open", open);
      fab.setAttribute("aria-expanded", String(open));
      card.setAttribute("aria-hidden", String(!open));
      if (open && input) setTimeout(() => input.focus(), 80);
    };

    fab.addEventListener("click", () => setOpen(!widget.classList.contains("is-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    if (label) label.addEventListener("click", () => setOpen(true));

    widget.querySelectorAll("[data-wa-msg]").forEach((chip) => {
      chip.addEventListener("click", () => {
        window.open(waOpenUrl(chip.getAttribute("data-wa-msg")), "_blank", "noopener");
      });
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = (input && input.value.trim()) || "Hi Futuriloop! I'd like to talk about a project.";
        window.open(waOpenUrl(msg), "_blank", "noopener");
        if (input) input.value = "";
      });
    }

    document.addEventListener("click", (e) => {
      if (widget.classList.contains("is-open") && !widget.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && widget.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ---------- Interactive Products Showcase Switcher */
  const prodCards = Array.from(document.querySelectorAll(".fl-prod-card"));
  const prodDesktopImg = document.getElementById("flProdDesktopImg");
  const prodPhone = document.getElementById("flProdPhone");
  const prodUrl = document.getElementById("flProdUrl");
  const prodBadgeText = document.getElementById("flProdBadgeText");
  const miniAppScreens = Array.from(document.querySelectorAll(".fl-mini-app[data-app-screen]"));

  if (prodCards.length && prodDesktopImg) {
    const selectProduct = (card) => {
      prodCards.forEach((c) => c.classList.toggle("is-active", c === card));
      const dSrc = card.getAttribute("data-prod-desktop");
      const appKey = card.getAttribute("data-prod-key") || "envision";
      const urlText = card.getAttribute("data-prod-url");
      const badgeText = card.getAttribute("data-prod-badge");

      prodDesktopImg.classList.add("is-swapping");
      if (prodPhone) prodPhone.setAttribute("data-active-app", appKey);
      miniAppScreens.forEach((scr) => {
        scr.classList.toggle("is-active", scr.getAttribute("data-app-screen") === appKey);
      });

      setTimeout(() => {
        if (dSrc) prodDesktopImg.src = dSrc;
        if (prodUrl && urlText) prodUrl.textContent = urlText;
        if (prodBadgeText && badgeText) prodBadgeText.textContent = badgeText;
        prodDesktopImg.classList.remove("is-swapping");
      }, 150);
    };

    prodCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        selectProduct(card);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a")) return;
          e.preventDefault();
          selectProduct(card);
        }
      });
    });
  }

  // Real-app screen rotator inside the products phone (BeesApp / Apaale)
  const shotApps = Array.from(document.querySelectorAll(".fl-mini-app--shots"));
  if (shotApps.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      shotApps.forEach((app) => {
        if (!app.classList.contains("is-active")) return;
        const shots = Array.from(app.querySelectorAll(".fl-shot"));
        const dots = Array.from(app.querySelectorAll(".fl-shot-dots i"));
        if (shots.length < 2) return;
        const cur = shots.findIndex((s) => s.classList.contains("is-on"));
        const next = (cur + 1) % shots.length;
        shots.forEach((s, i) => s.classList.toggle("is-on", i === next));
        dots.forEach((d, i) => d.classList.toggle("is-on", i === next));
      });
    }, 3200);
  }
  // Interactive Envision Art AI mini phone controls
  const envCanvas = document.getElementById("flEnvCanvas");
  const envToast = document.getElementById("flEnvToast");
  const envGenBtn = document.getElementById("flEnvGenBtn");
  const envChips = Array.from(document.querySelectorAll(".fl-mapp-chip[data-env-style]"));
  if (envCanvas && envChips.length) {
    const triggerEnvScan = (label) => {
      envCanvas.classList.remove("is-generating");
      void envCanvas.offsetWidth;
      envCanvas.classList.add("is-generating");
      if (envToast && label) envToast.textContent = label;
    };

    envChips.forEach((chip) => {
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        envChips.forEach((c) => c.classList.toggle("is-on", c === chip));
        envCanvas.setAttribute("data-style", chip.getAttribute("data-env-style") || "cyber");
        triggerEnvScan(chip.getAttribute("data-env-label") || "Rendered · 0.8s");
      });
    });

    if (envGenBtn) {
      envGenBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const currIdx = envChips.findIndex((c) => c.classList.contains("is-on"));
        const nextChip = envChips[(currIdx + 1) % envChips.length];
        if (nextChip) nextChip.click();
      });
    }
  }

  // Interactive LegacyStream AI Voice-to-Book mini phone controls
  const legWave = document.getElementById("flLegWave");
  const legRec = document.getElementById("flLegRec");
  const legMicBtn = document.getElementById("flLegMicBtn");
  const legNextBtn = document.getElementById("flLegNextBtn");
  const legPrompt = document.getElementById("flLegPrompt");
  const legChap = document.getElementById("flLegChap");
  const legFill = document.getElementById("flLegFill");
  if (legWave && legMicBtn && legNextBtn) {
    const legacyPrompts = [
      { chap: "CH. 01", fill: "34%", text: "“What’s your favorite childhood memory?”" },
      { chap: "CH. 02", fill: "68%", text: "“Tell me about the moment your career took off.”" },
      { chap: "CH. 03", fill: "96%", text: "“What life lesson should your grandkids keep?”" }
    ];
    let legIdx = 0;

    legMicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const playing = legWave.classList.toggle("is-playing");
      if (legRec) {
        legRec.classList.toggle("is-paused", !playing);
        legRec.innerHTML = playing ? '<i aria-hidden="true"></i>LIVE' : '<i aria-hidden="true"></i>SAVED';
      }
      legMicBtn.textContent = playing ? "Pause Mic" : "Resume Mic";
    });

    legNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      legIdx = (legIdx + 1) % legacyPrompts.length;
      const item = legacyPrompts[legIdx];
      if (legChap) legChap.textContent = item.chap;
      if (legPrompt) legPrompt.textContent = item.text;
      if (legFill) legFill.style.width = item.fill;
    });
  }

  /* ---------- Interactive Sectors & Verticals Filter + Detail Modal (#industries) */
  const sectorPills = Array.from(document.querySelectorAll("[data-sector-filter]"));
  const sectorCards = Array.from(document.querySelectorAll("#flSectorGrid .fl-scard"));
  const sectorCount = document.getElementById("flSectorCount");

  const SECTOR_DETAILS = {
    truck: {
      kicker: "Commerce & Mobility",
      title: "Commercial Fleet & Dealers",
      img: "assets/img/hero-truck-lot.jpg",
      summary: "End-to-end commercial dealership systems designed for high-ticket Class 1–8 trucks, trailers, and upfit inventory—built directly on your own domain without vendor lock-in.",
      timeline: "7-Day Live Rescue",
      model: "Sprint / Monthly",
      link: "truck-lead-routing.html",
      linkText: "Explore Truck Solutions",
      points: [
        ["GVWR & Upfit Search", "Faceted search built around chassis, body type, wheelbases & upfit specs."],
        ["Live DMS Sync", "Automated CSV/XML/API feed sync pulling sold trucks off your site instantly."],
        ["<15s SMS Rep Routing", "Every after-hours quote texted to the on-duty rep with stock # attached."],
        ["Local & AI Search SEO", "Structured truck pages built to rank in Google & AI Overviews."]
      ]
    },
    "saas-ai": {
      kicker: "Featured · AI & SaaS",
      title: "SaaS, AI & Digital Products",
      img: "assets/img/products/loopai-studio-desktop.jpg",
      summary: "We architect, design, and ship multi-tenant SaaS platforms, realtime voice AI agents, and production LLM workflows—owned 100% by your business from day one.",
      timeline: "2–8 Weeks MVP",
      model: "Fixed Sprint / Retainer",
      link: "ai-solutions.html",
      linkText: "Explore AI Solutions",
      points: [
        ["Full-Stack SaaS", "Next.js, React, .NET/FastAPI backends, auth, billing & admin dashboards."],
        ["Voice & Chat AI Agents", "Realtime telephony, OpenAI/Anthropic pipelines & human-in-the-loop flows."],
        ["Multi-Tenant Cloud", "Secure PostgreSQL, Azure/AWS hosting, observability & CI/CD."],
        ["Growth-Ready Launch", "Built-in analytics, SEO architecture & conversion-tracked funnels."]
      ]
    },
    "ai-rescue": {
      kicker: "AI & SaaS",
      title: "AI Rescue & Recovery",
      img: "assets/img/cases/3cx-architecture-diagram.webp",
      summary: "Have a stalled AI build, unreliable agent, or messy codebase draining budget? Our rescue team steps in to audit, stabilize, and ship it cleanly to production.",
      timeline: "48h Audit · 1–3 Wk Fix",
      model: "Rescue Sprint",
      link: "services.html",
      linkText: "View All Services",
      points: [
        ["48-Hour Deep Audit", "Pinpoint hallucinations, prompt drift, latency spikes & fragile APIs."],
        ["Evaluation & Guardrails", "Deterministic checks, structured JSON outputs & automated fallback paths."],
        ["Codebase Stabilization", "Clean refactors, error monitoring, logging & cost optimization."],
        ["Production Rollout", "Zero-downtime deployment with clear runbooks for your internal team."]
      ]
    },
    augmentation: {
      kicker: "Engineering Teams",
      title: "Resource Augmentation",
      img: "assets/img/cases/legacystream-author-dashboard.webp",
      summary: "Plug vetted senior engineers straight into your existing Slack, Jira, and GitHub. Skip months of recruiting and scale engineering velocity on US business hours.",
      timeline: "Start in 5–7 Days",
      model: "Flexible Month-to-Month",
      link: "services.html",
      linkText: "See Team Models",
      points: [
        ["Full-Stack & Mobile", "React, Next.js, TypeScript, .NET Core, Python, FastAPI & Flutter."],
        ["AI / LLM Specialists", "RAG pipelines, agent orchestration, evals & voice telephony."],
        ["QA, Cloud & DevOps", "Automated testing, Azure/AWS infrastructure, Docker & Sentry."],
        ["Live US Desk Hours", "Direct standups, PR reviews & real-time Slack collaboration."]
      ]
    },
    "forward-deployed": {
      kicker: "Engineering Teams",
      title: "Forward-Deployed Engineering",
      img: "assets/img/sectors/logistics.jpg",
      summary: "When off-the-shelf software falls short, our forward-deployed engineers embed directly with your operations team to untangle legacy systems and ship custom solutions fast.",
      timeline: "Weekly Live Releases",
      model: "Embedded Squad",
      link: "dms-integrations.html",
      linkText: "Explore Integrations",
      points: [
        ["On-the-Ground Scoping", "Work directly with operators to map real workflows, not abstract specs."],
        ["Legacy & API Glue", "Bridge ERPs, CRMs, DMS feeds, spreadsheets & internal databases."],
        ["Custom Internal Tools", "Rapid admin panels, dispatch queues, approval flows & dashboards."],
        ["Zero Handoff Friction", "Same engineers who scope the workflow write, ship & support the code."]
      ]
    },
    shopify: {
      kicker: "Commerce & Mobility",
      title: "Shopify & Ecommerce",
      img: "assets/img/cases/mauve-01.webp",
      summary: "High-converting Shopify stores, custom apps, headless storefronts, and conversion-engineered growth funnels built to turn clicks into repeat customers.",
      timeline: "2–5 Weeks Launch",
      model: "Build + Growth Retainer",
      link: "web-ecommerce.html",
      linkText: "Explore Ecommerce",
      points: [
        ["Custom Shopify Builds", "Fast, mobile-first themes, metafields & custom Shopify Plus checkout flows."],
        ["Custom Apps & Sync", "Inventory sync, loyalty/rewards engines, ERP hooks & fulfillment APIs."],
        ["CRO & Speed Tuning", "Core Web Vitals optimization, A/B testing & frictionless checkout UX."],
        ["SEO & Paid Attribution", "Technical ecommerce SEO, Meta/Google Ads sync & retention loops."]
      ]
    },
    logistics: {
      kicker: "Commerce & Mobility",
      title: "Logistics & Operations",
      img: "assets/img/cases/beesapp-dashboard.webp",
      summary: "Operational visibility platforms built for dispatch teams, carriers, and multi-site operators—connecting live field updates directly to billing and customer alerts.",
      timeline: "3–6 Weeks",
      model: "Custom Sprint",
      link: "dms-integrations.html",
      linkText: "View Operations Builds",
      points: [
        ["Live Dispatch Consoles", "Assign jobs, track driver status & handle escalations in real time."],
        ["Partner & Client Portals", "Self-serve shipment status, quotes & proof-of-delivery downloads."],
        ["Automated Alerts", "SMS, email & webhook updates triggered at every status change."],
        ["Analytics & Reporting", "On-time KPIs, route bottlenecks & revenue-per-job visibility."]
      ]
    },
    "real-estate": {
      kicker: "Commerce & Mobility",
      title: "Real Estate & Property",
      img: "assets/img/sectors/real-estate.jpg",
      summary: "Modern property platforms, custom CRMs, disclosure automation, and geo-targeted local SEO systems that capture high-intent buyers and sellers automatically.",
      timeline: "2–6 Weeks",
      model: "Build / Growth Loop",
      link: "case-study-chiltern-crm-seo.html",
      linkText: "See Related Case Study",
      points: [
        ["Property & Listing Sites", "Fast map/filter search, lead capture forms & mobile-first listing pages."],
        ["CRM & Pipeline Tools", "Track enquiries from first click through visit, offer & closing."],
        ["Document Automation", "AI-assisted forms, disclosure workflows & e-signature routing."],
        ["Hyper-Local SEO", "Structured town/neighborhood pages built for Google & AI Overviews."]
      ]
    }
  };

  if (sectorPills.length && sectorCards.length) {
    sectorPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.getAttribute("data-sector-filter") || "all";
        sectorPills.forEach((p) => p.classList.toggle("is-active", p === pill));

        let visibleCount = 0;
        sectorCards.forEach((card) => {
          const cat = card.getAttribute("data-sector-cat") || "";
          const match = filter === "all" || cat === filter;
          card.classList.toggle("is-dimmed", !match);
          card.classList.toggle("is-highlighted", filter !== "all" && match);
          if (match) visibleCount += 1;
        });

        if (sectorCount) {
          sectorCount.textContent =
            filter === "all"
              ? `Showing ${sectorCards.length} core focus areas · Click any card to explore`
              : `${visibleCount} ${visibleCount === 1 ? "area" : "areas"} highlighted · Click to explore`;
        }
      });
    });
  }

  const smModal = document.getElementById("flSectorModal");
  const smImg = document.getElementById("flSmImg");
  const smKicker = document.getElementById("flSmKicker");
  const smTitle = document.getElementById("flSmTitle");
  const smSummary = document.getElementById("flSmSummary");
  const smPoints = document.getElementById("flSmPoints");
  const smTimeline = document.getElementById("flSmTimeline");
  const smModel = document.getElementById("flSmModel");
  const smLink = document.getElementById("flSmLink");

  const closeSectorModal = () => {
    if (!smModal) return;
    smModal.hidden = true;
    smModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (smModal && sectorCards.length) {
    sectorCards.forEach((card) => {
      card.addEventListener("click", () => {
        const key = card.getAttribute("data-sector-key");
        const data = key && SECTOR_DETAILS[key];
        if (!data) return;
        if (smImg) { smImg.src = data.img; smImg.alt = data.title; }
        if (smKicker) smKicker.textContent = data.kicker;
        if (smTitle) smTitle.textContent = data.title;
        if (smSummary) smSummary.textContent = data.summary;
        if (smTimeline) smTimeline.textContent = data.timeline;
        if (smModel) smModel.textContent = data.model;
        if (smLink) { smLink.href = data.link; smLink.textContent = data.linkText; }
        if (smPoints) {
          smPoints.innerHTML = data.points
            .map(([t, d]) => `<div class="fl-sm-item"><strong>${t}</strong><span>${d}</span></div>`)
            .join("");
        }
        smModal.hidden = false;
        smModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });

    smModal.querySelectorAll("[data-sm-close]").forEach((el) => {
      el.addEventListener("click", closeSectorModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !smModal.hidden) closeSectorModal();
    });
  }

  /* ---------- Interactive Field Notes Fan Deck (#blog) */
  const fanCards = Array.from(document.querySelectorAll("#flFanTrack .fl-fan-card"));
  const fanDots = Array.from(document.querySelectorAll("[data-fan-dot]"));
  const fanPrev = document.getElementById("flFanPrev");
  const fanNext = document.getElementById("flFanNext");
  const fanTrack = document.getElementById("flFanTrack");

  if (fanCards.length) {
    const totalFan = fanCards.length;
    let activeFan = 2;

    const renderFan = () => {
      fanCards.forEach((card, i) => {
        let slot = i - activeFan;
        if (slot > Math.floor(totalFan / 2)) slot -= totalFan;
        if (slot < -Math.floor(totalFan / 2)) slot += totalFan;
        card.setAttribute("data-fan-slot", String(slot));
        card.classList.toggle("is-center", slot === 0);
      });
      fanDots.forEach((dot, i) => {
        dot.setAttribute("aria-pressed", String(i === activeFan));
      });
    };

    const setFan = (nextIdx) => {
      activeFan = ((nextIdx % totalFan) + totalFan) % totalFan;
      renderFan();
    };

    renderFan();

    if (fanPrev) fanPrev.addEventListener("click", () => setFan(activeFan - 1));
    if (fanNext) fanNext.addEventListener("click", () => setFan(activeFan + 1));

    fanCards.forEach((card, i) => {
      card.addEventListener("click", (e) => {
        const readLink = e.target.closest("a.fl-fan-card__read");
        if (readLink) {
          e.stopPropagation();
          return;
        }
        if (i !== activeFan) {
          e.preventDefault();
          setFan(i);
          return;
        }
        const link = card.querySelector("a.fl-fan-card__read");
        if (link && link.href) {
          window.location.href = link.href;
        }
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a.fl-fan-card__read")) return;
          if (i !== activeFan) {
            e.preventDefault();
            setFan(i);
            return;
          }
          e.preventDefault();
          const link = card.querySelector("a.fl-fan-card__read");
          if (link && link.href) {
            window.location.href = link.href;
          }
        }
      });
    });

    fanDots.forEach((dot, i) => {
      dot.addEventListener("click", () => setFan(i));
    });

    if (fanTrack) {
      let fanStartX = null;
      fanTrack.addEventListener("pointerdown", (e) => {
        if (e.target.closest("a, button")) return;
        fanStartX = e.clientX;
      });
      fanTrack.addEventListener("pointerup", (e) => {
        if (fanStartX === null) return;
        const dx = e.clientX - fanStartX;
        fanStartX = null;
        if (Math.abs(dx) > 40) {
          setFan(dx < 0 ? activeFan + 1 : activeFan - 1);
        }
      });
      fanTrack.addEventListener("pointercancel", () => { fanStartX = null; });
    }
  }
})();
