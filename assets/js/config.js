/* ==========================================================================
   ATALAYA · Configuración central del sitio
   Edita aquí el número, el correo y los mensajes predefinidos de WhatsApp.
   (Se usan scripts clásicos, no ES modules, para que el sitio funcione
   también al abrir index.html directamente desde el disco.)
   ========================================================================== */
window.ATALAYA = {
  brand: "Atalaya Seguridad & Redes",
  phone: "50256311780",          // Formato internacional sin "+" ni espacios
  phoneDisplay: "+502 5631-1780",
  email: "redesyseguridad.occidente@gmail.com",

  // Mensajes predefinidos por servicio (clave = data-service en el HTML)
  messages: {
    general:   "Hola Atalaya, quisiera cotizar un servicio de instalación.",
    camaras:   "Hola Atalaya, me interesa la instalación de cámaras de seguridad.",
    dvr:       "Hola Atalaya, necesito instalar o configurar un grabador DVR/NVR.",
    wifi:      "Hola Atalaya, quiero mejorar la cobertura Wi-Fi (routers / repetidores).",
    camaraswifi: "Hola Atalaya, me interesan cámaras Wi-Fi inalámbricas.",
    timbre:    "Hola Atalaya, quiero instalar un timbre inteligente / videoportero.",
    tv:        "Hola Atalaya, necesito instalar un soporte para TV.",
    web:       "Hola Atalaya, me interesa el diseño de una página web para mi negocio.",
    hogar:     "Hola Atalaya, quiero proteger mi hogar con un sistema de cámaras.",
    negocio:   "Hola Atalaya, quiero un sistema de seguridad para mi negocio.",
    industria: "Hola Atalaya, necesito una solución de seguridad y red para bodega / industria.",
    visita:    "Hola Atalaya, quisiera agendar una visita técnica."
  }
};

/** Construye un enlace wa.me con el mensaje codificado. */
window.ATALAYA.waLink = function (text) {
  var msg = text || window.ATALAYA.messages.general;
  return "https://wa.me/" + window.ATALAYA.phone + "?text=" + encodeURIComponent(msg);
};
