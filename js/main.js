/* ==========================================================
   Punto de Venta DLX — lógica de la página
   ========================================================== */

/* ▼▼▼ CAMBIA AQUÍ EL NÚMERO DE WHATSAPP ▼▼▼
   Formato: código de país + número, solo dígitos, sin "+", espacios ni guiones.
   Ejemplo para México: "5213312345678" o "523312345678". */
const WHATSAPP_NUMERO = "525579528734";
/* ▲▲▲ CAMBIA AQUÍ EL NÚMERO DE WHATSAPP ▲▲▲ */

const MENSAJE_BASE =
  "Hola, quiero mi prueba gratis de 14 días de Punto de Venta DLX para mi restaurante.";

const numeroLimpio = String(WHATSAPP_NUMERO).replace(/\D/g, "");
if (!numeroLimpio) {
  console.warn("Falta configurar WHATSAPP_NUMERO en js/main.js");
}

function enlaceWhatsApp(mensaje) {
  const numero = numeroLimpio;
  return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
}

/* Todos los botones con data-whatsapp abren WhatsApp con el mensaje prellenado */
document.querySelectorAll("[data-whatsapp]").forEach(function (boton) {
  const plan = boton.getAttribute("data-plan");
  const mensaje = plan ? MENSAJE_BASE + " Me interesa el plan " + plan + "." : MENSAJE_BASE;
  boton.setAttribute("href", enlaceWhatsApp(mensaje));
  boton.setAttribute("target", "_blank");
  boton.setAttribute("rel", "noopener");
});

/* Formulario de contacto: arma el mensaje y abre WhatsApp (no envía datos a ningún servidor) */
const formulario = document.getElementById("form-contacto");
if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nombre = formulario.nombre.value.trim();
    const negocio = formulario.negocio.value.trim();
    const ciudad = formulario.ciudad.value.trim();

    let mensaje = MENSAJE_BASE;
    const datos = [];
    if (nombre) datos.push("Mi nombre es " + nombre + ".");
    if (negocio) datos.push("Mi negocio se llama " + negocio + ".");
    if (ciudad) datos.push("Estamos en " + ciudad + ".");
    if (datos.length) mensaje += " " + datos.join(" ");

    window.open(enlaceWhatsApp(mensaje), "_blank", "noopener");
  });
}

/* Menú en celular */
const botonMenu = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu-principal");
if (botonMenu && menu) {
  function cerrarMenu() {
    menu.classList.remove("is-open");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.querySelector(".sr-only").textContent = "Abrir menú";
  }
  botonMenu.addEventListener("click", function () {
    const abierto = menu.classList.toggle("is-open");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.querySelector(".sr-only").textContent = abierto ? "Cerrar menú" : "Abrir menú";
  });
  menu.querySelectorAll("a").forEach(function (enlace) {
    enlace.addEventListener("click", cerrarMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") cerrarMenu();
  });
}
