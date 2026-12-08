# CLAUDE.md — Página web de Punto de Venta DLX

Este archivo es la instrucción completa para crear la página web de ventas de **Punto de Venta DLX**. Léelo entero antes de escribir código y sigue precios, textos y límites tal como están aquí. No inventes funciones, precios ni testimonios. El único cliente que puedes mencionar es el cliente real indicado en la sección 6.8: **SOMA ROOFTOP**.

## 1. Objetivo del proyecto

Crear una landing page en español, de una sola página, para vender Punto de Venta DLX a dueños de restaurantes y bares en México.

La página tiene un solo objetivo de conversión: que el visitante pida su prueba gratis por WhatsApp.

- CTA principal en toda la página: **Probar 14 días gratis por WhatsApp**
- No hay tienda en línea, no hay registro en la página y no hay pago en línea. Todo cierra por WhatsApp.
- Deja el número de WhatsApp como una sola constante editable al inicio del código, con el marcador `TU_NUMERO_WHATSAPP`, para cambiarlo en un solo lugar.

## 2. Qué es el producto

**Punto de Venta DLX** es un sistema de punto de venta hecho por **DLX Soluciones** para restaurantes y bares.

Datos reales del producto que sí puedes afirmar:

- Es multi-negocio: una sola aplicación para todos los clientes y cada negocio ve únicamente sus propios datos.
- Funciona en celular, tablet y computadora.
- Funciona sin internet para meseros y cocina, y se sincroniza al volver la conexión.
- Acceso por PIN para meseros y cocina, y por correo para el dueño.
- Incluye menú, mesas, personal, carta pública por código QR y cortes de caja.
- Maneja órdenes y pagos con propinas y división de cuentas.
- Envía comandas a cocina en tiempo real.
- El cliente final puede ver la carta desde un código QR, sin instalar nada.

Lo que el producto **todavía no tiene** y por lo tanto **no debes mencionar como función**:

- Inventario
- Resúmenes automáticos de ventas diarias o semanales
- Instalación como app PWA
- Mover una cuenta de una mesa a otra
- Verificación por SMS o correo

Si una sección de diseño parece pedir alguna de esas funciones, cámbiala por una función real de la lista anterior.

## 3. Público objetivo

- Dueños y encargados de restaurantes, bares, cafeterías y negocios de comida pequeños y medianos en México.
- Muchos visitarán la página desde el celular, dentro de su negocio y con poco tiempo.
- Lenguaje claro, directo y en español de México. Nada de tecnicismos innecesarios.
- Escribe siempre **dueño** con ñ. Revisa toda la ortografía antes de entregar.

## 4. Precios y oferta — usa estos datos exactos

### Planes

| Plan | Precio | Incluye |
|---|---|---|
| Esencial | $499 MXN / mes | Hasta 10 mesas |
| Completo | $899 MXN / mes | Mesas y usuarios ilimitados, logo y color de tu marca, soporte prioritario |

- Instalación normal: **$1,499 MXN, pago único**.
- La capacitación en el restaurante y el soporte están incluidos en ambos planes, **sin costo extra**. El precio no sube por incluirlos y así debe decirlo la página.

### Oferta de lanzamiento — solo los primeros 5 negocios

- 14 días gratis, sin compromiso
- Instalación gratis
- Primer mes a $299 MXN, con ese precio congelado durante 12 meses
- Sin plazo forzoso
- 2 meses gratis pagando el plan anual

Muestra la oferta en una sección propia, visible, con contador de lugares simple en texto: "Solo para los primeros 5 negocios". No uses temporizadores falsos ni urgencia inventada.

## 5. Stack y reglas técnicas

- Página estática de carga rápida, lista para subir a Hostinger: HTML, CSS y JavaScript simples, o un único framework ligero si ya existe en el proyecto. No agregues backend.
- Diseño responsive y mobile-first. El botón de WhatsApp debe quedar fijo y visible en celular.
- Una sola página con navegación por anclas: Inicio, Funciones, Cómo funciona, Precios, Clientes, Preguntas frecuentes, Contacto.
- Rendimiento: imágenes optimizadas, sin librerías pesadas, sin videos que se reproduzcan solos.
- Accesibilidad básica: contraste suficiente, textos alternativos en imágenes, botones grandes y tocables en móvil.
- SEO básico en español: título, descripción meta, encabezados en orden y texto pensado para búsquedas como "punto de venta para restaurantes" y "sistema para bares en México".
- Formularios: no crees formulario de registro. Si incluyes un formulario de contacto, debe terminar abriendo WhatsApp con el mensaje prellenado.

Mensaje prellenado de WhatsApp sugerido:

> Hola, quiero mi prueba gratis de 14 días de Punto de Venta DLX para mi restaurante.

## 6. Estructura de la página y textos base

Usa estos textos como base. Puedes ajustar la redacción para que fluya, pero no cambies precios, condiciones ni funciones.

### 6.1 Hero

