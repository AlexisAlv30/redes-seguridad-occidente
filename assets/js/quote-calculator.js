/* ==========================================================================
   quote-calculator.js · Selector de necesidades → mensaje de WhatsApp
   No calcula precios: arma una solicitud clara para que el equipo responda
   con una cotización exacta.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.ATALAYA;
  var form = document.getElementById("quote-form");
  if (!form) return;

  var range = form.querySelector("#q-cameras");
  var rangeOut = form.querySelector("[data-range-output]");
  var summary = form.querySelector("[data-quote-summary]");

  var LABELS = {
    segment: { hogar: "mi hogar", negocio: "mi negocio", industria: "una bodega / industria" },
    tech: { cableada: "cableadas (UTP)", wifi: "Wi-Fi inalámbricas", asesoria: "según recomendación técnica" }
  };
  // Cantidad sugerida de cámaras al elegir un tipo de propiedad
  var DEFAULT_CAMERAS = { hogar: 4, negocio: 8, industria: 16 };

  function value(name) {
    var el = form.querySelector("[name='" + name + "']:checked");
    return el ? el.value : "";
  }

  function extras() {
    return Array.prototype.slice
      .call(form.querySelectorAll("[name='extras']:checked"))
      .map(function (el) { return el.getAttribute("data-label") || el.value; });
  }

  function updateRange() {
    var min = +range.min, max = +range.max, v = +range.value;
    var pct = ((v - min) / (max - min)) * 100;
    range.style.setProperty("--fill", pct + "%");
    rangeOut.textContent = v >= max ? max + "+" : String(v);
  }

  function buildMessage() {
    var seg = value("segment");
    var tech = value("tech");
    var cams = +range.value >= +range.max ? range.max + " o más" : range.value;
    var ex = extras();
    var town = form.querySelector("#q-town").value;
    var name = form.querySelector("#q-name").value.trim();

    var lines = ["Hola Atalaya, quiero una cotización."];
    if (name) lines.push("Mi nombre es " + name + ".");
    lines.push("• Quiero proteger: " + (LABELS.segment[seg] || "—"));
    lines.push("• Cámaras aproximadas: " + cams + " (" + (LABELS.tech[tech] || "—") + ")");
    if (ex.length) lines.push("• Además necesito: " + ex.join(", "));
    if (town) lines.push("• Ubicación: " + town);
    lines.push("¿Podemos agendar una visita técnica?");
    return lines.join("\n");
  }

  function renderSummary() {
    var seg = value("segment");
    var cams = rangeOut.textContent;
    var ex = extras();
    var town = form.querySelector("#q-town").value;
    summary.innerHTML =
      "Solicitud para <strong>" + (LABELS.segment[seg] || "tu propiedad") + "</strong> con " +
      "<strong>" + cams + " cámara" + (cams === "1" ? "" : "s") + "</strong>" +
      (ex.length ? " + <strong>" + ex.length + " servicio" + (ex.length > 1 ? "s" : "") + " adicional" + (ex.length > 1 ? "es" : "") + "</strong>" : "") +
      (town ? " en <strong>" + escapeHtml(town) + "</strong>" : "") + ".";
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  form.addEventListener("input", function (e) {
    if (e.target === range) updateRange();
    renderSummary();
  });

  form.addEventListener("change", function (e) {
    if (e.target.name === "segment" && DEFAULT_CAMERAS[e.target.value]) {
      range.value = DEFAULT_CAMERAS[e.target.value];
      updateRange();
    }
    renderSummary();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    window.open(cfg.waLink(buildMessage()), "_blank", "noopener");
  });

  /* Botones externos (p. ej. tarjetas de #soluciones) que preseleccionan un segmento:
     <a href="#cotizar" data-segment="negocio"> */
  document.querySelectorAll("[data-segment]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = form.querySelector("[name='segment'][value='" + btn.getAttribute("data-segment") + "']");
      if (input) {
        input.checked = true;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  });

  updateRange();
  renderSummary();
})();
