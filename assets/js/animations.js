/* ==========================================================================
   animations.js · Reveal on scroll, contadores animados y marquee de marcas
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");

  // Retraso escalonado para hijos de contenedores [data-reveal-stagger]
  document.querySelectorAll("[data-reveal-stagger]").forEach(function (group) {
    var step = parseInt(group.getAttribute("data-reveal-stagger"), 10) || 90;
    group.querySelectorAll("[data-reveal]").forEach(function (el, i) {
      el.style.setProperty("--reveal-delay", i * step + "ms");
    });
  });

  if (!hasIO || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- Contadores animados ---------- */
  function formatNumber(n) {
    return n.toLocaleString("es-GT");
  }

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = prefix + formatNumber(target) + suffix;
      return;
    }
    var duration = 1800;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      el.textContent = prefix + formatNumber(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll("[data-count]");
  if (!hasIO) {
    counters.forEach(animateCounter);
  } else {
    var countIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ---------- Marquee de marcas (duplica logos para bucle infinito) ---------- */
  if (!reduceMotion) {
    document.querySelectorAll("[data-marquee]").forEach(function (marquee) {
      var track = marquee.querySelector(".marquee__track");
      if (!track) return;
      Array.prototype.slice.call(track.children).forEach(function (child) {
        var clone = child.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img").forEach(function (img) { img.alt = ""; });
        track.appendChild(clone);
      });
      marquee.classList.add("is-ready");
    });
  }
})();