- Titular: **El punto de venta de tu restaurante, sin complicaciones**
- Subtítulo: Toma órdenes, manda comandas a cocina en tiempo real y cobra con propinas y cuentas divididas, desde el celular, la tablet o la computadora. Incluso sin internet.
- CTA principal: Probar 14 días gratis
- CTA secundario: Ver precios
- Nota bajo el CTA: Sin plazo forzoso · Instalación gratis para los primeros 5 negocios

### 6.2 Problema

Titular: **¿Sigues anotando las órdenes en papel?**

- Las comandas se pierden o cocina no las entiende.
- Al cobrar, nadie sabe cuánto va de propina ni cómo se divide la cuenta.
- No sabes cuánto vendiste hasta que cuentas la caja a mano.

### 6.3 Funciones

Titular: **Todo lo que tu restaurante necesita para operar**

- **Órdenes sin papel:** el mesero toma la orden en el celular y llega a cocina al instante.
- **Trabaja sin internet:** meseros y cocina siguen operando y todo se sincroniza al volver la conexión.
- **Mesas bajo control:** ve qué mesas están abiertas, qué llevan y cuánto falta por cobrar.
- **Cobro completo:** propinas, cuentas divididas y cortes de caja.
- **Carta por QR:** tus clientes ven el menú desde su celular, sin descargar nada.
- **Acceso por rol:** PIN rápido para meseros y cocina, y acceso del dueño con su correo.
- **Tu marca en el plan Completo:** tu logo y tu color en el sistema.

### 6.4 Cómo funciona

1. **Te lo dejamos instalado:** configuramos tu menú, tus mesas y tu personal.
2. **Capacitamos a tu equipo en tu restaurante:** meseros, cocina y caja, en persona.
3. **Empiezas a vender:** 14 días gratis para probarlo en tu operación real.

### 6.5 Precios

Muestra los dos planes de la sección 4 en tarjetas comparables, con el plan Completo marcado como recomendado. Debajo de las tarjetas, repite en una línea:

> Ambos planes incluyen capacitación en tu restaurante y soporte, sin costo extra.

### 6.6 Capacitación y soporte

Titular: **No te dejamos solo con el sistema**

- Capacitación presencial en tu restaurante para todo tu equipo, incluida en el precio.
- Soporte incluido en ambos planes, sin costo extra.
- En el plan Completo, el soporte es prioritario.

### 6.7 Preguntas frecuentes

- **¿Necesito comprar equipo?** No necesariamente. Funciona en los celulares, tablets y computadoras que ya tienes.
- **¿Qué pasa si se va el internet?** Sigues trabajando. Meseros y cocina operan sin conexión y todo se sincroniza cuando vuelve.
- **¿Hay plazo forzoso?** No. Puedes cancelar cuando quieras.
- **¿La capacitación tiene costo extra?** No. La capacitación en tu restaurante y el soporte ya van incluidos.
- **¿Cómo empiezo?** Pide tu prueba por WhatsApp. Tienes 14 días gratis.

No agregues preguntas sobre inventario ni sobre funciones que el producto todavía no tiene.

### 6.8 Clientes — ya tuvimos un cliente

Titular: **Ya confían en Punto de Venta DLX**

Muestra en esta sección, como prueba social real, a nuestro primer cliente:

- **SOMA ROOFTOP**

Reglas para esta sección:

- Menciona únicamente a SOMA ROOFTOP. Es el único cliente autorizado para publicar.
- Preséntalo con su nombre en texto, en una tarjeta o banda simple de cliente: "SOMA ROOFTOP — cliente de Punto de Venta DLX".
- No inventes testimonio, cita textual, calificación, logo, foto, cifra de ventas, ahorro, ni resultado que no esté en este archivo. Si no tienes el logo, usa solo el nombre en texto, sin crear un logo falso.
- No agregues otros nombres de negocios ni listas de clientes.
- Si en el futuro Daniel entrega una cita textual autorizada de SOMA ROOFTOP, agrégala tal cual, sin reescribirla como si fuera otra cosa.

### 6.9 CTA final y pie de página

- Titular final: **Prueba Punto de Venta DLX 14 días gratis en tu restaurante**
- Botón: Quiero mi prueba gratis por WhatsApp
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

- [ ] Todos los precios coinciden exactamente con la sección 4 de este archivo.
- [ ] La oferta dice: 14 días gratis, instalación gratis, primer mes $299 MXN congelado 12 meses, solo primeros 5 negocios.
- [ ] Dice claramente que capacitación y soporte están incluidos sin costo extra.
- [ ] No aparece ninguna función de la lista de "todavía no tiene".
- [ ] Ortografía revisada, en especial la palabra **dueño**.
- [ ] Todos los botones de CTA abren WhatsApp con el mensaje prellenado.
- [ ] La página se ve bien en celular y el botón de WhatsApp siempre está visible.
- [ ] La sección de clientes menciona únicamente a SOMA ROOFTOP, sin testimonio, logo, foto ni resultados inventados.
- [ ] No hay otros testimonios, logos ni cifras inventadas.

Entrega el código completo y listo para subir, junto con una nota breve de qué archivos creaste y dónde se cambia el número de WhatsApp.
