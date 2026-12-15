/* ==========================================================================
   Nextgen Astro Numero Visions — Object-Level Motion & Scroll Choreography
   Uses Lenis Inertia Scroll + GSAP + ScrollTrigger + Flip (with CSS fallbacks)
   ========================================================================== */

(function (root) {
  "use strict";

  const EASE_LUX = "power3.out";
  let lenisInstance = null;

  function prefersReducedMotion() {
    return Boolean(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function hasGsap() {
    return typeof root.gsap !== "undefined";
  }

  function initLenis() {
    if (prefersReducedMotion() || typeof root.Lenis === "undefined") return;
    try {
      document.querySelectorAll(".modal-dialog, .city-dropdown, .mobile-drawer").forEach((el) => {
        el.setAttribute("data-lenis-prevent", "");
      });

      lenisInstance = new root.Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.25,
        autoResize: true
      });
      root.scrollTo(0, 0);
      lenisInstance.scrollTo(0, { immediate: true, force: true });

      if (hasGsap() && typeof root.ScrollTrigger !== "undefined") {
        lenisInstance.on("scroll", root.ScrollTrigger.update);
        root.gsap.ticker.add((time) => {
          lenisInstance.raf(time * 1000);
        });
        root.gsap.ticker.lagSmoothing(0);
      } else {
        function raf(time) {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }
    } catch (_) {
      lenisInstance = null;
    }
  }

  function scrollTo(target, offsetPx) {
    if (!target) return;
    if (lenisInstance && !prefersReducedMotion()) {
      lenisInstance.scrollTo(target, { offset: offsetPx || -84, duration: 1.05 });
    } else {
      const top = Math.max(0, target.getBoundingClientRect().top + root.scrollY + (offsetPx || -84));
      root.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  function initMagneticConsultButton() {
    if (prefersReducedMotion() || !hasGsap()) return;
    const btn = document.querySelector(".header-consult-btn");
    if (!btn) return;
    const xTo = root.gsap.quickTo(btn, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = root.gsap.quickTo(btn, "y", { duration: 0.45, ease: "power3.out" });

    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      xTo(dx * 0.24);
      yTo(dy * 0.28);
    });

    btn.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  }

  function initWhatsappFloat() {
    if (prefersReducedMotion() || !hasGsap()) return;
    const pill = document.querySelector(".whatsapp-float");
    if (!pill) return;
    root.gsap.fromTo(
      pill,
      { y: -3 },
      { y: 3, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" }
    );
  }

  function initHeroChoreography() {
    if (prefersReducedMotion() || !hasGsap()) return;
    const gsap = root.gsap;
    const leadItems = document.querySelectorAll(".hero-lead > *");
    if (leadItems.length) {
      gsap.from(leadItems, {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.06,
        ease: EASE_LUX,
        clearProps: "transform,opacity"
      });
    }

    const stage = document.getElementById("heroVisualStage");
    if (stage && typeof root.ScrollTrigger !== "undefined") {
      gsap.to(stage, {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.65
        }
      });
    }

    const pillars = document.querySelectorAll(".hero-pillar-feature");
    if (pillars.length && typeof root.ScrollTrigger !== "undefined") {
      gsap.from(pillars, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: EASE_LUX,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".hero-pillars-strip",
          start: "top 88%",
          once: true
        }
      });
    }
  }

  function initScrollChoreography() {
    if (prefersReducedMotion() || !hasGsap() || typeof root.ScrollTrigger === "undefined") return;
    const gsap = root.gsap;
    const stDefaults = (trigger) => ({ trigger, start: "top 84%", once: true });

    // #about Photo scale settle + first 5 star uses horizontal stagger
    const aboutImg = document.querySelector(".editorial-visual-frame img");
    if (aboutImg) {
      gsap.fromTo(
        aboutImg,
        { scale: 1.06 },
        { scale: 1, duration: 1.0, ease: EASE_LUX, scrollTrigger: stDefaults(".editorial-visual-frame") }
      );
    }

    const starPrimary = document.querySelectorAll("#starUsesPrimary .numbered-item");
    if (starPrimary.length) {
      gsap.from(starPrimary, {
        x: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: EASE_LUX,
        clearProps: "transform,opacity",
        scrollTrigger: stDefaults("#starUsesList")
      });
    }

    const achievementCards = document.querySelectorAll("#achievementsGrid .achievement-card");
    if (achievementCards.length) {
      gsap.from(achievementCards, {
        y: 20,
        opacity: 0,
        duration: 0.62,
        stagger: 0.06,
        ease: EASE_LUX,
        clearProps: "transform,opacity",
        scrollTrigger: stDefaults("#achievementsGrid")
      });
    }

    // #journey Sequential 01-02-03 + top golden progress line scaleX
    const journeySteps = document.querySelectorAll(".journey-step");
    if (journeySteps.length) {
      gsap.from(journeySteps, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: EASE_LUX,
        clearProps: "transform,opacity",
        scrollTrigger: stDefaults(".journey-grid")
      });
      const journeyBars = document.querySelectorAll(".journey-step-bar");
      if (journeyBars.length) {
        gsap.fromTo(
          journeyBars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            stagger: 0.14,
            ease: EASE_LUX,
            scrollTrigger: stDefaults(".journey-grid")
          }
        );
      }
    }

    // #packages Stagger + Center Monthly Package elevated spring entrance
    const pkgCards = document.querySelectorAll("#packagesGrid .pricing-card");
    if (pkgCards.length) {
      pkgCards.forEach((card, idx) => {
        const isFeatured = card.classList.contains("featured-tier");
        gsap.fromTo(
          card,
          { y: 26, opacity: 0, scale: isFeatured ? 0.96 : 1 },
          {
            y: 0,
            opacity: 1,
            scale: isFeatured ? 1.02 : 1,
            duration: isFeatured ? 0.85 : 0.65,
            delay: idx * 0.1,
            ease: isFeatured ? "back.out(1.4)" : EASE_LUX,
            clearProps: isFeatured ? "opacity" : "transform,opacity",
            scrollTrigger: stDefaults("#packagesGrid")
          }
        );
      });
    }

    // #consultation & #contact stagger
    ["#consultation", "#contact"].forEach((sel) => {
      const cards = document.querySelectorAll(`${sel} .form-card, ${sel} .card`);
      if (cards.length) {
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: EASE_LUX,
          clearProps: "transform,opacity",
          scrollTrigger: stDefaults(sel)
        });
      }
    });
  }

  /**
   * Shared-layout sliding pill/frame indicator inside any relative container.
   */
  function moveSharedPill(indicatorEl, targetEl, immediate) {
    if (!indicatorEl || !targetEl) return;
    const left = targetEl.offsetLeft;
    const top = targetEl.offsetTop;
    const width = targetEl.offsetWidth;
    const height = targetEl.offsetHeight;
    if (!width || !height) return;

    indicatorEl.style.opacity = "1";
    if (immediate && hasGsap()) {
      root.gsap.set(indicatorEl, { x: left, y: top, width, height });
      return;
    }
    if (immediate || prefersReducedMotion() || !hasGsap()) {
      indicatorEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      indicatorEl.style.width = `${width}px`;
      indicatorEl.style.height = `${height}px`;
      return;
    }

    root.gsap.to(indicatorEl, {
      x: left,
      y: top,
      width,
      height,
      duration: 0.44,
      ease: EASE_LUX
    });
  }

  /**
   * Vertical slot-machine text roll for metadata cell updates without fading outer box.
   */
  function rollSlotText(el, newText, delaySec) {
    if (!el) return;
    if (prefersReducedMotion() || !hasGsap()) {
      el.textContent = newText;
      return;
    }
    const gsap = root.gsap;
    gsap.killTweensOf(el);
    el.textContent = newText;
    gsap.fromTo(
      el,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.36, delay: delaySec || 0, ease: EASE_LUX, clearProps: "transform,opacity" }
    );
  }

  function cascadeNodes(nodes, staggerSec, fromVars) {
    if (!nodes || !nodes.length || prefersReducedMotion() || !hasGsap()) return;
    root.gsap.fromTo(
      nodes,
      Object.assign({ y: 12, opacity: 0 }, fromVars || {}),
      {
        y: 0,
        x: 0,
        opacity: 1,
        duration: 0.4,
        stagger: staggerSec || 0.045,
        ease: EASE_LUX,
        clearProps: "transform,opacity"
      }
    );
  }

  /**
   * Animate grid filtering / searching cleanly using GSAP Flip.
   */
  function flipGrid(container, applyVisibilityFn, itemSelector) {
    if (!container) return;
    if (prefersReducedMotion() || !hasGsap() || typeof root.Flip === "undefined") {
      applyVisibilityFn();
      return;
    }
    try {
      const items = Array.from(container.querySelectorAll(itemSelector));
      const state = root.Flip.getState(items);
      applyVisibilityFn();
      root.Flip.from(state, {
        duration: 0.46,
        ease: EASE_LUX,
        stagger: 0.025,
        scale: true,
        simple: true,
        onEnter: (els) => root.gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.34, ease: EASE_LUX }),
        onLeave: (els) => root.gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.22 })
      });
    } catch (_) {
      applyVisibilityFn();
    }
  }

  function accordionToggle(extraWrap, expand) {
    if (!extraWrap) return;
    if (prefersReducedMotion() || !hasGsap()) {
      extraWrap.style.display = expand ? "flex" : "none";
      return;
    }
    const gsap = root.gsap;
    gsap.killTweensOf(extraWrap);
    if (expand) {
      extraWrap.style.display = "flex";
      extraWrap.style.overflow = "hidden";
      const targetH = extraWrap.scrollHeight;
      gsap.fromTo(
        extraWrap,
        { height: 0, opacity: 0 },
        {
          height: targetH,
          opacity: 1,
          duration: 0.45,
          ease: EASE_LUX,
          onComplete: () => {
            extraWrap.style.height = "auto";
            extraWrap.style.overflow = "visible";
          }
        }
      );
      const items = extraWrap.querySelectorAll(".numbered-item");
      gsap.fromTo(
        items,
        { x: 20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.42, stagger: 0.06, delay: 0.05, ease: EASE_LUX, clearProps: "transform,opacity" }
      );
    } else {
      extraWrap.style.overflow = "hidden";
      gsap.to(extraWrap, {
        height: 0,
        opacity: 0,
        duration: 0.34,
        ease: "power2.inOut",
        onComplete: () => {
          extraWrap.style.display = "none";
          extraWrap.style.height = "";
          extraWrap.style.overflow = "";
        }
      });
    }
  }

  function animateStageSwitch(stageEl, showPanel, hidePanel, direction) {
    if (!stageEl || !showPanel || !hidePanel) return;
    if (prefersReducedMotion() || !hasGsap()) {
      hidePanel.style.display = "none";
      showPanel.style.display = "block";
      return;
    }
    const gsap = root.gsap;
    const prevHeight = stageEl.offsetHeight;
    stageEl.style.height = `${prevHeight}px`;
    stageEl.style.overflow = "hidden";

    hidePanel.style.display = "none";
    showPanel.style.display = "block";
    const nextHeight = showPanel.offsetHeight;

    gsap.to(stageEl, {
      height: nextHeight,
      duration: 0.42,
      ease: EASE_LUX,
      onComplete: () => {
        stageEl.style.height = "auto";
        stageEl.style.overflow = "visible";
      }
    });

    const dx = direction === "left" ? -24 : 24;
    gsap.fromTo(
      showPanel,
      { x: dx, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.42, ease: EASE_LUX, clearProps: "transform,opacity" }
    );
  }

  function crossSlideContainer(container, direction) {
    if (!container || prefersReducedMotion() || !hasGsap()) return;
    const dx = direction === "left" ? -30 : 30;
    root.gsap.fromTo(
      container,
      { x: dx, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.46, ease: "back.out(1.1)", clearProps: "transform,opacity" }
    );
  }

  function init() {
    if (hasGsap()) {
      root.gsap.defaults({ force3D: true });
    }
    if (hasGsap() && typeof root.ScrollTrigger !== "undefined") {
      root.gsap.registerPlugin(root.ScrollTrigger);
    }
    if (hasGsap() && typeof root.Flip !== "undefined") {
      root.gsap.registerPlugin(root.Flip);
    }
    initLenis();
    initMagneticConsultButton();
    initWhatsappFloat();
    initHeroChoreography();
    initScrollChoreography();
    if (hasGsap() && typeof root.ScrollTrigger !== "undefined") {
      let refreshTimer = null;
      let lastDocHeight = document.documentElement.scrollHeight;
      const scheduleRefresh = (force) => {
        const curHeight = document.documentElement.scrollHeight;
        if (!force && Math.abs(curHeight - lastDocHeight) < 4) return;
        lastDocHeight = curHeight;
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => root.ScrollTrigger.refresh(), 240);
      };
      root.addEventListener("load", () => scheduleRefresh(true), { passive: true });
      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(() => scheduleRefresh(false)).observe(document.body);
      }
    }
  }

  root.ASTRO_MOTION = {
    init,
    scrollTo,
    moveSharedPill,
    rollSlotText,
    cascadeNodes,
    flipGrid,
    accordionToggle,
    animateStageSwitch,
    crossSlideContainer
  };
})(window);
