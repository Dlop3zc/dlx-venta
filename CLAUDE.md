# CLAUDE.md — Página web de Punto de Venta DLX

Este archivo es la instrucción completa para crear la página web de ventas de **Punto de Venta DLX**. Léelo entero antes de escribir código y sigue precios, textos y límites tal como están aquí. No inventes funciones, precios ni testimonios. El único negocio que puedes mencionar es el indicado en la sección 6.8: **SOMA ROOFTOP**.

## 1. Objetivo del proyecto

Crear una landing page en español, de una sola página, para vender Punto de Venta DLX a dueños de restaurantes y bares en México.

La página tiene un solo objetivo de conversión: que el visitante pida su prueba gratis por WhatsApp.

- CTA principal en toda la página: **Probar 1 semana gratis por WhatsApp**
- No hay tienda en línea, no hay registro en la página y no hay pago en línea. Todo cierra por WhatsApp.
- Deja el número de WhatsApp como una sola constante editable al inicio del código, con el marcador `TU_NUMERO_WHATSAPP`, para cambiarlo en un solo lugar.

## 2. Qué es el producto

**Punto de Venta DLX** es un sistema de punto de venta hecho por **DLX Soluciones** para restaurantes y bares.

Datos reales del producto que sí puedes afirmar:

- Es multi-negocio: una sola aplicación para todos los clientes y cada negocio ve únicamente sus propios datos.
- Funciona en celular, tablet y computadora, desde el navegador. No hay que instalar nada.
- Meseros y cocina pueden seguir tomando órdenes, mandando comandas y cobrando aunque se vaya el internet; todo se sincroniza al volver la conexión. Cancelar productos y entrar por primera vez sí necesitan internet.
- Acceso con usuario y PIN de 6 dígitos para meseros y cocina, y con correo y contraseña para el dueño.
- El dueño da de alta a su personal, les cambia el PIN o les quita el acceso al momento.
- Incluye menú, mesas, personal, carta pública por código QR y corte de caja.
- Cuentas en mesa y cuentas sin mesa (barra o para llevar).
- Cobro en efectivo y tarjeta, con propina, cuenta dividida entre varias personas y cálculo de cambio.
- Comandas a cocina en tiempo real. La pantalla de cocina muestra cuánto tiempo lleva esperando cada comanda y se marca como lista con un toque.
- Cancelaciones con control: cada cancelación pide un motivo y guarda quién la hizo y a qué hora. El mesero solo puede cancelar lo que cocina todavía no prepara; lo demás solo lo cancela el dueño o encargado.
- Corte de caja con: ventas, propinas, efectivo y tarjeta; cuadre de efectivo (fondo de caja, efectivo contado y diferencia); ventas y propinas por mesero; productos más vendidos; y lista de cancelaciones.
- El cliente final puede ver la carta desde un código QR, sin instalar nada.
- Logo y color de la marca del negocio en el sistema y en la carta.

Lo que el producto **todavía no tiene** y por lo tanto **no debes mencionar como función**:

- Inventario
- Resúmenes automáticos de ventas diarias o semanales (el corte de caja sí existe, ver arriba)
- Instalación como app PWA
- Mover una cuenta de una mesa a otra, o juntar varias mesas en una cuenta
- Verificación por SMS o correo
- Ticket impreso
- Terminal de tarjeta integrada (el cobro con tarjeta se registra en el sistema; la terminal es la del negocio)
- Cobro con CoDi (está en desarrollo; no lo anuncies hasta que se indique en este archivo)

Si una sección de diseño parece pedir alguna de esas funciones, cámbiala por una función real de la lista anterior.

## 3. Público objetivo

- Dueños y encargados de restaurantes, bares, cafeterías y negocios de comida pequeños y medianos en México.
- Muchos visitarán la página desde el celular, dentro de su negocio y con poco tiempo.
- Lenguaje claro, directo y en español de México. Nada de tecnicismos innecesarios.
- Escribe siempre **dueño** con ñ. Revisa toda la ortografía antes de entregar.

## 4. Precios — usa estos datos exactos

El cliente elige una de tres formas de pago. Todos los precios son en pesos mexicanos (MXN). No escribas "más IVA" ni "IVA incluido" hasta que se indique en este archivo.

