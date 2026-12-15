/* ==========================================================================
   Nextgen Astro Numero Visions — Unified Header, Footer & Theme Switcher
   ========================================================================== */

(function () {
  const DATA = window.ASTRO_DATA;
  if (!DATA) return;

  function applySavedTheme() {
    const saved = localStorage.getItem("astro-theme");
    const theme = saved === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
  }

  function updateToggleUI(theme) {
    const icon = document.getElementById("themeIcon");
    const text = document.getElementById("themeText");
    if (!icon || !text) return;
    if (theme === "dark") {
      icon.className = "fa-solid fa-sun";
      text.textContent = "Light";
    } else {
      icon.className = "fa-solid fa-moon";
      text.textContent = "Dark";
    }
  }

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
        <div class="advisory-bar">
          <div class="container advisory-bar-inner">
            <span>Vedic Astrology &amp; Nakshatra Numerology <span class="advisory-bar-hide-sm">&bull; Online Consultations Across 18 Countries</span></span>
            <span><span class="advisory-bar-hide-sm">${DATA.brand.workingDays}, ${DATA.brand.timings} &bull; </span><a href="tel:+917449077999">${DATA.brand.phoneDisplay}</a></span>
          </div>
        </div>
        <div class="container header-inner">
          <a href="#home" class="brand-logo" aria-label="${DATA.brand.name} Home">
            <img src="assets/images/brand-logo.png" alt="${DATA.brand.name} Logo" width="46" height="46" fetchpriority="high" decoding="sync" />
            <div class="brand-text">
              <span class="brand-name">ASTRO &bull; NUMERO</span>
              <span class="brand-tag">${DATA.brand.shortName}</span>
            </div>
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="#home" class="nav-link active" data-spy="home">Home</a>
            </div>

            <div class="nav-item" data-dropdown="services">
              <a href="#services" class="nav-link" data-spy="services">
                Astrology <i class="fa-solid fa-chevron-down fa-xs"></i>
              </a>
              <div class="nav-dropdown nav-dropdown-wide">
                ${serviceGroupsHtml}
              </div>
            </div>

            <div class="nav-item" data-dropdown="tools">
              <a href="#tools" class="nav-link" data-spy="tools">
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
              <a href="#horoscope" class="nav-link" data-spy="horoscope">Daily Forecasts</a>
            </div>

            <div class="nav-item">
              <a href="#gemstones" class="nav-link" data-spy="gemstones">Gemstones</a>
            </div>

            <div class="nav-item">
              <a href="#about" class="nav-link" data-spy="about">About Us</a>
            </div>

            <div class="nav-item">
              <a href="#contact" class="nav-link" data-spy="contact">Contact</a>
            </div>
          </nav>

          <div class="header-cta">
            <button type="button" class="theme-toggle" id="themeToggle" aria-label="Switch Light or Dark Mode">
              <i id="themeIcon" class="fa-solid fa-moon"></i>
              <span id="themeText" class="theme-toggle-text">Dark</span>
            </button>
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
          <a href="#horoscope" class="mobile-nav-link mobile-jump">Daily Forecasts</a>
          <a href="#about" class="mobile-nav-link mobile-jump">About Us</a>
          <button type="button" class="mobile-nav-link" id="mobileServicesToggle" style="width:100%;text-align:left;cursor:pointer;font-family:inherit;font-size:1rem;">
            <span>Astrology Services (10 Specialties)</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="mobile-sublist" id="mobileServicesList">
            <a href="#services" class="mobile-jump" style="color:var(--accent);font-weight:600;">View All 10 Specialties</a>
            ${mobileServicesHtml}
          </div>
          <a href="#packages" class="mobile-nav-link mobile-jump">Guidance Plans &amp; Pricing</a>
          <a href="#gemstones" class="mobile-nav-link mobile-jump">24 Astrological Gemstones</a>
          <a href="#tools" class="mobile-nav-link mobile-jump" data-tool-tab="numerology">Numerology &amp; Life Path</a>
          <a href="#tools" class="mobile-nav-link mobile-jump" data-tool-tab="marriage">Marriage Match Checker</a>
          <a href="#testimonials" class="mobile-nav-link mobile-jump">Client Testimonials</a>
          <a href="#contact" class="mobile-nav-link mobile-jump">Contact Us</a>
          <a href="#consultation" class="btn btn-accent mobile-jump" style="margin-top:14px;">
            <i class="fa-solid fa-calendar-check"></i> Consult Astrologer
          </a>
        </div>
      </div>
    `;

    // Theme toggle binding
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    updateToggleUI(currentTheme);

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("astro-theme", next);
        updateToggleUI(next);
      });
    }

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const svcToggle = document.getElementById("mobileServicesToggle");
    const svcList = document.getElementById("mobileServicesList");

    function closeDrawer() {
      if (!drawer || !mobileBtn) return;
      drawer.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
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
        href="https://wa.me/${DATA.brand.consultationWhatsapp}?text=${encodeURIComponent("Hello Nextgen Astro Numero Visions, I would like to book an AstroNumerology consultation.")}"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-float"
        aria-label="Message on WhatsApp"
      >
        <i class="fa-brands fa-whatsapp fa-lg"></i>
        <span>WhatsApp Desk</span>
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
      cachedOffsets = sections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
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

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.hasAttribute("data-policy")) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;

      e.preventDefault();
      const headerEl = document.querySelector(".site-header");
      const headerOffset = headerEl ? headerEl.offsetHeight + 8 : 84;
      target.classList.add("is-revealed");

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

  applySavedTheme();
  document.addEventListener("DOMContentLoaded", () => {
    window.scrollTo(0, 0);
    renderHeader();
    renderFooter();
    initScrollSpy();
    initSmoothPageTransitions();
  });
})();
