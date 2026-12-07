(function () {
  var toggle = document.querySelector(".nav-check");
  var label = document.querySelector(".nav-toggle");
  var panel = document.querySelector(".nav-panel");

  function syncMenu() {
    var open = !!(toggle && toggle.checked);
    if (label) label.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle) {
    toggle.addEventListener("change", syncMenu);
    syncMenu();
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.checked) {
        toggle.checked = false;
        syncMenu();
        if (label) label.focus();
      }
    });
  }

  if (panel) {
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (!toggle) return;
        toggle.checked = false;
        syncMenu();
      });
    });
  }

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var calendlyReady = false;
  function ensureCalendly() {
    if (calendlyReady) return;
    calendlyReady = true;
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(css);
    var script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }

  document.querySelectorAll("[data-calendly]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (window.Calendly) {
        event.preventDefault();
        window.Calendly.initPopupWidget({ url: link.href });
        return;
      }
      ensureCalendly();
    });
  });

  if ("requestIdleCallback" in window) {
    requestIdleCallback(ensureCalendly);
  } else {
    window.addEventListener("load", ensureCalendly);
  }
})();
