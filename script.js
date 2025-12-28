/* =========================================================
   SPA ROUTER + UI CONTROLLER
   Author: fouadofficial5
========================================================= */

(() => {
  "use strict";

  /* ---------------------------
     CONFIG
  ---------------------------- */
  const VIEW_PREFIX = "view-";
  const STORAGE_KEY = "last_view";
  const DEFAULT_VIEW = "home";

  /* ---------------------------
     SELECTORS
  ---------------------------- */
  const views = document.querySelectorAll(".view");
  const navButtons = document.querySelectorAll("[data-go]");
  const printButtons = document.querySelectorAll('[data-action="print"]');

  const crumbMain = document.getElementById("crumb-main");
  const crumbSub = document.getElementById("crumb-sub");
  const yearEl = document.getElementById("year");

  /* ---------------------------
     UTILS
  ---------------------------- */
  const qs = (s, p = document) => p.querySelector(s);
  const qsa = (s, p = document) => [...p.querySelectorAll(s)];

  const capitalize = (s) =>
    s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

  const normalize = (id) =>
    id.replace(/^lesson-/, "").replace(/-/g, " ");

  /* ---------------------------
     VIEW HANDLING
  ---------------------------- */
  function hideAllViews() {
    views.forEach((v) => v.classList.remove("is-active"));
  }

  function showView(name, pushState = true) {
    const targetId = VIEW_PREFIX + name;
    const target = qs("#" + targetId);

    if (!target) {
      console.warn("View not found:", targetId);
      return;
    }

    hideAllViews();
    target.classList.add("is-active");

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Update breadcrumb
    updateBreadcrumb(name);

    // Save last view
    localStorage.setItem(STORAGE_KEY, name);

    // Update URL hash (SPA style)
    if (pushState) {
      history.pushState({ view: name }, "", "#" + name);
    }
  }

  /* ---------------------------
     BREADCRUMB
  ---------------------------- */
  function updateBreadcrumb(viewName) {
    if (!crumbMain || !crumbSub) return;

    // Main level
    crumbMain.textContent = "الرئيسية";

    if (viewName === "home") {
      crumbSub.textContent = "اختيار المادة";
      return;
    }

    if (viewName === "history") {
      crumbSub.textContent = "التاريخ";
      return;
    }

    if (viewName === "geography") {
      crumbSub.textContent = "الجغرافيا";
      return;
    }

    if (viewName.startsWith("lesson-")) {
      const lesson = normalize(viewName);
      crumbSub.textContent = "الدرس: " + lesson;
      return;
    }

    crumbSub.textContent = capitalize(viewName);
  }

  /* ---------------------------
     NAVIGATION EVENTS
  ---------------------------- */
  function bindNavigation() {
    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.go;
        if (!target) return;
        showView(target);
      });
    });
  }

  /* ---------------------------
     PRINT
  ---------------------------- */
  function bindPrint() {
    printButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.print();
      });
    });
  }

  /* ---------------------------
     KEYBOARD SHORTCUTS
     H = Home
     T = History
     G = Geography
     P = Print (if inside lesson)
  ---------------------------- */
  function bindKeyboard() {
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      switch (e.key.toLowerCase()) {
        case "h":
          showView("home");
          break;
        case "t":
          showView("history");
          break;
        case "g":
          showView("geography");
          break;
        case "p":
          // Print only if a lesson is active
          const activeLesson = qs(".view.is-active .lesson");
          if (activeLesson) window.print();
          break;
      }
    });
  }

  /* ---------------------------
     BACK / FORWARD (Browser)
  ---------------------------- */
  function bindPopState() {
    window.addEventListener("popstate", (e) => {
      const view = e.state?.view || location.hash.replace("#", "") || DEFAULT_VIEW;
      showView(view, false);
    });
  }

  /* ---------------------------
     INITIAL LOAD
  ---------------------------- */
  function initialLoad() {
    // Footer year
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Priority: URL hash > localStorage > default
    const hashView = location.hash.replace("#", "");
    const savedView = localStorage.getItem(STORAGE_KEY);

    const startView = hashView || savedView || DEFAULT_VIEW;
    showView(startView, false);
  }

  /* ---------------------------
     ANIMATION ENHANCEMENTS
  ---------------------------- */
  function enhanceCards() {
    qsa(".card-click").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-6px) scale(1.01)";
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------------------------
     INIT
  ---------------------------- */
  function init() {
    bindNavigation();
    bindPrint();
    bindKeyboard();
    bindPopState();
    enhanceCards();
    initialLoad();
  }

  // Run
  document.addEventListener("DOMContentLoaded", init);
})();