| Plan | Al inicio | Después |
|---|---|---|
| **Contado** | $15,500 en un solo pago | $1,000 al mes |
| **En partes** | $5,000 de enganche + 3 pagos de $3,500 ($15,500 en total) | $1,000 al mes |
| **Mensual** | Sin pago inicial | $1,900 al mes, con plazo mínimo de 12 meses |

### Todos los planes incluyen

- Instalación y capacitación.
- Carta digital con QR, alimentada del mismo menú.
- Soporte de 8:00 a 22:00.
- Actualización de la carta o menú: el negocio manda los cambios y nosotros los hacemos.
- Mantenimiento de la app y cambios o nuevos requerimientos.
- Una semana de prueba gratis.

Las funciones son las mismas en los tres planes; solo cambia la forma de pago. No inventes límites de mesas o usuarios ni diferencias entre planes.

### Qué cubren los $1,000 al mes (Contado y En partes) — debe quedar claro

La app de cada negocio vive en nuestros servidores, no en un equipo del cliente. Los $1,000 al mes no son solo soporte: son lo que mantiene la app y la carta funcionando, además del soporte, las actualizaciones del menú y el mantenimiento.

- **Contado:** sin plazo mínimo. Se cancela cuando quiera, avisando con 30 días.
- **En partes:** los $1,000 al mes no se pueden cancelar mientras siga pagando las 3 mensualidades de $3,500. Después, igual que Contado: cancelación libre con 30 días de aviso.
- **Mensual:** plazo mínimo de 12 meses.
- Si el mantenimiento se cancela o deja de pagarse, el negocio se suspende: la app y la carta dejan de funcionar. Sus datos no se borran.
- Si quiere volver, se reactiva pagando el mes en curso.
- Si lo pide, le entregamos sus datos (ventas y menú).

Texto sugerido para la página, en tono claro y sin asustar:

> Pagas la app una vez y $1,000 al mes la mantienen funcionando, con soporte y tu menú siempre al día. Lo cancelas cuando quieras avisando con 30 días; tus datos no se borran y te los entregamos si los pides.

### Semana de prueba gratis

- Dura una semana. No escribas "14 días".
- Se configura el negocio real del cliente (su menú, sus mesas y su personal), no una demo.
- Si decide quedarse, se borran las órdenes de prueba y sigue trabajando igual, sin empezar de cero.
- Texto sugerido: "Pruébalo una semana gratis con tu propio menú. Si te quedas, sigues igual sin volver a configurar nada."

### Lo que NO debe aparecer en la página

- Pago anual ni descuentos por pago anual (solo se ofrecen en privado a clientes con tiempo).
- Ofertas de lanzamiento, lugares limitados, temporizadores o urgencia inventada.
- "Sin plazo forzoso": el plan Mensual tiene plazo mínimo de 12 meses.

## 5. Stack y reglas técnicas

- Página estática de carga rápida, lista para subir a Hostinger: HTML, CSS y JavaScript simples, o un único framework ligero si ya existe en el proyecto. No agregues backend.
- Diseño responsive y mobile-first. El botón de WhatsApp debe quedar fijo y visible en celular.
- Una sola página con navegación por anclas: Inicio, Funciones, Cómo funciona, Precios, Clientes, Preguntas frecuentes, Contacto.
- Rendimiento: imágenes optimizadas, sin librerías pesadas, sin videos que se reproduzcan solos.
- Accesibilidad básica: contraste suficiente, textos alternativos en imágenes, botones grandes y tocables en móvil.
- SEO básico en español: título, descripción meta, encabezados en orden y texto pensado para búsquedas como "punto de venta para restaurantes" y "sistema para bares en México".
- Formularios: no crees formulario de registro. Si incluyes un formulario de contacto, debe terminar abriendo WhatsApp con el mensaje prellenado.

Mensaje prellenado de WhatsApp sugerido:

> Hola, quiero mi semana de prueba gratis de Punto de Venta DLX para mi restaurante.

## 6. Estructura de la página y textos base

Usa estos textos como base. Puedes ajustar la redacción para que fluya, pero no cambies precios, condiciones ni funciones.

### 6.1 Hero

- Titular: **El punto de venta de tu restaurante, sin complicaciones**
- Subtítulo: Toma órdenes, manda comandas a cocina en tiempo real y cobra con propinas y cuentas divididas, desde el celular, la tablet o la computadora. Aunque se vaya el internet.
- CTA principal: Probar 1 semana gratis
- CTA secundario: Ver precios
- Nota bajo el CTA: Instalación, capacitación y soporte incluidos · Configuramos tu menú real

