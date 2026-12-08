/* ==========================================================
   DLX Soluciones — lógica de la página
   ========================================================== */

/* ▼▼▼ CAMBIA AQUÍ EL NÚMERO DE WHATSAPP (marcador original: TU_NUMERO_WHATSAPP) ▼▼▼
   Formato: código de país + número, solo dígitos, sin "+", espacios ni guiones.
   Ejemplo para México: "5213312345678" o "523312345678". */
const WHATSAPP_NUMERO = "525654432608";
/* ▲▲▲ CAMBIA AQUÍ EL NÚMERO DE WHATSAPP ▲▲▲ */

/* Mensajes prellenados (CLAUDE.md, sección 7) */
const MENSAJES = {
  prueba: "Hola, quiero mi prueba gratis de 1 semana de Punto de Venta DLX para mi restaurante.",
  cotizacion: "Hola, quiero platicar de lo que necesita mi negocio. ¿Me pueden cotizar una solución a la medida?"
};

const numeroLimpio = String(WHATSAPP_NUMERO).replace(/\D/g, "");
if (!numeroLimpio) {
  console.warn("Falta configurar WHATSAPP_NUMERO en js/main.js");
}

function enlaceWhatsApp(mensaje) {
  return "https://wa.me/" + numeroLimpio + "?text=" + encodeURIComponent(mensaje);
}

/* Botones con data-whatsapp="prueba" o data-whatsapp="cotizacion" */
document.querySelectorAll("[data-whatsapp]").forEach(function (boton) {
  const tipo = boton.getAttribute("data-whatsapp") === "prueba" ? "prueba" : "cotizacion";
  const plan = boton.getAttribute("data-plan");
  const mensaje = plan ? MENSAJES[tipo] + " Me interesa el plan " + plan + "." : MENSAJES[tipo];
  boton.setAttribute("href", enlaceWhatsApp(mensaje));
  boton.setAttribute("target", "_blank");
  boton.setAttribute("rel", "noopener");
});

/* Formulario de contacto: arma el mensaje y abre WhatsApp (no envía datos a ningún servidor) */
const formulario = document.getElementById("form-contacto");
if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const elegido = formulario.querySelector('input[name="interes"]:checked');
    const tipo = elegido && elegido.value === "cotizacion" ? "cotizacion" : "prueba";
    const nombre = formulario.nombre.value.trim();
    const negocio = formulario.negocio.value.trim();
    const ciudad = formulario.ciudad.value.trim();

    let mensaje = MENSAJES[tipo];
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
