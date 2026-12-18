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
        lerp: 0.16,
        smoothWheel: true,
        wheelMultiplier: 1.05,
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
    if (stage && root.innerWidth >= 960 && typeof root.ScrollTrigger !== "undefined") {
      gsap.to(stage, {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true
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
      const canScaleFeatured = root.innerWidth >= 1024;
      pkgCards.forEach((card, idx) => {
        const isFeatured = card.classList.contains("featured-tier");
        const targetScale = isFeatured && canScaleFeatured ? 1.02 : 1;
        gsap.fromTo(
          card,
          { y: 26, opacity: 0, scale: isFeatured && canScaleFeatured ? 0.96 : 1 },
          {
            y: 0,
            opacity: 1,
            scale: targetScale,
            duration: isFeatured ? 0.85 : 0.65,
            delay: idx * 0.1,
            ease: isFeatured ? "back.out(1.4)" : EASE_LUX,
            clearProps: isFeatured && canScaleFeatured ? "opacity" : "transform,opacity",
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

  function initCosmicAmbientCanvas() {
    if (prefersReducedMotion()) return;
    const canvas = document.getElementById("cosmicAmbientCanvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nebulaPuffs = [];
    let stars = [];
    let beaconStars = [];
    let dustMotes = [];
    let shootingStars = [];
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let latestScrollY = root.scrollY || 0;
    let lastFrameAt = 0;
    let nextMeteorAt = 0;
    let rafId = null;

    // Pre-rendered offscreen soft sprites (zero per-frame gradient allocations)
    function makeRadialSprite(size, stops) {
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      if (!octx) return off;
      const half = size / 2;
      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      for (let i = 0; i < stops.length; i++) {
        grad.addColorStop(stops[i][0], stops[i][1]);
      }
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      return off;
    }

    const sprites = {
      nebulaPeach: makeRadialSprite(224, [
        [0, "rgba(255, 206, 174, 0.48)"],
        [0.36, "rgba(224, 152, 98, 0.22)"],
        [0.72, "rgba(232, 178, 214, 0.08)"],
        [1, "rgba(232, 178, 214, 0)"]
      ]),
      nebulaPearl: makeRadialSprite(224, [
        [0, "rgba(255, 252, 255, 0.58)"],
        [0.34, "rgba(246, 238, 255, 0.26)"],
        [0.7, "rgba(220, 200, 248, 0.08)"],
        [1, "rgba(220, 200, 248, 0)"]
      ]),
      nebulaOrchid: makeRadialSprite(224, [
        [0, "rgba(148, 110, 208, 0.30)"],
        [0.44, "rgba(172, 138, 224, 0.14)"],
        [0.78, "rgba(172, 138, 224, 0.04)"],
        [1, "rgba(172, 138, 224, 0)"]
      ]),
      starPearl: makeRadialSprite(48, [
        [0, "rgba(255, 255, 255, 1)"],
        [0.14, "rgba(238, 242, 255, 0.92)"],
        [0.34, "rgba(156, 134, 212, 0.32)"],
        [0.64, "rgba(128, 96, 188, 0.10)"],
        [1, "rgba(128, 96, 188, 0)"]
      ]),
      starAmber: makeRadialSprite(48, [
        [0, "rgba(255, 252, 246, 1)"],
        [0.15, "rgba(255, 220, 184, 0.92)"],
        [0.38, "rgba(212, 136, 78, 0.44)"],
        [0.68, "rgba(158, 83, 39, 0.14)"],
        [1, "rgba(158, 83, 39, 0)"]
      ]),
      starViolet: makeRadialSprite(48, [
        [0, "rgba(255, 253, 255, 1)"],
        [0.15, "rgba(226, 206, 255, 0.88)"],
        [0.4, "rgba(142, 98, 212, 0.38)"],
        [0.7, "rgba(114, 70, 178, 0.10)"],
        [1, "rgba(114, 70, 178, 0)"]
      ]),
      spikeWhite: (function () {
        const off = document.createElement("canvas");
        off.width = 64;
        off.height = 64;
        const octx = off.getContext("2d");
        if (!octx) return off;
        const gH = octx.createLinearGradient(0, 32, 64, 32);
        gH.addColorStop(0, "rgba(255,255,255,0)");
        gH.addColorStop(0.5, "rgba(255,255,255,0.85)");
        gH.addColorStop(1, "rgba(255,255,255,0)");
        octx.strokeStyle = gH;
        octx.lineWidth = 1.2;
        octx.beginPath();
        octx.moveTo(0, 32);
        octx.lineTo(64, 32);
        octx.stroke();
        const gV = octx.createLinearGradient(32, 0, 32, 64);
        gV.addColorStop(0, "rgba(255,255,255,0)");
        gV.addColorStop(0.5, "rgba(255,255,255,0.85)");
        gV.addColorStop(1, "rgba(255,255,255,0)");
        octx.strokeStyle = gV;
        octx.beginPath();
        octx.moveTo(32, 0);
        octx.lineTo(32, 64);
        octx.stroke();
        return off;
      })(),
      spikeAmber: (function () {
        const off = document.createElement("canvas");
        off.width = 64;
        off.height = 64;
        const octx = off.getContext("2d");
        if (!octx) return off;
        const gH = octx.createLinearGradient(0, 32, 64, 32);
        gH.addColorStop(0, "rgba(212,136,78,0)");
        gH.addColorStop(0.5, "rgba(212,136,78,0.85)");
        gH.addColorStop(1, "rgba(212,136,78,0)");
        octx.strokeStyle = gH;
        octx.lineWidth = 1.2;
        octx.beginPath();
        octx.moveTo(0, 32);
        octx.lineTo(64, 32);
        octx.stroke();
        const gV = octx.createLinearGradient(32, 0, 32, 64);
        gV.addColorStop(0, "rgba(212,136,78,0)");
        gV.addColorStop(0.5, "rgba(212,136,78,0.85)");
        gV.addColorStop(1, "rgba(212,136,78,0)");
        octx.strokeStyle = gV;
        octx.beginPath();
        octx.moveTo(32, 0);
        octx.lineTo(32, 64);
        octx.stroke();
        return off;
      })()
    };

    function buildScene() {
      const isCompact = width < 768;

      // Soft atmospheric nebula vapor drifting diagonally along the nebula rift
      const puffSprites = [sprites.nebulaPeach, sprites.nebulaPearl, sprites.nebulaOrchid];
      const puffCount = isCompact ? 3 : 5;
      nebulaPuffs = Array.from({ length: puffCount }, (_, idx) => {
        const t = idx / Math.max(1, puffCount - 1);
        return {
          sprite: puffSprites[idx % puffSprites.length],
          x: width * (0.08 + t * 0.84) + (Math.random() - 0.5) * 120,
          y: height * (0.8 - t * 0.58) + (Math.random() - 0.5) * 100,
          radius: (isCompact ? 140 : 195) + Math.random() * 80,
          vx: 0.22 + Math.random() * 0.14,
          vy: -(0.11 + Math.random() * 0.08),
          phase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.0007 + Math.random() * 0.0005,
          baseAlpha: 0.34 + Math.random() * 0.20,
          depth: 0.25 + Math.random() * 0.35
        };
      });

      // Multi-depth distant telescopic stars with natural scintillation & 3D parallax drift
      const starSprites = [sprites.starPearl, sprites.starPearl, sprites.starAmber, sprites.starViolet];
      const starCount = isCompact ? 34 : 62;
      stars = Array.from({ length: starCount }, (_, idx) => {
        const depth = 0.22 + Math.random() * 0.85;
        return {
          sprite: starSprites[idx % starSprites.length],
          x: Math.random() * width,
          y: Math.random() * height,
          size: (6 + depth * 8) * (0.85 + Math.random() * 0.45),
          vx: 0.06 + depth * 0.22,
          vy: -(0.03 + depth * 0.12),
          depth,
          phaseA: Math.random() * Math.PI * 2,
          phaseB: Math.random() * Math.PI * 2,
          freqA: 0.0014 + Math.random() * 0.002,
          freqB: 0.0024 + Math.random() * 0.0028,
          baseAlpha: 0.48 + depth * 0.46
        };
      });

      // Sparse primary beacon stars with natural optical diffraction spikes
      const beaconCount = isCompact ? 3 : 4;
      beaconStars = Array.from({ length: beaconCount }, (_, idx) => ({
        sprite: idx % 2 === 0 ? sprites.starPearl : sprites.starAmber,
        spikeSprite: idx % 2 === 0 ? sprites.spikeWhite : sprites.spikeAmber,
        x: width * (0.14 + (idx / beaconCount) * 0.74 + (Math.random() - 0.5) * 0.07),
        y: height * (0.14 + Math.random() * 0.68),
        haloSize: 28 + Math.random() * 14,
        spikeSize: 32 + Math.random() * 16,
        vx: 0.09 + Math.random() * 0.08,
        vy: -(0.05 + Math.random() * 0.04),
        phase: Math.random() * Math.PI * 2,
        speed: 0.0014 + Math.random() * 0.001,
        depth: 0.55 + Math.random() * 0.35
      }));

      // Microscopic ambient cosmic stardust motes floating in laminar flow
      const dustCount = isCompact ? 18 : 30;
      dustMotes = Array.from({ length: dustCount }, (_, idx) => {
        const depth = 0.45 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.8 + Math.random() * 1.1,
          vx: 0.16 + Math.random() * 0.24,
          vy: -(0.08 + Math.random() * 0.16),
          swayAmp: 0.18 + Math.random() * 0.24,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.0016 + Math.random() * 0.0018,
          depth,
          warm: idx % 2 === 0
        };
      });
    }

    function resizeCanvas() {
      width = root.innerWidth || 1280;
      height = root.innerHeight || 720;
      dpr = Math.min(root.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    }

    function spawnShootingStar() {
      const fromRight = Math.random() > 0.3;
      const startX = fromRight
        ? width * (0.45 + Math.random() * 0.48)
        : width * (0.1 + Math.random() * 0.4);
      const startY = height * (0.04 + Math.random() * 0.28);
      const speed = 7.5 + Math.random() * 3.5;
      const angle = fromRight ? (2.56 + Math.random() * 0.22) : (0.36 + Math.random() * 0.22);
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        tailScale: 10 + Math.random() * 4,
        life: 0,
        maxLife: 540 + Math.random() * 240
      });
    }

    function wrapCoord(val, span, pad) {
      const total = span + pad * 2;
      return ((((val + pad) % total) + total) % total) - pad;
    }

    function render(now) {
      if (document.hidden) {
        rafId = null;
        lastFrameAt = 0;
        return;
      }

      const dt = lastFrameAt ? Math.min(33, now - lastFrameAt) : 16.67;
      const dtFactor = dt / 16.67;
      lastFrameAt = now;

      ctx.clearRect(0, 0, width, height);

      // Silky camera damping toward pointer
      const ptrLerp = 1 - Math.pow(0.94, dtFactor);
      smoothPtrX += (pointerX - smoothPtrX) * ptrLerp;
      smoothPtrY += (pointerY - smoothPtrY) * ptrLerp;
      const scrollY = latestScrollY;

      // 1. Soft atmospheric nebula cloud puffs drifting along the light nebula rift
      for (let i = 0; i < nebulaPuffs.length; i++) {
        const p = nebulaPuffs[i];
        p.x += p.vx * dtFactor;
        p.y += p.vy * dtFactor;
        p.phase += p.pulseSpeed * dt;

        const pad = p.radius;
        const drawX = wrapCoord(p.x + smoothPtrX * p.depth, width, pad);
        const drawY = wrapCoord(p.y - scrollY * 0.028 * p.depth + smoothPtrY * p.depth, height, pad);
        const breath = 0.76 + 0.24 * Math.sin(p.phase);

        ctx.globalAlpha = p.baseAlpha * breath;
        ctx.drawImage(p.sprite, drawX - p.radius, drawY - p.radius, p.radius * 2, p.radius * 2);
      }

      // 2. Multi-depth twinkling stars with soft radial diffraction haloes
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx * dtFactor;
        s.y += s.vy * dtFactor;
        s.phaseA += s.freqA * dt;
        s.phaseB += s.freqB * dt;

        const drawX = wrapCoord(s.x + smoothPtrX * s.depth, width, 16);
        const drawY = wrapCoord(s.y - scrollY * 0.05 * s.depth + smoothPtrY * s.depth, height, 16);
        const scint = 0.58 + 0.26 * Math.sin(s.phaseA) + 0.16 * Math.cos(s.phaseB);
        const sz = s.size * (0.92 + 0.1 * Math.sin(s.phaseA));

        ctx.globalAlpha = Math.max(0.22, Math.min(1, s.baseAlpha * scint));
        ctx.drawImage(s.sprite, drawX - sz * 0.5, drawY - sz * 0.5, sz, sz);
      }

      // 3. Rare Sirius-class primary stars with subtle tapered diffraction cross-rays
      for (let b = 0; b < beaconStars.length; b++) {
        const st = beaconStars[b];
        st.x += st.vx * dtFactor;
        st.y += st.vy * dtFactor;
        st.phase += st.speed * dt;
        const drawX = wrapCoord(st.x + smoothPtrX * st.depth, width, 32);
        const drawY = wrapCoord(st.y - scrollY * 0.06 * st.depth + smoothPtrY * st.depth, height, 32);
        const pulse = 0.72 + 0.28 * Math.sin(st.phase);
        const halo = st.haloSize * (0.94 + 0.08 * Math.sin(st.phase));
        const spk = st.spikeSize * (0.88 + 0.14 * pulse);

        ctx.globalAlpha = 0.92 * pulse;
        ctx.drawImage(st.sprite, drawX - halo * 0.5, drawY - halo * 0.5, halo, halo);
        ctx.drawImage(st.spikeSprite, drawX - spk * 0.5, drawY - spk * 0.5, spk, spk);

        ctx.fillStyle = `rgba(255, 255, 255, ${(0.96 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Microscopic ambient stardust motes drifting smoothly through cosmic light
      for (let d = 0; d < dustMotes.length; d++) {
        const m = dustMotes[d];
        m.swayPhase += m.swaySpeed * dt;
        m.x += (m.vx + Math.sin(m.swayPhase) * m.swayAmp * 0.22) * dtFactor;
        m.y += (m.vy + Math.cos(m.swayPhase * 0.8) * m.swayAmp * 0.14) * dtFactor;

        const drawX = wrapCoord(m.x + smoothPtrX * m.depth * 1.15, width, 12);
        const drawY = wrapCoord(m.y - scrollY * 0.075 * m.depth + smoothPtrY * m.depth * 1.15, height, 12);
        const fade = 0.34 + 0.42 * (0.5 + 0.5 * Math.sin(m.swayPhase));

        ctx.globalAlpha = 1;
        ctx.fillStyle = m.warm
          ? `rgba(212, 136, 78, ${fade.toFixed(3)})`
          : `rgba(255, 252, 255, ${(fade * 1.18).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Realistic distant shooting stars with curved arc & tapered plasma trails
      if (!nextMeteorAt) nextMeteorAt = now + 1000;
      if (now >= nextMeteorAt) {
        spawnShootingStar();
        nextMeteorAt = now + 4500 + Math.random() * 4000;
      }

      for (let s = shootingStars.length - 1; s >= 0; s--) {
        const mt = shootingStars[s];
        mt.vy += 0.014 * dtFactor;
        mt.x += mt.vx * dtFactor;
        mt.y += mt.vy * dtFactor;
        mt.life += dt;
        if (mt.life >= mt.maxLife) {
          shootingStars.splice(s, 1);
          continue;
        }

        const progress = mt.life / mt.maxLife;
        const alpha = Math.pow(Math.sin(progress * Math.PI), 0.8) * 0.92;
        const tailX = mt.x - mt.vx * mt.tailScale;
        const tailY = mt.y - mt.vy * mt.tailScale;

        const tailGrad = ctx.createLinearGradient(tailX, tailY, mt.x, mt.y);
        tailGrad.addColorStop(0, "rgba(158, 83, 39, 0)");
        tailGrad.addColorStop(0.55, `rgba(212, 136, 78, ${(alpha * 0.65).toFixed(3)})`);
        tailGrad.addColorStop(1, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);

        ctx.globalAlpha = 1;
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2.0;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(mt.x, mt.y);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites.starAmber, mt.x - 11, mt.y - 11, 22, 22);
      }

      ctx.globalAlpha = 1;
      rafId = root.requestAnimationFrame(render);
    }

    resizeCanvas();
    let resizeTimer = null;
    root.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 180);
    }, { passive: true });

    root.addEventListener("scroll", () => {
      latestScrollY = root.scrollY || 0;
    }, { passive: true });

    root.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      pointerX = ((e.clientX / (width || 1)) - 0.5) * -14;
      pointerY = ((e.clientY / (height || 1)) - 0.5) * -10;
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) {
        lastFrameAt = 0;
        rafId = root.requestAnimationFrame(render);
      }
    });

    rafId = root.requestAnimationFrame(render);
  }

  function init() {
    if (hasGsap()) {
      root.gsap.defaults({ force3D: true });
    }
    if (hasGsap() && typeof root.ScrollTrigger !== "undefined") {
      root.gsap.registerPlugin(root.ScrollTrigger);
      root.ScrollTrigger.config({ ignoreMobileResize: true });
    }
    initCosmicAmbientCanvas();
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