### 6.2 Problema

Titular: **¿Sigues anotando las órdenes en papel?**

- Las comandas se pierden o cocina no las entiende.
- Al cobrar, nadie sabe cuánto va de propina ni cómo se divide la cuenta.
- Se cancelan productos y no sabes quién ni por qué.
- No sabes cuánto vendiste hasta que cuentas la caja a mano.

### 6.3 Funciones

Titular: **Todo lo que tu restaurante necesita para operar**

- **Órdenes sin papel:** el mesero toma la orden en el celular y llega a cocina al instante.
- **Cocina en orden:** cada comanda muestra cuánto tiempo lleva esperando y se marca como lista con un toque.
- **Sigue operando sin internet:** meseros y cocina toman órdenes y cobran aunque se caiga la conexión; todo se sincroniza al volver.
- **Mesas bajo control:** ve qué mesas están libres, cuáles tienen cuenta abierta y cuánto llevan.
- **Cobro completo:** efectivo o tarjeta, propinas, cuentas divididas y cálculo de cambio.
- **Cancelaciones con control:** cada cancelación queda registrada con motivo, quién y a qué hora. El mesero no puede cancelar lo que cocina ya preparó.
- **Corte de caja claro:** cuadre de efectivo, ventas y propinas por mesero, productos más vendidos y cancelaciones.
- **Carta por QR:** tus clientes ven el menú desde su celular, sin descargar nada.
- **Tu equipo, tus reglas:** PIN rápido para meseros y cocina; tú das de alta, cambias el PIN o quitas el acceso al momento.
- **Tu marca:** tu logo y tu color en el sistema y en la carta.

### 6.4 Cómo funciona

1. **Te lo dejamos instalado:** configuramos tu menú, tus mesas y tu personal.
2. **Capacitamos a tu equipo:** meseros, cocina y caja, en tu restaurante.
3. **Lo pruebas una semana gratis:** en tu operación real, con tu propio menú. Si te quedas, sigues igual.

### 6.5 Precios

Titular: **Elige cómo pagar**

Muestra las tres formas de pago de la sección 4 en tarjetas comparables (Contado, En partes, Mensual), cada una con "Al inicio" y "Después". No marques ninguna como recomendada a menos que se indique en este archivo. Debajo de las tarjetas, muestra la lista "Todos los planes incluyen" de la sección 4 y esta línea:

> Mismas funciones en los tres planes. Solo eliges cómo pagar.

En la tarjeta Mensual escribe claramente: "Plazo mínimo de 12 meses".

### 6.6 Capacitación y soporte

Titular: **No te dejamos solo con el sistema**

- Instalación y capacitación para todo tu equipo, incluidas.
- ¿Cambiaste un precio o agregaste un platillo? Nosotros actualizamos tu menú y tu carta.
- Soporte de 8:00 a 22:00.
- Mantenimiento de la app y cambios o nuevos requerimientos, incluidos.

### 6.7 Preguntas frecuentes

- **¿Necesito comprar equipo?** No necesariamente. Funciona en los celulares, tablets y computadoras que ya tienes, desde el navegador.
- **¿Qué pasa si se va el internet?** Sigues trabajando. Meseros y cocina toman órdenes, mandan comandas y cobran sin conexión, y todo se sincroniza cuando vuelve. Solo cancelar productos necesita internet.
- **¿Qué diferencia hay entre los planes?** Ninguna en funciones. Solo cambia la forma de pago: contado, en partes o mensual.
- **¿Hay plazo forzoso?** En Contado no: cancelas el mantenimiento cuando quieras, avisando con 30 días. En En partes, el mantenimiento corre junto con tus 3 pagos y después lo cancelas igual que en Contado. En Mensual, el plazo mínimo es de 12 meses.
- **¿Para qué son los $1,000 al mes si ya pagué la app?** Mantienen tu app y tu carta funcionando en nuestros servidores, e incluyen soporte, actualizaciones de tu menú y mantenimiento.
- **¿Qué pasa si cancelo?** Tu app y tu carta dejan de funcionar, pero tus datos no se borran. Si los pides, te entregamos tus ventas y tu menú. Si quieres volver, se reactiva pagando el mes en curso.
- **¿La capacitación tiene costo extra?** No. Instalación, capacitación y soporte ya van incluidos.
- **¿Quién actualiza mi menú?** Nosotros, sin costo extra. Solo mándanos los cambios por WhatsApp.
- **¿Cómo funciona la prueba?** Configuramos tu negocio con tu menú real y lo usas una semana gratis. Si te quedas, borramos las órdenes de prueba y sigues igual.
- **¿Cómo empiezo?** Pide tu semana de prueba por WhatsApp.

