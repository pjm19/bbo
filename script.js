/* =========================================================
   BMO.com Clone — script.js
   ========================================================= */

(function () {
  "use strict";

  /* ── Utility ── */
  function $(id) {
    return document.getElementById(id);
  }
  function $$(sel, ctx) {
    return (ctx || document).querySelectorAll(sel);
  }

  /* ───────────────────────────────────────
     STICKY HEADER SHADOW
  ─────────────────────────────────────── */
  var header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener(
      "scroll",
      function () {
        header.classList.toggle("scrolled", window.scrollY > 8);
      },
      { passive: true },
    );
  }

  /* ───────────────────────────────────────
     MEGA MENU (desktop)
  ─────────────────────────────────────── */
  var navItems = $$(".nav-item");
  var openItem = null;

  function closeAll() {
    navItems.forEach(function (item) {
      item.classList.remove("is-open");
      var btn = item.querySelector(".nav-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    openItem = null;
  }

  navItems.forEach(function (item) {
    var btn = item.querySelector(".nav-btn");
    if (!btn) return;

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = item.classList.contains("is-open");
      closeAll();
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        openItem = item;
      }
    });

    /* Close on mouseLeave with small delay */
    var leaveTimer;
    item.addEventListener("mouseleave", function () {
      leaveTimer = setTimeout(function () {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        if (openItem === item) openItem = null;
      }, 200);
    });
    item.addEventListener("mouseenter", function () {
      clearTimeout(leaveTimer);
    });

    /* Open on hover (desktop feel) */
    btn.addEventListener("mouseenter", function () {
      if (window.innerWidth >= 900) {
        closeAll();
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        openItem = item;
      }
    });
  });

  document.addEventListener("click", function () {
    closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  /* ───────────────────────────────────────
     SIGN-IN DROPDOWN
  ─────────────────────────────────────── */
  var signinToggle = $("signinToggle");
  var signinMenu = $("signinMenu");

  if (signinToggle && signinMenu) {
    signinToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = signinMenu.classList.toggle("is-open");
      signinToggle.setAttribute("aria-expanded", String(open));
      signinMenu.setAttribute("aria-hidden", String(!open));
    });

    document.addEventListener("click", function (e) {
      if (!signinToggle.contains(e.target) && !signinMenu.contains(e.target)) {
        signinMenu.classList.remove("is-open");
        signinToggle.setAttribute("aria-expanded", "false");
        signinMenu.setAttribute("aria-hidden", "true");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        signinMenu.classList.remove("is-open");
        signinToggle.setAttribute("aria-expanded", "false");
        signinMenu.setAttribute("aria-hidden", "true");
      }
    });
  }

  /* ───────────────────────────────────────
     MOBILE MENU
  ─────────────────────────────────────── */
  var menuToggle = $("menuToggle");
  var mobileMenu = $("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    /* Close mobile menu on link click */
    $$(".mobile-nav__link, .mobile-nav__signin-btn", mobileMenu).forEach(
      function (link) {
        link.addEventListener("click", function () {
          mobileMenu.classList.remove("is-open");
          menuToggle.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
          mobileMenu.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        });
      },
    );
  }

  /* ───────────────────────────────────────
     SEARCH OVERLAY
  ─────────────────────────────────────── */
  var searchBtn = document.querySelector(".btn-search");
  var searchOverlay = $("searchOverlay");
  var searchClose = $("searchClose");
  var searchInput = $("searchInput");

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener("click", function () {
      searchOverlay.classList.add("is-open");
      searchOverlay.setAttribute("aria-hidden", "false");
      if (searchInput)
        setTimeout(function () {
          searchInput.focus();
        }, 80);
      document.body.style.overflow = "hidden";
    });

    function closeSearch() {
      searchOverlay.classList.remove("is-open");
      searchOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (searchInput) searchInput.value = "";
    }

    if (searchClose) searchClose.addEventListener("click", closeSearch);
    searchOverlay.addEventListener("click", function (e) {
      if (e.target === searchOverlay) closeSearch();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchOverlay.classList.contains("is-open"))
        closeSearch();
    });
  }

  /* ───────────────────────────────────────
     HERO CAROUSEL
  ─────────────────────────────────────── */
  var slides = $$(".hero__slide");
  var dots = $$(".hero__dot");
  var prevBtn = $("heroPrev");
  var nextBtn = $("heroNext");
  var current = 0;
  var total = slides.length;
  var autoTimer = null;
  var AUTO_INTERVAL = 6000;

  function goTo(idx) {
    slides[current].classList.remove("hero__slide--active");
    slides[current].setAttribute("aria-hidden", "true");
    dots[current].classList.remove("hero__dot--active");
    dots[current].setAttribute("aria-selected", "false");
    current = (idx + total) % total;
    slides[current].classList.add("hero__slide--active");
    slides[current].setAttribute("aria-hidden", "false");
    dots[current].classList.add("hero__dot--active");
    dots[current].setAttribute("aria-selected", "true");
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, AUTO_INTERVAL);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  if (total > 0) {
    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        next();
        startAuto();
      });
    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        prev();
        startAuto();
      });

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        goTo(i);
        startAuto();
      });
    });

    /* Pause on hover */
    var heroEl = document.querySelector(".hero");
    if (heroEl) {
      heroEl.addEventListener("mouseenter", stopAuto);
      heroEl.addEventListener("mouseleave", startAuto);
    }

    /* Touch swipe */
    var touchStartX = 0;
    document.querySelector(".hero__slides").addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    document.querySelector(".hero__slides").addEventListener(
      "touchend",
      function (e) {
        var diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          diff > 0 ? next() : prev();
          startAuto();
        }
      },
      { passive: true },
    );

    startAuto();
  }

  /* ───────────────────────────────────────
     ALERT BANNER DISMISS
  ─────────────────────────────────────── */
  var alertClose = $("alertClose");
  var alertBanner = $("alertBanner");

  if (alertClose && alertBanner) {
    alertClose.addEventListener("click", function () {
      alertBanner.style.display = "none";
    });
  }

  /* ───────────────────────────────────────
     QUICK LINKS — active on scroll
  ─────────────────────────────────────── */
  var sections = $$("section[id]");
  var quickLinks = $$(".quicklink");

  function updateQuickLinks() {
    var scrollY = window.scrollY + 120;
    var activeId = "";
    sections.forEach(function (sec) {
      if (scrollY >= sec.offsetTop) activeId = sec.id;
    });
    quickLinks.forEach(function (ql) {
      var href = ql.getAttribute("href");
      ql.classList.toggle("quicklink--active", href === "#" + activeId);
    });
  }

  window.addEventListener("scroll", updateQuickLinks, { passive: true });
  updateQuickLinks();

  /* ───────────────────────────────────────
     CREDIT CARD TABS
  ─────────────────────────────────────── */
  var ccTabs = $$(".cc-tab");
  ccTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      ccTabs.forEach(function (t) {
        t.classList.remove("cc-tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("cc-tab--active");
      tab.setAttribute("aria-selected", "true");

      var filter = tab.getAttribute("data-tab");
      $$(".product-card--cc").forEach(function (card) {
        var cats = (card.getAttribute("data-categories") || "all").split(" ");
        var show = filter === "all" || cats.includes(filter);
        card.style.display = show ? "" : "none";
      });
    });
  });

  /* ───────────────────────────────────────
     LEARN TABS
  ─────────────────────────────────────── */
  var learnTabs = $$(".learn-tab");
  learnTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      learnTabs.forEach(function (t) {
        t.classList.remove("learn-tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("learn-tab--active");
      tab.setAttribute("aria-selected", "true");

      var filter = tab.getAttribute("data-learn");
      $$(".learn-card").forEach(function (card) {
        var topic = card.getAttribute("data-topic") || "";
        var show = filter === "all" || topic === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });

  /* ───────────────────────────────────────
     SCROLL-TRIGGERED FADE-IN
  ─────────────────────────────────────── */
  var fadeTargets = $$(
    ".product-card, .info-card, .learn-card, .offer-tile, .loan-tile, .invest-account-tile",
  );

  fadeTargets.forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition = "opacity .4s ease, transform .4s ease";
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
  );

  fadeTargets.forEach(function (el) {
    observer.observe(el);
  });

  /* ───────────────────────────────────────
     FIND TODAY TABS
  ─────────────────────────────────────── */
  var findTabs = $$(".find-today__tab");
  findTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      findTabs.forEach(function (t) {
        t.classList.remove("find-today__tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("find-today__tab--active");
      tab.setAttribute("aria-selected", "true");

      var target = tab.getAttribute("data-tab");
      $$(".find-today__panel").forEach(function (panel) {
        panel.classList.add("find-today__panel--hidden");
      });
      var active = document.getElementById("panel-" + target);
      if (active) active.classList.remove("find-today__panel--hidden");
    });
  });

  /* ───────────────────────────────────────
     SMOOTH SCROLL for in-page anchors
  ─────────────────────────────────────── */
  $$('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var hash = anchor.getAttribute("href");
      if (hash === "#") return;
      var target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        var offset = 120;
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });
})();
