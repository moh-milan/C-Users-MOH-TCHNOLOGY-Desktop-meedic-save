/*
 * Medic Save — Progressive visual enhancements
 * Lightweight, dependency-free UI polish. Does not change business logic,
 * account creation, authentication, or the terms-acceptance flow.
 */
(function () {
  "use strict";

  function initMedicSaveEnhancements() {
    if (document.documentElement.dataset.medicSaveEnhancements === "ready") return;
    document.documentElement.dataset.medicSaveEnhancements = "ready";

    const reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Add two soft ambient color fields behind the page content.
    const ambient = document.createElement("div");
    ambient.className = "ms-ambient-layer";
    ambient.setAttribute("aria-hidden", "true");
    ambient.innerHTML = '<div class="ms-ambient ms-ambient-one"></div><div class="ms-ambient ms-ambient-two"></div>';
    document.body.prepend(ambient);

    // Add a slim reading-progress indicator.
    const progressTrack = document.createElement("div");
    progressTrack.className = "ms-progress-track";
    progressTrack.setAttribute("aria-hidden", "true");

    const progressBar = document.createElement("div");
    progressBar.className = "ms-progress-bar";
    progressTrack.appendChild(progressBar);
    document.body.appendChild(progressTrack);

    // Add a discreet back-to-top control, away from the existing toast area.
    const backToTop = document.createElement("button");
    backToTop.type = "button";
    backToTop.className = "ms-back-to-top";
    backToTop.setAttribute("aria-label", "العودة إلى أعلى الصفحة");
    backToTop.setAttribute("title", "العودة إلى أعلى الصفحة");
    backToTop.innerHTML = '<span aria-hidden="true">↑</span>';
    backToTop.tabIndex = -1;
    document.body.appendChild(backToTop);

    // Styles are scoped to this enhancement file and use the page palette.
    const style = document.createElement("style");
    style.textContent = `
      :root {
        --ms-emerald: #0f9f6e;
        --ms-emerald-dark: #087b55;
        --ms-mint: #d9fbe9;
        --ms-mint-pale: #f2fff7;
        --ms-aqua: #dff7f2;
        --ms-blue: #178eaa;
        --ms-lilac: #e9e8ff;
        --ms-shadow: 0 16px 38px rgba(12, 91, 66, .09);
      }

      /* Soft green-to-white atmosphere: decorative only, never blocks interaction. */
      .ms-ambient-layer { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
      .ms-ambient {
        position: fixed;
        z-index: 0;
        pointer-events: none;
        border-radius: 50%;
        filter: blur(2px);
        opacity: .72;
        will-change: transform;
      }
      .ms-ambient-one {
        width: min(48vw, 560px);
        height: min(48vw, 560px);
        top: -190px;
        inset-inline-end: -160px;
        background: radial-gradient(circle, rgba(124, 231, 177, .28) 0%, rgba(222, 255, 238, .12) 48%, transparent 72%);
        animation: msFloatOne 19s ease-in-out infinite alternate;
      }
      .ms-ambient-two {
        width: min(42vw, 480px);
        height: min(42vw, 480px);
        bottom: 4vh;
        inset-inline-start: -190px;
        background: radial-gradient(circle, rgba(116, 210, 195, .18) 0%, rgba(239, 255, 248, .12) 52%, transparent 74%);
        animation: msFloatTwo 23s ease-in-out infinite alternate;
      }
      @keyframes msFloatOne {
        from { transform: translate3d(0, 0, 0) scale(1); }
        to { transform: translate3d(-24px, 32px, 0) scale(1.08); }
      }
      @keyframes msFloatTwo {
        from { transform: translate3d(0, 0, 0) scale(1); }
        to { transform: translate3d(32px, -24px, 0) scale(1.1); }
      }
      .wrap { position: relative; z-index: 1; }

      /* Brand lockup: original logo + clear Medic Save wordmark. */
      .brand {
        gap: 12px;
        min-height: 48px;
        border-radius: 15px;
        transition: transform .22s ease, filter .22s ease;
      }
      .brand:hover { transform: translateY(-1px); filter: saturate(1.08); }
      .brand-logo {
        border-color: rgba(15, 159, 110, .22) !important;
        box-shadow: 0 5px 16px rgba(15, 159, 110, .10);
        transition: transform .28s cubic-bezier(.2,.8,.2,1), box-shadow .28s ease;
      }
      .brand:hover .brand-logo {
        transform: rotate(-4deg) scale(1.045);
        box-shadow: 0 8px 22px rgba(15, 159, 110, .18);
      }
      .brand-wordmark {
        display: inline-block;
        direction: ltr;
        unicode-bidi: isolate;
        white-space: nowrap;
        font-size: clamp(1.08rem, 2vw, 1.28rem);
        line-height: 1.15;
        font-weight: 900;
        letter-spacing: -.035em;
        color: #174b3a;
        background: linear-gradient(105deg, #087b55 0%, #13a875 48%, #178eaa 100%);
        background-size: 180% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        transition: background-position .45s ease, letter-spacing .25s ease;
      }
      .brand-wordmark span { font-weight: 950; }
      .brand:hover .brand-wordmark { background-position: 100% center; letter-spacing: -.01em; }

      /* Header and controls use a cleaner emerald / white gradient. */
      .topbar {
        background: rgba(255,255,255,.88);
        border-color: rgba(15, 159, 110, .16);
        box-shadow: 0 12px 34px rgba(18, 99, 75, .075);
      }
      .topbar::after {
        content: "";
        position: absolute;
        inset-inline: 18px;
        bottom: -1px;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, #c6f5dc 20%, #12a875 50%, #bdeee5 80%, transparent);
        opacity: .8;
        pointer-events: none;
      }
      .btn { transition: transform .18s ease, box-shadow .22s ease, background-position .35s ease, border-color .22s ease, color .22s ease; }
      .btn-primary, .btn-green {
        background-size: 190% 190%;
        background-position: 0% 50%;
      }
      .btn-primary {
        background-image: linear-gradient(115deg, #087b55 0%, #0fa675 48%, #27b9a0 100%);
        box-shadow: 0 9px 22px rgba(15, 159, 110, .19);
      }
      .btn-green {
        background-image: linear-gradient(115deg, #087b55 0%, #13a875 55%, #41bd91 100%);
      }
      .btn-primary:hover, .btn-green:hover {
        background-position: 100% 50%;
        box-shadow: 0 12px 27px rgba(15, 159, 110, .25);
        transform: translateY(-2px);
      }
      .btn-outline:hover {
        background: linear-gradient(120deg, #fff 0%, #f0fff6 58%, #e5faf4 100%);
        border-color: rgba(15, 159, 110, .38);
        box-shadow: 0 7px 18px rgba(15, 159, 110, .08);
        transform: translateY(-1px);
      }
      .lang-btn.active { background: linear-gradient(120deg, #087b55, #13a875); }

      /* Cards gently lift and tint toward white/mint on hover. */
      .card, .stat-card, .item-card, .eco-item, .side-nav {
        transition: border-color .24s ease, box-shadow .28s ease, background .28s ease, transform .28s cubic-bezier(.2,.75,.25,1);
      }
      .card:hover, .stat-card:hover, .item-card:hover, .eco-item:hover {
        border-color: rgba(15, 159, 110, .22);
        box-shadow: var(--ms-shadow);
      }
      .card:hover { background-image: linear-gradient(145deg, rgba(255,255,255,.98), rgba(242,255,248,.72)); }
      .hero-main h1 {
        background: linear-gradient(105deg, #153047 0%, #087b55 56%, #178eaa 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .hero-logo-img { transition: transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease; }
      .hero-logo-card:hover .hero-logo-img { transform: translateY(-4px) scale(1.012); box-shadow: 0 18px 34px rgba(15, 159, 110, .13); }
      .pill:not(.pill-muted) { border-color: rgba(15,159,110,.18); }
      .pill-green { background: linear-gradient(110deg, #e9fff2, #d7f8e7); }
      .input:focus, .select:focus, .textarea:focus {
        border-color: #13a875;
        box-shadow: 0 0 0 3px rgba(19,168,117,.13);
      }
      .nav-item:hover { background: linear-gradient(110deg, #f5fff9, #eafaf3); border-color: rgba(15,159,110,.18); }
      .nav-item.active { background: linear-gradient(115deg, #087b55, #0fa675 60%, #178eaa); }

      .ms-progress-track {
        position: fixed;
        inset: 0 0 auto 0;
        height: 3px;
        z-index: 120;
        pointer-events: none;
        background: rgba(15, 159, 110, .08);
      }
      .ms-progress-bar {
        width: 100%;
        height: 100%;
        transform: scaleX(0);
        transform-origin: right center;
        background: linear-gradient(90deg, #b8f4d2, #12a875 52%, #178eaa);
        will-change: transform;
      }
      .ms-back-to-top {
        position: fixed;
        inset-inline-end: 20px;
        bottom: 22px;
        z-index: 75;
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        padding: 0;
        border: 1px solid rgba(255,255,255,.82);
        border-radius: 50%;
        color: #fff;
        background: linear-gradient(135deg, #087b55, #13a875 58%, #178eaa);
        box-shadow: 0 9px 24px rgba(12, 105, 74, .22);
        font: 700 23px/1 system-ui, sans-serif;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(8px);
        transition: opacity .2s ease, transform .2s ease, visibility .2s ease, box-shadow .2s ease;
      }
      .ms-back-to-top.is-visible { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0); }
      .ms-back-to-top:hover { box-shadow: 0 12px 28px rgba(12, 105, 74, .30); transform: translateY(-2px); }
      .ms-back-to-top:active { transform: translateY(0) scale(.96); }
      .ms-back-to-top:focus-visible { outline: 3px solid rgba(19,168,117,.42); outline-offset: 3px; }

      .ms-reveal {
        opacity: 0;
        transform: translateY(13px);
        transition: opacity .48s ease, transform .48s cubic-bezier(.2,.75,.25,1);
      }
      .ms-reveal.ms-visible { opacity: 1; transform: translateY(0); }
      @media (hover: hover) and (pointer: fine) {
        .ms-reveal.ms-visible.card,
        .ms-reveal.ms-visible.stat-card,
        .ms-reveal.ms-visible.item-card,
        .ms-reveal.ms-visible.eco-item,
        .ms-reveal.ms-visible.side-nav {
          transition: opacity .48s ease, transform .48s cubic-bezier(.2,.75,.25,1), box-shadow .24s ease, border-color .24s ease;
        }
        .ms-reveal.ms-visible.card:hover,
        .ms-reveal.ms-visible.stat-card:hover,
        .ms-reveal.ms-visible.item-card:hover,
        .ms-reveal.ms-visible.eco-item:hover { transform: translateY(-3px); }
      }
      @media (max-width: 520px) {
        .brand { gap: 8px; }
        .brand-logo { width: 40px; height: 40px; }
        .brand-wordmark { font-size: 1.04rem; }
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
        .ms-reveal, .ms-back-to-top, .ms-progress-bar, .brand, .brand-logo, .brand-wordmark, .card, .btn { transition: none !important; transform: none !important; }
        .ms-reveal { opacity: 1 !important; }
      }
    `;
    document.head.appendChild(style);

    // Keep the progress indicator and the floating control in sync with scroll.
    let scrollFrame = 0;
    function updateScrollUI() {
      scrollFrame = 0;
      const doc = document.documentElement;
      const scrollableHeight = Math.max(0, doc.scrollHeight - window.innerHeight);
      const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
      progressBar.style.transformOrigin = doc.dir === "rtl" ? "right center" : "left center";
      progressBar.style.transform = `scaleX(${progress})`;

      const showControl = window.scrollY > 420;
      backToTop.classList.toggle("is-visible", showControl);
      backToTop.tabIndex = showControl ? 0 : -1;
      backToTop.setAttribute("aria-hidden", showControl ? "false" : "true");
    }

    function requestScrollUpdate() {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    updateScrollUI();

    // Soft entrance for content cards; all content remains available without JS.
    const revealSelector = ".card, .stat-card, .item-card, .eco-item, .side-nav, .hero-logo-card";
    let revealObserver = null;

    function markRevealTargets(root) {
      if (!root || root.nodeType !== 1) return;
      const candidates = [];
      if (root.matches && root.matches(revealSelector)) candidates.push(root);
      if (root.querySelectorAll) candidates.push(...root.querySelectorAll(revealSelector));

      candidates.forEach(function (element) {
        if (element.dataset.msReveal === "done") return;
        element.dataset.msReveal = "done";
        element.classList.add("ms-reveal");
        if (!revealObserver) {
          element.classList.add("ms-visible");
        } else {
          revealObserver.observe(element);
        }
      });
    }

    if (!reduceMotion && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("ms-visible");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    }

    markRevealTargets(document.body);

    // Newly rendered dashboard cards receive the same gentle treatment.
    if ("MutationObserver" in window) {
      const contentObserver = new MutationObserver(function (records) {
        records.forEach(function (record) {
          record.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) markRevealTargets(node);
          });
        });
      });
      contentObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMedicSaveEnhancements, { once: true });
  } else {
    initMedicSaveEnhancements();
  }
})();
