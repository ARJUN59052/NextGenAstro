/* ==========================================================================
   Nextgen Astro Numero Visions — Unified Header & Footer Navigation
   ========================================================================== */

(function () {
  const DATA = window.ASTRO_DATA;
  if (!DATA) return;

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const serviceGroupsHtml = DATA.services
      .map(
        (svc) => `
        <div>
          <div class="dropdown-group-title">
            <i class="fa-solid ${svc.fallbackIcon || svc.icon}"></i>
            <span>${svc.title}</span>
          </div>
          <div class="dropdown-links">
            ${svc.subservices
              .map(
                (sub) =>
                  `<a href="#consultation" data-select-service="${svc.id}" data-select-subservice="${sub.id}">${sub.label} <i class="fa-solid fa-arrow-right fa-xs"></i></a>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");

    const mobileServicesHtml = DATA.services
      .map(
        (svc) => `
        <div style="margin-bottom:8px;">
          <div style="font-size:0.8rem;color:var(--accent);font-weight:700;padding:4px 12px;">${svc.title}</div>
          ${svc.subservices
            .map(
              (sub) =>
                `<a href="#consultation" class="mobile-jump" data-select-service="${svc.id}" data-select-subservice="${sub.id}">${sub.label}</a>`
            )
            .join("")}
        </div>`
      )
      .join("");

    mount.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="#home" class="brand-logo" aria-label="${DATA.brand.name} Home">
            <img src="assets/images/brand-logo.png" alt="${DATA.brand.name} Logo" width="46" height="46" fetchpriority="high" decoding="sync" />
            <div class="brand-text">
              <span class="brand-name">${DATA.brand.name}</span>
              <span class="brand-tag">Clients Across 18 Countries</span>
            </div>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="#home" class="nav-link active" data-spy="home">Home</a>
            </div>

            <div class="nav-item" data-dropdown="services">
              <a href="#services" class="nav-link" data-spy="services" data-toggle-section="services" aria-expanded="false">
                Astrology <i class="fa-solid fa-chevron-down fa-xs"></i>
              </a>
              <div class="nav-dropdown nav-dropdown-wide">
                ${serviceGroupsHtml}
              </div>
            </div>

            <div class="nav-item" data-dropdown="tools">
              <a href="#tools" class="nav-link" data-spy="tools" data-toggle-section="tools" aria-expanded="false">
                Numerology <i class="fa-solid fa-chevron-down fa-xs"></i>
              </a>
              <div class="nav-dropdown nav-dropdown-sm">
                <a href="#tools" data-tool-tab="numerology">
                  <span><i class="fa-solid fa-calculator" style="color:var(--accent);margin-right:8px;"></i>Life Path &amp; Pyramid</span>
                </a>
                <a href="#tools" data-tool-tab="marriage">
                  <span><i class="fa-solid fa-heart" style="color:var(--accent);margin-right:8px;"></i>Marriage Match</span>
                </a>
              </div>
            </div>

            <div class="nav-item">
              <a href="#horoscope" class="nav-link" data-spy="horoscope" data-toggle-section="horoscope" aria-expanded="false">Daily Forecasts</a>
            </div>

            <div class="nav-item">
              <a href="#gemstones" class="nav-link" data-spy="gemstones" data-toggle-section="gemstones" aria-expanded="false">Gemstones</a>
            </div>

            <div class="nav-item">
              <a href="#about" class="nav-link" data-spy="about" data-toggle-section="about" aria-expanded="false">About Us</a>
            </div>

            <div class="nav-item">
              <a href="#contact" class="nav-link" data-spy="contact">Contact</a>
            </div>
          </nav>

          <div class="header-cta">
            <a href="#consultation" class="btn btn-accent btn-sm header-consult-btn">
              Consult Astrologer
            </a>
            <button type="button" class="mobile-toggle" id="mobileMenuBtn" aria-label="Toggle Menu" aria-expanded="false">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
        <div class="scroll-progress-track" aria-hidden="true">
          <div class="scroll-progress-bar" id="scrollProgressBar"></div>
        </div>
      </header>
      <div class="page-transition-veil" id="pageTransitionVeil" aria-hidden="true"></div>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-nav-list">
          <a href="#home" class="mobile-nav-link mobile-jump">Home</a>
          <a href="#horoscope" class="mobile-nav-link mobile-jump" data-toggle-section="horoscope" aria-expanded="false">
            <span>Daily Forecasts</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <a href="#about" class="mobile-nav-link mobile-jump" data-toggle-section="about" aria-expanded="false">
            <span>About Us</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <button type="button" class="mobile-nav-link" id="mobileServicesToggle" style="width:100%;text-align:left;cursor:pointer;font-family:inherit;font-size:1rem;">
            <span>Astrology Services (10 Specialties)</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="mobile-sublist" id="mobileServicesList">
            <a href="#services" class="mobile-jump" data-toggle-section="services" aria-expanded="false" style="color:var(--accent);font-weight:600;justify-content:space-between;">
              <span>View All 10 Specialties</span>
              <span class="mobile-toggle-state">Open</span>
            </a>
            ${mobileServicesHtml}
          </div>
          <a href="#packages" class="mobile-nav-link mobile-jump" data-toggle-section="packages" aria-expanded="false">
            <span>Guidance Plans &amp; Pricing</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <a href="#gemstones" class="mobile-nav-link mobile-jump" data-toggle-section="gemstones" aria-expanded="false">
            <span>24 Astrological Gemstones</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <a href="#tools" class="mobile-nav-link mobile-jump" data-toggle-section="tools" data-tool-tab="numerology" aria-expanded="false">
            <span>Numerology &amp; Life Path</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <a href="#tools" class="mobile-nav-link mobile-jump" data-toggle-section="tools" data-tool-tab="marriage" aria-expanded="false">
            <span>Marriage Match Checker</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <a href="#testimonials" class="mobile-nav-link mobile-jump" data-toggle-section="testimonials" aria-expanded="false">
            <span>Client Testimonials</span>
            <span class="mobile-toggle-state">Open</span>
          </a>
          <a href="#contact" class="mobile-nav-link mobile-jump">Contact Us</a>
          <a href="#consultation" class="btn btn-accent mobile-jump" style="margin-top:14px;">
            <i class="fa-solid fa-calendar-check"></i> Consult Astrologer
          </a>
        </div>
      </div>
    `;

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const svcToggle = document.getElementById("mobileServicesToggle");
    const svcList = document.getElementById("mobileServicesList");
    const headerEl = mount.querySelector(".site-header");

    function syncHeaderHeight() {
      if (headerEl) {
        document.documentElement.style.setProperty("--header-h", `${headerEl.offsetHeight}px`);
      }
    }
    syncHeaderHeight();
    window.addEventListener("resize", syncHeaderHeight, { passive: true });

    function closeDrawer() {
      if (!drawer || !mobileBtn) return;
      drawer.classList.remove("open");
      document.body.classList.remove("drawer-open");
      mobileBtn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", () => {
        syncHeaderHeight();
        const isOpen = drawer.classList.toggle("open");
        document.body.classList.toggle("drawer-open", isOpen);
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
        mobileBtn.innerHTML = isOpen
          ? '<i class="fa-solid fa-xmark"></i>'
          : '<i class="fa-solid fa-bars"></i>';
      });
    }

    if (svcToggle && svcList) {
      svcToggle.addEventListener("click", () => {
        svcList.classList.toggle("open");
      });
    }

    document.querySelectorAll(".mobile-jump").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
                <img src="assets/images/brand-logo.png" alt="${DATA.brand.name} Logo" width="46" height="46" style="width:46px;height:46px;object-fit:contain;flex-shrink:0;" loading="lazy" decoding="async" />
                <h4 style="margin:0;">${DATA.brand.name}</h4>
              </div>
              <p style="margin-bottom:14px;">
                Nextgen Astro Numero Visions combines Vedic astrology and Nakshatra numerology to guide personal, family, and business decisions.
              </p>
              <a href="#home" style="color:var(--accent);font-weight:600;">${DATA.brand.domain}</a>
            </div>

            <div class="footer-col">
              <h4>Sections</h4>
              <ul>
                <li><a href="#about">About &amp; Philosophy</a></li>
                <li><a href="#services">Consultation Specialties</a></li>
                <li><a href="#packages">Guidance Plans</a></li>
                <li><a href="#gemstones">Astrological Gemstones</a></li>
                <li><a href="#tools" data-tool-tab="numerology">Numerology Calculator</a></li>
                <li><a href="#tools" data-tool-tab="marriage">Marriage Match</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Policies</h4>
              <ul>
                <li><a href="#testimonials">Client Testimonials</a></li>
                <li><a href="#policy-refunds" data-policy="refunds">Refunds &amp; Cancellation</a></li>
                <li><a href="#policy-privacy" data-policy="privacy">Privacy Policy</a></li>
                <li><a href="#policy-terms" data-policy="terms">Terms &amp; Conditions</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Direct Desk</h4>
              <ul>
                <li><i class="fa-solid fa-phone" style="color:var(--accent);margin-right:8px;"></i> <a href="tel:+917449077999">${DATA.brand.phoneDisplay}</a></li>
                <li><i class="fa-solid fa-envelope" style="color:var(--accent);margin-right:8px;"></i> <a href="mailto:${DATA.brand.email}">${DATA.brand.email}</a></li>
                <li><i class="fa-solid fa-clock" style="color:var(--accent);margin-right:8px;"></i> ${DATA.brand.timings}</li>
                <li><i class="fa-solid fa-calendar-days" style="color:var(--accent);margin-right:8px;"></i> ${DATA.brand.workingDays}</li>
              </ul>
              <a href="#consultation" class="btn btn-primary btn-sm" style="margin-top:16px;">Book Consultation</a>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${DATA.brand.name}. All Rights Reserved.</span>
            <span>Vedic Astrology &bull; Nakshatra Numerology &bull; Global Online Consultations</span>
          </div>
        </div>
      </footer>

      <a
        href="#consultation"
        class="whatsapp-float"
        aria-label="Consult Astrologer"
      >
        <span>Consult Astrologer</span>
      </a>
    `;
  }

  function initScrollSpy() {
    const sections = ["home", "horoscope", "about", "services", "packages", "gemstones", "tools", "testimonials", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const navLinks = document.querySelectorAll(".nav-link[data-spy]");
    const progressBar = document.getElementById("scrollProgressBar");
    const headerEl = document.querySelector(".site-header");
    let cachedOffsets = [];
    let cachedMaxScroll = 1;
    let ticking = false;
    let lastScrolled = null;
    let lastSpyId = null;
    let boundsRaf = null;

    function measureBounds() {
      cachedOffsets = sections
        .filter((sec) => !sec.classList.contains("section-collapsed"))
        .map((sec) => ({ id: sec.id, top: sec.offsetTop }));
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function scheduleMeasureBounds() {
      if (boundsRaf) return;
      boundsRaf = window.requestAnimationFrame(() => {
        boundsRaf = null;
        measureBounds();
      });
    }

    function updateActive() {
      ticking = false;
      const y = window.scrollY;
      const isScrolled = y > 24;
      if (headerEl && isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        headerEl.classList.toggle("scrolled", isScrolled);
      }
      const spyY = y + 150;
      let currentId = cachedOffsets[0] ? cachedOffsets[0].id : "home";
      for (let i = 0; i < cachedOffsets.length; i++) {
        if (cachedOffsets[i].top <= spyY) {
          currentId = cachedOffsets[i].id;
        }
      }
      if (currentId !== lastSpyId) {
        lastSpyId = currentId;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.spy === currentId);
        });
      }

      if (progressBar) {
        const ratio = Math.min(1, Math.max(0, y / cachedMaxScroll));
        progressBar.style.transform = `scale3d(${ratio.toFixed(4)}, 1, 1)`;
      }
    }

    measureBounds();
    window.addEventListener("load", scheduleMeasureBounds, { passive: true });
    window.addEventListener("resize", () => {
      scheduleMeasureBounds();
      updateActive();
    }, { passive: true });
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(scheduleMeasureBounds).observe(document.body);
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    }, { passive: true });
    updateActive();
  }

  function initSmoothPageTransitions() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const veil = document.getElementById("pageTransitionVeil");
    let animFrame = null;

    const TOGGLE_GROUPS = {
      services: { ids: ["services", "journey"], label: "Astrology" },
      tools: { ids: ["tools"], label: "Numerology" },
      horoscope: { ids: ["horoscope"], label: "Daily Forecasts" },
      gemstones: { ids: ["gemstones"], label: "Gemstones" },
      about: { ids: ["about"], label: "About Us" },
      packages: { ids: ["packages"], label: "Guidance Plans" },
      testimonials: { ids: ["testimonials"], label: "Client Stories" }
    };

    function getGroupKeyForId(sectionId) {
      return Object.keys(TOGGLE_GROUPS).find((k) => TOGGLE_GROUPS[k].ids.includes(sectionId)) || null;
    }

    function isGroupOpen(key) {
      const cfg = TOGGLE_GROUPS[key];
      if (!cfg) return true;
      const el = document.getElementById(cfg.ids[0]);
      return Boolean(el && !el.classList.contains("section-collapsed"));
    }

    function ensureCloseChip(key) {
      const cfg = TOGGLE_GROUPS[key];
      if (!cfg) return;
      const sec = document.getElementById(cfg.ids[0]);
      if (!sec || sec.querySelector(".section-close-bar")) return;
      const container = sec.querySelector(".container");
      if (!container) return;
      const bar = document.createElement("div");
      bar.className = "section-close-bar";
      bar.innerHTML = `<button type="button" class="section-close-chip" data-close-section="${key}" aria-label="Close ${cfg.label} section"><span>Close ${cfg.label}</span><i class="fa-solid fa-xmark"></i></button>`;
      container.insertBefore(bar, container.firstChild);
    }

    let openToolTab = "numerology";

    const isMobileView = () => window.innerWidth <= 760;

    function syncToggleNavUI() {
      const mobileActive = isMobileView();
      document.querySelectorAll("[data-toggle-section]").forEach((el) => {
        const key = el.dataset.toggleSection;
        const open = mobileActive && isGroupOpen(key);
        const tabMatch = !el.dataset.toolTab || el.dataset.toolTab === openToolTab;
        const isCurrentOpen = open && tabMatch;
        el.classList.toggle("is-section-open", isCurrentOpen);
        el.setAttribute("aria-expanded", mobileActive ? String(isCurrentOpen) : "true");
        const badge = el.querySelector(".mobile-toggle-state");
        if (badge) {
          badge.textContent = isCurrentOpen ? "Close" : "Open";
        }
      });
    }

    document.addEventListener("click", (e) => {
      const calcPill = e.target.closest("#calculatorModePills .filter-pill");
      if (calcPill && calcPill.dataset.calcTab) {
        openToolTab = calcPill.dataset.calcTab;
        syncToggleNavUI();
      }
    });

    function refreshLayoutSystems() {
      window.requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
        if (typeof window.ScrollTrigger !== "undefined") {
          window.ScrollTrigger.refresh();
        }
      });
    }

    function openSectionGroup(key) {
      const cfg = TOGGLE_GROUPS[key];
      if (!cfg) return;
      ensureCloseChip(key);
      cfg.ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove("section-collapsed");
        if (!prefersReduced && typeof window.gsap !== "undefined") {
          window.gsap.fromTo(
            el,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.44, ease: "power3.out", clearProps: "transform,opacity" }
          );
        }
      });
      syncToggleNavUI();
      refreshLayoutSystems();
    }

    function closeSectionGroup(key) {
      const cfg = TOGGLE_GROUPS[key];
      if (!cfg) return;
      cfg.ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("section-collapsed");
      });
      syncToggleNavUI();
      refreshLayoutSystems();
    }

    // Scope compact collapsible sections strictly to mobile phone view (<= 760px);
    // keep full main page sections visible on Tablet & PC views.
    let wasMobileViewport = null;
    function applyResponsiveCollapseMode() {
      const nowMobile = isMobileView();
      if (nowMobile === wasMobileViewport) return;
      wasMobileViewport = nowMobile;
      Object.keys(TOGGLE_GROUPS).forEach((key) => {
        const cfg = TOGGLE_GROUPS[key];
        if (!cfg) return;
        cfg.ids.forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          el.classList.toggle("section-collapsed", nowMobile);
        });
      });
      syncToggleNavUI();
      refreshLayoutSystems();
    }
    applyResponsiveCollapseMode();
    window.addEventListener("resize", applyResponsiveCollapseMode, { passive: true });

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function scrollToElement(target, headerOffset) {
      if (prefersReduced) {
        window.scrollTo(0, Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset));
        return;
      }
      if (veil) {
        veil.classList.add("active");
        window.setTimeout(() => veil.classList.remove("active"), 210);
      }
      target.classList.remove("section-arriving");
      void target.offsetWidth;
      target.classList.add("section-arriving");
      if (window.ASTRO_MOTION && typeof window.ASTRO_MOTION.scrollTo === "function") {
        window.ASTRO_MOTION.scrollTo(target, -headerOffset);
        return;
      }
      const startY = window.scrollY;
      const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
      if (animFrame) cancelAnimationFrame(animFrame);
      const distance = targetY - startY;
      const duration = Math.min(760, Math.max(420, Math.abs(distance) * 0.35));
      const startTime = performance.now();
      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));
        if (progress < 1) {
          animFrame = window.requestAnimationFrame(step);
        } else {
          animFrame = null;
        }
      }
      animFrame = window.requestAnimationFrame(step);
    }

    document.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-close-section]");
      if (closeBtn) {
        e.preventDefault();
        closeSectionGroup(closeBtn.dataset.closeSection);
        return;
      }

      const link = e.target.closest('a[href^="#"]');
      if (!link || link.hasAttribute("data-policy")) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const headerEl = document.querySelector(".site-header");
      const headerOffset = headerEl ? headerEl.offsetHeight + 8 : 84;
      const toggleKey = link.dataset.toggleSection;

      if (isMobileView() && toggleKey && TOGGLE_GROUPS[toggleKey]) {
        const currentlyOpen = isGroupOpen(toggleKey);
        const requestedTab = link.dataset.toolTab;

        // 2nd click on the same top-bar title closes it cleanly on mobile
        if (currentlyOpen && (!requestedTab || requestedTab === openToolTab)) {
          closeSectionGroup(toggleKey);
          return;
        }
        if (toggleKey === "tools") {
          openToolTab = requestedTab || document.querySelector("#calculatorModePills .filter-pill.active")?.dataset.calcTab || "numerology";
        }
        openSectionGroup(toggleKey);
        window.requestAnimationFrame(() => scrollToElement(target, headerOffset));
        return;
      }

      // Non-top-bar deep links on mobile always ensure target section opens
      if (isMobileView()) {
        const groupKey = getGroupKeyForId(targetId);
        if (groupKey === "tools" && link.dataset.toolTab) {
          openToolTab = link.dataset.toolTab;
        }
        if (groupKey && !isGroupOpen(groupKey)) {
          openSectionGroup(groupKey);
          window.requestAnimationFrame(() => scrollToElement(target, headerOffset));
          return;
        }
      }

      target.classList.add("is-revealed");
      scrollToElement(target, headerOffset);
    });
  }

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.addEventListener("beforeunload", () => {
    window.scrollTo(0, 0);
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      window.scrollTo(0, 0);
      if (window.ASTRO_MOTION && typeof window.ASTRO_MOTION.scrollTo === "function") {
        window.ASTRO_MOTION.scrollTo(document.body, 0);
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    window.scrollTo(0, 0);
    renderHeader();
    renderFooter();
    initScrollSpy();
    initSmoothPageTransitions();
  });
})();
