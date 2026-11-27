/* ==========================================================================
   whatsapp-widget.js · Botón flotante con menú de servicios
   Cada opción abre WhatsApp con un mensaje predefinido (ver config.js).
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.ATALAYA;
  var root = document.querySelector("[data-wa-widget]");
  if (!root) return;

  var fab = root.querySelector(".wa__fab");
  var panel = root.querySelector(".wa__panel");
  var STORAGE_KEY = "atalaya-wa-opened";

  // Sin JS, el botón es un enlace directo a WhatsApp; con JS abre el panel.
  fab.setAttribute("href", cfg.waLink(cfg.messages.general));

  try {
    if (localStorage.getItem(STORAGE_KEY)) root.classList.add("was-opened");
  } catch (e) { /* almacenamiento no disponible */ }

  function setOpen(open) {
    root.classList.toggle("is-open", open);
    fab.setAttribute("aria-expanded", String(open));
    fab.setAttribute("aria-label", open ? "Cerrar chat de WhatsApp" : "Abrir chat de WhatsApp");
    panel.setAttribute("aria-hidden", String(!open));
    if (open) {
      root.classList.add("was-opened");
      try { localStorage.setItem(STORAGE_KEY, "1"); } catch (e) { /* noop */ }
      var first = panel.querySelector(".wa__option");
      if (first) first.focus({ preventScroll: true });
    }
  }

  fab.addEventListener("click", function (e) {
    e.preventDefault();
    setOpen(!root.classList.contains("is-open"));
  });

  panel.addEventListener("click", function (e) {
    var opt = e.target.closest("[data-wa-option]");
    if (!opt) return;
    var key = opt.getAttribute("data-wa-option");
    window.open(cfg.waLink(cfg.messages[key] || cfg.messages.general), "_blank", "noopener");
    setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("is-open")) {
      setOpen(false);
      fab.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (root.classList.contains("is-open") && !root.contains(e.target)) setOpen(false);
  });
})();