No agregues preguntas sobre inventario, pago anual ni funciones que el producto todavía no tiene.

### 6.8 Clientes — operación real

Titular: **Probado en operación real**

Muestra en esta sección, como prueba social real:

- **SOMA ROOFTOP**

Reglas para esta sección:

- Menciona únicamente a SOMA ROOFTOP y solo cuando Daniel confirme que tiene su permiso para publicar el nombre. Mientras no lo confirme, deja la sección lista pero oculta (comentada en el código).
- Preséntalo con su nombre en texto, en una tarjeta o banda simple: "SOMA ROOFTOP — probó Punto de Venta DLX en su operación". No digas que es cliente actual ni que "confía" en el producto.
- No inventes testimonio, cita textual, calificación, logo, foto, cifra de ventas, ahorro, ni resultado que no esté en este archivo. Si no tienes el logo, usa solo el nombre en texto, sin crear un logo falso.
- No agregues otros nombres de negocios ni listas de clientes.
- Si en el futuro Daniel entrega una cita textual autorizada de SOMA ROOFTOP, agrégala tal cual, sin reescribirla como si fuera otra cosa.

### 6.9 CTA final y pie de página

- Titular final: **Prueba Punto de Venta DLX una semana gratis en tu restaurante**
- Botón: Quiero mi semana gratis por WhatsApp
- Pie: Punto de Venta DLX · Un producto de DLX Soluciones · México

No inventes testimonios, logos de clientes, cifras de ventas ni calificaciones. La única prueba social autorizada es SOMA ROOFTOP, según la sección 6.8, presentado solo con su nombre y sin testimonio ni resultados inventados.

## 7. Diseño

- Estilo limpio, moderno y profesional, pensado para un dueño de restaurante, no para programadores.
- Un color principal fuerte para botones y acentos, fondo claro y texto oscuro de alto contraste. Si el negocio ya tiene color de marca en el proyecto, úsalo; si no, elige uno solo y sé consistente.
- Tipografía grande y legible en móvil, botones amplios y mucho espacio entre secciones.
- Fotos o ilustraciones de restaurantes, mesas, meseros y cocina. Nada de imágenes genéricas de oficinas.
- Evita animaciones pesadas, ventanas emergentes y cualquier elemento que tape el botón de WhatsApp.

## 8. Entrega y verificación

Antes de dar la página por terminada, verifica:

- [ ] Todos los precios coinciden exactamente con la sección 4: Contado $15,500 + $1,000/mes; En partes $5,000 + 3 × $3,500 + $1,000/mes; Mensual $1,900/mes con plazo mínimo de 12 meses.
- [ ] La prueba dice "una semana" en toda la página; no aparece "14 días".
- [ ] No aparecen pago anual, ofertas de lanzamiento, lugares limitados ni "sin plazo forzoso".
- [ ] Dice claramente qué incluyen todos los planes (sección 4) y el horario de soporte de 8:00 a 22:00.
- [ ] Los tres planes tienen las mismas funciones; no hay límites ni diferencias inventadas.
- [ ] Queda claro que los $1,000 al mes mantienen la app funcionando, que al cancelar se suspende la app y la carta, que los datos no se borran y las reglas de cancelación de cada plan (sección 4).
- [ ] No aparece ninguna función de la lista de "todavía no tiene", incluido CoDi.
- [ ] La promesa de funcionar sin internet aclara que cancelar productos sí necesita conexión.
- [ ] Ortografía revisada, en especial la palabra **dueño**.
- [ ] Todos los botones de CTA abren WhatsApp con el mensaje prellenado.
- [ ] La página se ve bien en celular y el botón de WhatsApp siempre está visible.
- [ ] La sección de clientes queda oculta hasta que Daniel confirme el permiso de SOMA ROOFTOP, y menciona únicamente a SOMA ROOFTOP, sin testimonio, logo, foto ni resultados inventados.
- [ ] No hay otros testimonios, logos ni cifras inventadas.

Entrega el código completo y listo para subir, junto con una nota breve de qué archivos creaste y dónde se cambia el número de WhatsApp.
