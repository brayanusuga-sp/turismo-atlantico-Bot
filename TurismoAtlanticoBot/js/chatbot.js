/* =====================================================
   TURISMO ATLÁNTICO BOT
   chatbot.js
   BLOQUE 1 DE 5
   CONFIGURACIÓN GENERAL
===================================================== */

// ================================
// ELEMENTOS DEL DOM
// ================================

const chat =
document.getElementById("chat");

const input =
document.getElementById("mensaje");

// ================================
// VARIABLES GLOBALES
// ================================

let historialConversacion = [];

let consultasRealizadas = 0;

// ================================
// INICIO DEL SISTEMA
// ================================

window.addEventListener("load", () => {

    iniciarReloj();

    ocultarLoader();

    mostrarBienvenida();

});

// ================================
// LOADER
// ================================

function ocultarLoader(){

    const loader =
    document.getElementById("loader");

    if(!loader) return;

    setTimeout(() => {

        loader.style.display = "none";

    },1500);

}

// ================================
// RELOJ
// ================================

function iniciarReloj(){

    actualizarReloj();

    setInterval(() => {

        actualizarReloj();

    },1000);

}

function actualizarReloj(){

    const reloj =
    document.getElementById("reloj");

    if(!reloj) return;

    reloj.innerHTML =
    "🕒 " +
    new Date().toLocaleTimeString("es-CO");

}

// ================================
// MODO OSCURO
// ================================

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark"
    );

}

// ================================
// MENÚ LATERAL
// ================================

function toggleMenu(){

    const sidebar =
    document.querySelector(".sidebar");

    if(sidebar){

        sidebar.classList.toggle(
            "oculto"
        );

    }

}

// ================================
// ENTER PARA ENVIAR
// ================================

if(input){

    input.addEventListener(
        "keypress",
        function(e){

        if(e.key === "Enter"){

            enviarMensaje();

        }

    });

}

// ================================
// ENVÍO DE MENSAJES
// ================================

function enviarMensaje(){

    const texto =
    input.value.trim();

    if(texto === ""){

        return;

    }

    agregarMensajeUsuario(
        texto
    );

    input.value = "";

    mostrarTyping();

    setTimeout(() => {

        ocultarTyping();

        procesarMensaje(
            texto
        );

    },800);

}

// ================================
// BOTONES RÁPIDOS
// ================================

function enviarOpcion(opcion){

    agregarMensajeUsuario(
        opcion
    );

    mostrarTyping();

    setTimeout(() => {

        ocultarTyping();

        procesarMensaje(
            opcion
        );

    },500);

}

// ================================
// MENSAJE USUARIO
// ================================

function agregarMensajeUsuario(texto){

    const div =
    document.createElement("div");

    div.className =
    "mensaje usuario";

    div.innerHTML = `

    ${texto}

    <div
    style="
    margin-top:10px;
    font-size:12px;
    opacity:.7;">
    ${new Date().toLocaleTimeString("es-CO")}
    </div>

    `;

    historialConversacion.push(
        "USUARIO: " + texto
    );

    chat.appendChild(div);

    scrollChat();

}

// ================================
// MENSAJE BOT
// ================================

function agregarMensajeBot(html){

    const div =
    document.createElement("div");

    div.className =
    "mensaje bot";

    div.innerHTML =

    html +

    `

    <div
    style="
    margin-top:10px;
    font-size:12px;
    opacity:.7;">
    ${new Date().toLocaleTimeString("es-CO")}
    </div>

    `;

    historialConversacion.push(
        "BOT"
    );

    chat.appendChild(div);

    scrollChat();

}

// ================================
// SCROLL AUTOMÁTICO
// ================================

function scrollChat(){

    chat.scrollTop =
    chat.scrollHeight;

}

// ================================
// TYPING
// ================================

function mostrarTyping(){

    const typing =
    document.createElement("div");

    typing.id =
    "typing";

    typing.className =
    "typing";

    typing.innerHTML =

    `
    <span>•</span>
    <span>•</span>
    <span>•</span>
    `;

    chat.appendChild(
        typing
    );

    scrollChat();

}

function ocultarTyping(){

    const typing =
    document.getElementById(
        "typing"
    );

    if(typing){

        typing.remove();

    }

}

// ================================
// BIENVENIDA
// ================================

function mostrarBienvenida(){

agregarMensajeBot(`

<div class="premium-card">

<h2>
🌴 Turismo Atlántico Bot
</h2>

<p>

Bienvenido al asistente turístico
del Departamento del Atlántico.

</p>

<p>

Escriba un número entre
1 y 15 para acceder
a la información.

</p>

<ul>

<li>1 → Bienvenida</li>

<li>2 → Turismo</li>

<li>3 → Atlántico</li>

<li>4 → Hoteles</li>

<li>5 → Restaurantes</li>

<li>6 → Eventos</li>

<li>7 → Transporte</li>

<li>8 → Itinerarios</li>

<li>9 → Preguntas Frecuentes</li>

<li>10 → Buscador Inteligente</li>

<li>11 → Emisoras</li>

<li>12 → Canales TV</li>

<li>13 → Internet</li>

<li>14 → Presupuesto</li>

<li>15 → Estadísticas</li>

</ul>

<p>

También puede escribir:

</p>

<ul>

<li>playas</li>

<li>hotel lujo</li>

<li>hotel barato</li>

<li>comida tipica</li>

<li>carnaval</li>

</ul>

</div>

`);

}

// ================================
// HISTORIAL
// ================================

function mostrarHistorial(){

let contenido =

`
<h3>📜 Historial</h3>
<ul>
`;

historialConversacion.forEach(item => {

contenido +=
`<li>${item}</li>`;

});

contenido +=
`</ul>`;

agregarMensajeBot(
contenido
);

}

// ================================
// EXPORTAR CONVERSACIÓN
// ================================

function exportarConversacion(){

const contenido =
historialConversacion.join("\n");

const blob =
new Blob(
[contenido],
{type:"text/plain"}
);

const enlace =
document.createElement("a");

enlace.href =
URL.createObjectURL(blob);

enlace.download =
"conversacion.txt";

enlace.click();

}
/* =====================================================
   BLOQUE 2 DE 5
   OPCIONES 1 A 5
===================================================== */

function procesarMensaje(mensaje){

consultasRealizadas++;

mensaje =
mensaje.toLowerCase().trim();

/* ==========================================
   OPCIÓN 1
   BIENVENIDA
========================================== */

if(mensaje === "1"){

mostrarBienvenida();

return;

}

/* ==========================================
   OPCIÓN 2
   TURISMO
========================================== */

if(mensaje === "2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏖️ Turismo en Atlántico</h3>

<ul>

<li>2.1 Playas</li>

<li>2.2 Ciudades Principales</li>

<li>2.3 Municipios Turísticos</li>

<li>2.4 Parques Naturales</li>

<li>2.5 Ecoturismo y Aventura</li>

</ul>

</div>

`);

return;

}

/* PLAYAS */

if(mensaje === "2.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏖️ Playas</h3>

<ul>

<li>2.1.1 Puerto Velero</li>

<li>2.1.2 Pradomar</li>

<li>2.1.3 Caño Dulce</li>

<li>2.1.4 Salgar</li>

</ul>

</div>

`);

return;

}

if(mensaje === "2.1.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏄 Puerto Velero</h3>

<p>

Ideal para kitesurf, windsurf y
deportes acuáticos.

</p>

<div class="card-buttons">

<a class="btn-map"
href="https://maps.google.com/?q=Puerto+Velero+Atlantico"
target="_blank">

📍 Ver ubicación

</a>

</div>

</div>

`);

return;

}

if(mensaje === "2.1.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌊 Pradomar</h3>

<p>

Una de las playas más visitadas
cerca de Barranquilla.

</p>

</div>

`);

return;

}

if(mensaje === "2.1.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏝️ Caño Dulce</h3>

<p>

Excelente destino para descanso,
gastronomía y turismo familiar.

</p>

</div>

`);

return;

}

if(mensaje === "2.1.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌅 Salgar</h3>

<p>

Ubicada cerca del Castillo de Salgar.

</p>

</div>

`);

return;

}

/* CIUDADES */

if(mensaje === "2.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏙️ Ciudades Principales</h3>

<ul>

<li>Barranquilla</li>

<li>Puerto Colombia</li>

<li>Soledad</li>

<li>Malambo</li>

</ul>

</div>

`);

return;

}

/* MUNICIPIOS */

if(mensaje === "2.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌴 Municipios Turísticos</h3>

<ul>

<li>Usiacurí</li>

<li>Luruaco</li>

<li>Puerto Colombia</li>

</ul>

</div>

`);

return;

}

/* PARQUES */

if(mensaje === "2.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌿 Parques Naturales</h3>

<ul>

<li>Ciénaga de Mallorquín</li>

<li>Reserva Los Charcones</li>

</ul>

</div>

`);

return;

}

/* ECOTURISMO */

if(mensaje === "2.5"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏄 Ecoturismo y Aventura</h3>

<ul>

<li>Kitesurf</li>

<li>Senderismo</li>

<li>Observación de aves</li>

</ul>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 3
   ATLÁNTICO
========================================== */

if(mensaje === "3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📍 Departamento del Atlántico</h3>

<ul>

<li>3.1 Información General</li>

<li>3.2 Cultura</li>

<li>3.3 Geografía</li>

</ul>

</div>

`);

return;

}

if(mensaje === "3.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📖 Información General</h3>

<p>

Atlántico es uno de los departamentos
más importantes de la región Caribe
de Colombia.

</p>

</div>

`);

return;

}

if(mensaje === "3.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🎭 Cultura</h3>

<p>

Reconocido mundialmente por el
Carnaval de Barranquilla.

</p>

</div>

`);

return;

}

if(mensaje === "3.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌎 Geografía</h3>

<p>

Ubicado al norte de Colombia,
frente al Mar Caribe.

</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 4
   HOTELES
========================================== */

if(mensaje === "4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏨 Hoteles y Hospedajes</h3>

<ul>

<li>4.1 Hoteles Económicos</li>

<li>4.2 Hoteles Familiares</li>

<li>4.3 Hoteles de Lujo</li>

<li>4.4 Hostales y Eco-Lodges</li>

</ul>

</div>

`);

return;

}

/* ECONÓMICOS */

if(mensaje === "4.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Hoteles Económicos</h3>

<ul>

<li>4.1.1 Hotel Genova</li>

<li>4.1.2 Hotel Caribe Plaza</li>

</ul>

</div>

`);

return;

}

if(mensaje === "4.1.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏨 Hotel Genova</h3>

<p>📍 Barranquilla</p>

<p>💰 Económico</p>

</div>

`);

return;

}

if(mensaje === "4.1.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏨 Hotel Caribe Plaza</h3>

<p>📍 Barranquilla</p>

<p>Excelente relación calidad-precio.</p>

</div>

`);

return;

}

/* LUJO */

if(mensaje === "4.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>⭐ Hoteles de Lujo</h3>

<ul>

<li>4.3.1 Hotel Estelar Alto Prado</li>

<li>4.3.2 Hotel Dann Carlton</li>

</ul>

</div>

`);

return;

}

if(mensaje === "4.3.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏨 Hotel Estelar Alto Prado</h3>

<p>⭐ Hotel de lujo.</p>

<a class="btn-web"
href="https://www.estelar.com"
target="_blank">

🌐 Sitio Web

</a>

</div>

`);

return;

}

if(mensaje === "4.3.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏨 Hotel Dann Carlton</h3>

<p>⭐ Hotel cinco estrellas.</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 5
   RESTAURANTES
========================================== */

if(mensaje === "5"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ Restaurantes y Gastronomía</h3>

<ul>

<li>5.1 Comida Típica</li>

<li>5.2 Restaurantes Recomendados</li>

</ul>

</div>

`);

return;

}

if(mensaje === "5.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍲 Comida Típica</h3>

<ul>

<li>Arepa de Huevo</li>

<li>Arroz de Lisa</li>

<li>Butifarra</li>

<li>Carimañola</li>

<li>Bollo de Yuca</li>

<li>Sancocho de Pescado</li>

</ul>

</div>

`);

return;

}

if(mensaje === "5.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ Restaurantes Recomendados</h3>

<ul>

<li>5.2.1 El Celler</li>

<li>5.2.2 Restaurante Palo de Mango</li>

<li>5.2.3 Castillo de Salgar</li>

<li>5.2.4 La Red</li>

<li>5.2.5 Narcobollo</li>

</ul>

</div>

`);

return;

}

if(mensaje === "5.2.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ El Celler</h3>

<p>⭐ 4.8</p>

<p>
Alta cocina internacional y mediterránea.
</p>

<p>
☎️ (605) 3608241
</p>

</div>

`);

return;

}

if(mensaje === "5.2.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ Palo de Mango</h3>

<p>⭐ 4.7</p>

<p>

Cocina caribeña contemporánea.

</p>

<p>

☎️ 316 4731802

</p>

</div>

`);

return;

}
/* =====================================================
   BLOQUE 3 DE 5
   OPCIONES 6 A 10
===================================================== */

/* ==========================================
   RESTAURANTES FALTANTES
========================================== */

if(mensaje === "5.2.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ Castillo de Salgar</h3>

<p>⭐ 4.5</p>

<p>

Ubicado en Puerto Colombia.

</p>

<p>

Gastronomía marina e internacional.

</p>

<p>

☎️ 300 8142345

</p>

<div class="card-buttons">

<a class="btn-map"
href="https://maps.google.com/?q=Castillo+de+Salgar"
target="_blank">

📍 Ubicación

</a>

</div>

</div>

`);

return;

}

if(mensaje === "5.2.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ La Red</h3>

<p>⭐ 4.6</p>

<p>

Especialistas en pescados frescos
y cocina típica costeña.

</p>

<p>

☎️ 311 4125896

</p>

</div>

`);

return;

}

if(mensaje === "5.2.5"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🍽️ Narcobollo</h3>

<p>⭐ 4.5</p>

<p>

Famoso por sus fritos típicos,
bolos y comida tradicional costeña.

</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 6
   EVENTOS Y FESTIVALES
========================================== */

if(mensaje === "6"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🎭 Eventos y Festivales</h3>

<ul>

<li>6.1 Carnaval de Barranquilla</li>

<li>6.2 Festival del Pastel</li>

<li>6.3 Festival de la Arepa de Huevo</li>

<li>6.4 Ferias Artesanales Usiacurí</li>

</ul>

</div>

`);

return;

}

if(mensaje === "6.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🎭 Carnaval de Barranquilla</h3>

<p>

La fiesta cultural más importante
del Caribe colombiano.

</p>

<p>

Incluye desfiles, comparsas,
música y tradiciones.

</p>

</div>

`);

return;

}

if(mensaje === "6.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🥟 Festival del Pastel</h3>

<p>

Celebrado en Pital de Megua.

</p>

<p>

Reconocido por sus tradicionales
pasteles de arroz.

</p>

</div>

`);

return;

}

if(mensaje === "6.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🥚 Festival de la Arepa de Huevo</h3>

<p>

Evento gastronómico realizado
en Luruaco.

</p>

</div>

`);

return;

}

if(mensaje === "6.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🧺 Ferias Artesanales</h3>

<p>

Usiacurí es reconocido por
sus artesanías en palma de iraca.

</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 7
   TRANSPORTE
========================================== */

if(mensaje === "7"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🚗 Transporte</h3>

<ul>

<li>7.1 Aeropuerto Ernesto Cortissoz</li>

<li>7.2 Terminal de Transporte</li>

<li>7.3 Alquiler de Vehículos</li>

</ul>

</div>

`);

return;

}

if(mensaje === "7.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>✈️ Aeropuerto Internacional Ernesto Cortissoz</h3>

<p>

Principal aeropuerto del Atlántico.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.aeropuertobaq.com"
target="_blank">

🌐 Sitio Web

</a>

<a class="btn-map"
href="https://maps.google.com/?q=Aeropuerto+Ernesto+Cortissoz"
target="_blank">

📍 Mapa

</a>

</div>

</div>

`);

return;

}

if(mensaje === "7.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🚌 Terminal Metropolitana</h3>

<p>

Conecta Barranquilla con las
principales ciudades del país.

</p>

</div>

`);

return;

}

if(mensaje === "7.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🚙 Alquiler de Vehículos</h3>

<ul>

<li>Localiza</li>

<li>Hertz</li>

<li>Budget</li>

</ul>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 8
   ITINERARIOS
========================================== */

if(mensaje === "8"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🗺️ Itinerarios Automáticos</h3>

<ul>

<li>8.1 Un día</li>

<li>8.2 Tres días</li>

<li>8.3 Cinco días</li>

<li>8.4 Siete días</li>

<li>8.5 Quince días</li>

</ul>

</div>

`);

return;

}

if(mensaje === "8.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🗺️ Itinerario 1 Día</h3>

<ul>

<li>Gran Malecón</li>

<li>Centro Histórico</li>

<li>Castillo de Salgar</li>

<li>Cena típica</li>

</ul>

</div>

`);

return;

}

if(mensaje === "8.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🗺️ Itinerario 3 Días</h3>

<ul>

<li>Día 1: Barranquilla</li>

<li>Día 2: Puerto Colombia</li>

<li>Día 3: Usiacurí</li>

</ul>

</div>

`);

return;

}

if(mensaje === "8.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🗺️ Itinerario 5 Días</h3>

<p>

Incluye playas, gastronomía,
ecoturismo y cultura.

</p>

</div>

`);

return;

}

if(mensaje === "8.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🗺️ Itinerario 7 Días</h3>

<p>

Recorrido completo por los
principales atractivos turísticos.

</p>

</div>

`);

return;

}

if(mensaje === "8.5"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🗺️ Itinerario 15 Días</h3>

<p>

Experiencia completa para conocer
todo el departamento del Atlántico.

</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 9
   PREGUNTAS FRECUENTES
========================================== */

if(mensaje === "9"){

agregarMensajeBot(`

<div class="premium-card">

<h3>❓ Preguntas Frecuentes</h3>

<ul>

<li>9.1 Mejor época para viajar</li>

<li>9.2 Qué ropa debo llevar</li>

<li>9.3 Es seguro viajar</li>

</ul>

</div>

`);

return;

}

if(mensaje === "9.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>☀️ Mejor época para viajar</h3>

<p>

Entre diciembre y abril suele haber
menos lluvias y clima favorable.

</p>

</div>

`);

return;

}

if(mensaje === "9.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>👕 Qué ropa debo llevar</h3>

<p>

Ropa ligera, protector solar,
gorra y calzado cómodo.

</p>

</div>

`);

return;

}

if(mensaje === "9.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🛡️ Seguridad</h3>

<p>

Se recomienda mantener las
precauciones habituales de viaje.

</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 10
   BUSCADOR INTELIGENTE
========================================== */

if(mensaje === "10"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🔍 Motor de Búsqueda Inteligente</h3>

<ul>

<li>10.1 Kitesurf</li>

<li>10.2 Mejor playa cerca de Barranquilla</li>

<li>10.3 Actividades con niños</li>

<li>10.4 Destinos económicos</li>

</ul>

</div>

`);

return;

}

if(mensaje === "10.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏄 Kitesurf</h3>

<p>

Puerto Velero es uno de los mejores
lugares para practicar deportes de viento.

</p>

</div>

`);

return;

}

if(mensaje === "10.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🏖️ Mejor playa cerca de Barranquilla</h3>

<p>

Pradomar y Puerto Velero son
las más recomendadas.

</p>

</div>

`);

return;

}

if(mensaje === "10.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>👨‍👩‍👧‍👦 Actividades para niños</h3>

<ul>

<li>Gran Malecón</li>

<li>Zoológico de Barranquilla</li>

<li>Playas familiares</li>

</ul>

</div>

`);

return;

}

if(mensaje === "10.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Destinos Económicos</h3>

<ul>

<li>Usiacurí</li>

<li>Luruaco</li>

<li>Caño Dulce</li>

</ul>

</div>

`);

return;

}
/* =====================================================
   BLOQUE 4 DE 5
   OPCIONES 11 A 15
===================================================== */

/* ==========================================
   OPCIÓN 11
   EMISORAS DE RADIO
========================================== */

if(mensaje === "11"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📻 Emisoras de Radio del Atlántico</h3>

<ul>

<li>11.1 Olímpica Stereo</li>

<li>11.2 Tropicana</li>

<li>11.3 La Reina</li>

<li>11.4 RCN Radio</li>

<li>11.5 Blu Radio</li>

</ul>

</div>

`);

return;

}

if(mensaje === "11.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📻 Olímpica Stereo</h3>

<p>

Una de las emisoras más escuchadas
del Caribe colombiano.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.olimpicastereo.com.co"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

if(mensaje === "11.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📻 Tropicana</h3>

<p>

Música tropical, entretenimiento
y noticias locales.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.tropicanafm.com"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

if(mensaje === "11.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📻 La Reina</h3>

<p>

Programación musical popular
y regional.

</p>

</div>

`);

return;

}

if(mensaje === "11.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📻 RCN Radio</h3>

<p>

Noticias, deportes y actualidad.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.rcnradio.com"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

if(mensaje === "11.5"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📻 Blu Radio</h3>

<p>

Información nacional e internacional.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.bluradio.com"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 12
   CANALES DE TELEVISIÓN
========================================== */

if(mensaje === "12"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📺 Canales de Televisión</h3>

<ul>

<li>12.1 Telecaribe</li>

<li>12.2 Señal Colombia</li>

<li>12.3 Canal Institucional</li>

</ul>

</div>

`);

return;

}

if(mensaje === "12.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📺 Telecaribe</h3>

<p>

Canal regional del Caribe colombiano.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.telecaribe.co"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

if(mensaje === "12.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📺 Señal Colombia</h3>

<p>

Canal cultural y educativo nacional.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.senalcolombia.tv"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

if(mensaje === "12.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📺 Canal Institucional</h3>

<p>

Información pública y contenidos
educativos.

</p>

<div class="card-buttons">

<a class="btn-web"
href="https://www.canalinstitucional.tv"
target="_blank">

🌐 Sitio Web

</a>

</div>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 13
   INTERNET
========================================== */

if(mensaje === "13"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌐 Proveedores de Internet</h3>

<ul>

<li>13.1 Claro</li>

<li>13.2 Movistar</li>

<li>13.3 Tigo</li>

<li>13.4 ETB</li>

</ul>

</div>

`);

return;

}

if(mensaje === "13.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌐 Claro</h3>

<p>

Internet hogar, telefonía
y televisión.

</p>

<a class="btn-web"
href="https://www.claro.com.co"
target="_blank">

🌐 Sitio Web

</a>

</div>

`);

return;

}

if(mensaje === "13.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌐 Movistar</h3>

<p>

Fibra óptica y servicios móviles.

</p>

<a class="btn-web"
href="https://www.movistar.co"
target="_blank">

🌐 Sitio Web

</a>

</div>

`);

return;

}

if(mensaje === "13.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌐 Tigo</h3>

<p>

Internet residencial y empresarial.

</p>

<a class="btn-web"
href="https://www.tigo.com.co"
target="_blank">

🌐 Sitio Web

</a>

</div>

`);

return;

}

if(mensaje === "13.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>🌐 ETB</h3>

<p>

Servicios de conectividad y datos.

</p>

<a class="btn-web"
href="https://www.etb.com"
target="_blank">

🌐 Sitio Web

</a>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 14
   PRESUPUESTOS
========================================== */

if(mensaje === "14"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Presupuesto de Viaje</h3>

<ul>

<li>14.1 Viaje 1 Día</li>

<li>14.2 Viaje 3 Días</li>

<li>14.3 Viaje 5 Días</li>

<li>14.4 Viaje 7 Días</li>

<li>14.5 Viaje 15 Días</li>

</ul>

</div>

`);

return;

}

if(mensaje === "14.1"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Presupuesto 1 Día</h3>

<ul>

<li>🏨 Hotel: $80.000</li>

<li>🍽️ Comida: $40.000</li>

<li>🚗 Transporte: $30.000</li>

<li><strong>Total: $150.000</strong></li>

</ul>

</div>

`);

return;

}

if(mensaje === "14.2"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Presupuesto 3 Días</h3>

<p>

Estimado entre
$450.000 y $700.000 COP.

</p>

</div>

`);

return;

}

if(mensaje === "14.3"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Presupuesto 5 Días</h3>

<p>

Estimado entre
$800.000 y $1.300.000 COP.

</p>

</div>

`);

return;

}

if(mensaje === "14.4"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Presupuesto 7 Días</h3>

<p>

Estimado entre
$1.200.000 y $2.000.000 COP.

</p>

</div>

`);

return;

}

if(mensaje === "14.5"){

agregarMensajeBot(`

<div class="premium-card">

<h3>💰 Presupuesto 15 Días</h3>

<p>

Estimado entre
$2.500.000 y $4.500.000 COP.

</p>

</div>

`);

return;

}

/* ==========================================
   OPCIÓN 15
   ESTADÍSTICAS
========================================== */

if(mensaje === "15"){

agregarMensajeBot(`

<div class="premium-card">

<h3>📊 Estadísticas del Chatbot</h3>

<ul>

<li>Consultas realizadas:
<strong>${consultasRealizadas}</strong></li>

<li>Mensajes almacenados:
<strong>${historialConversacion.length}</strong></li>

</ul>

</div>

`);

return;

}
/* =====================================================
   BLOQUE 5 DE 5
   BUSCADOR PREMIUM + VALIDACIONES
   CIERRE DEFINITIVO
===================================================== */

/* ==========================================
   BUSCADOR INTELIGENTE PREMIUM
========================================== */

if(
mensaje.includes("playa") ||
mensaje.includes("playas")
){

procesarMensaje("2.1");
return;

}

if(
mensaje.includes("kitesurf") ||
mensaje.includes("windsurf")
){

procesarMensaje("10.1");
return;

}

if(
mensaje.includes("hotel barato")
){

procesarMensaje("4.1");
return;

}

if(
mensaje.includes("hotel economico")
){

procesarMensaje("4.1");
return;

}

if(
mensaje.includes("hotel familiar")
){

procesarMensaje("4.2");
return;

}

if(
mensaje.includes("hotel lujo")
){

procesarMensaje("4.3");
return;

}

if(
mensaje.includes("hotel")
){

procesarMensaje("4");
return;

}

if(
mensaje.includes("hostal")
){

procesarMensaje("4.4");
return;

}

if(
mensaje.includes("restaurante")
){

procesarMensaje("5");
return;

}

if(
mensaje.includes("comida")
){

procesarMensaje("5.1");
return;

}

if(
mensaje.includes("comida tipica")
){

procesarMensaje("5.1");
return;

}

if(
mensaje.includes("gastronomia")
){

procesarMensaje("5");
return;

}

if(
mensaje.includes("carnaval")
){

procesarMensaje("6.1");
return;

}

if(
mensaje.includes("festival")
){

procesarMensaje("6");
return;

}

if(
mensaje.includes("evento")
){

procesarMensaje("6");
return;

}

if(
mensaje.includes("transporte")
){

procesarMensaje("7");
return;

}

if(
mensaje.includes("aeropuerto")
){

procesarMensaje("7.1");
return;

}

if(
mensaje.includes("itinerario")
){

procesarMensaje("8");
return;

}

if(
mensaje.includes("preguntas")
){

procesarMensaje("9");
return;

}

if(
mensaje.includes("radio")
){

procesarMensaje("11");
return;

}

if(
mensaje.includes("emisora")
){

procesarMensaje("11");
return;

}

if(
mensaje.includes("television")
){

procesarMensaje("12");
return;

}

if(
mensaje.includes("canal")
){

procesarMensaje("12");
return;

}

if(
mensaje.includes("internet")
){

procesarMensaje("13");
return;

}

if(
mensaje.includes("claro")
){

procesarMensaje("13.1");
return;

}

if(
mensaje.includes("movistar")
){

procesarMensaje("13.2");
return;

}

if(
mensaje.includes("tigo")
){

procesarMensaje("13.3");
return;

}

if(
mensaje.includes("etb")
){

procesarMensaje("13.4");
return;

}

if(
mensaje.includes("presupuesto")
){

procesarMensaje("14");
return;

}

if(
mensaje.includes("economico")
){

procesarMensaje("10.4");
return;

}

if(
mensaje.includes("niños")
){

procesarMensaje("10.3");
return;

}

if(
mensaje.includes("ninos")
){

procesarMensaje("10.3");
return;

}

/* ==========================================
   COMANDOS ESPECIALES
========================================== */

if(
mensaje === "menu"
){

mostrarBienvenida();

return;

}

if(
mensaje === "inicio"
){

mostrarBienvenida();

return;

}

if(
mensaje === "ayuda"
){

mostrarBienvenida();

return;

}

if(
mensaje === "historial"
){

mostrarHistorial();

return;

}

if(
mensaje === "exportar"
){

exportarConversacion();

agregarMensajeBot(`

<div class="premium-card">

<h3>📄 Exportación</h3>

<p>

La conversación ha sido exportada.

</p>

</div>

`);

return;

}

/* ==========================================
   VALIDACIÓN DE OPCIONES
========================================== */

const opcionesValidas = [

"1","2","2.1","2.1.1","2.1.2","2.1.3","2.1.4",
"2.2","2.3","2.4","2.5",

"3","3.1","3.2","3.3",

"4","4.1","4.1.1","4.1.2",
"4.2","4.2.1","4.2.2",
"4.3","4.3.1","4.3.2",
"4.4","4.4.1","4.4.2",

"5","5.1","5.2",
"5.2.1","5.2.2","5.2.3",
"5.2.4","5.2.5",

"6","6.1","6.2","6.3","6.4",

"7","7.1","7.2","7.3",

"8","8.1","8.2","8.3",
"8.4","8.5",

"9","9.1","9.2","9.3",

"10","10.1","10.2",
"10.3","10.4",

"11","11.1","11.2",
"11.3","11.4","11.5",

"12","12.1","12.2","12.3",

"13","13.1","13.2",
"13.3","13.4",

"14","14.1","14.2",
"14.3","14.4","14.5",

"15"

];

if(
/^\d+(\.\d+)*$/.test(mensaje) &&
!opcionesValidas.includes(mensaje)
){

agregarMensajeBot(`

<div class="premium-card error-card">

<h3>⚠️ Opción no disponible</h3>

<p>

La opción <strong>${mensaje}</strong>
no existe dentro del sistema.

</p>

<p>

Seleccione una opción válida
entre 1 y 15.

</p>

<p>

Puede escribir:

</p>

<ul>

<li>menu</li>

<li>ayuda</li>

<li>2</li>

<li>4.3</li>

<li>11.1</li>

<li>14.5</li>

</ul>

</div>

`);

return;

}

/* ==========================================
   MENSAJE DESCONOCIDO
========================================== */

agregarMensajeBot(`

<div class="premium-card">

<h3>🤖 No entendí tu consulta</h3>

<p>

Puedes escribir un número del menú
o palabras clave.

</p>

<ul>

<li>playas</li>

<li>hotel lujo</li>

<li>hotel barato</li>

<li>restaurantes</li>

<li>carnaval</li>

<li>internet</li>

<li>presupuesto</li>

</ul>

<p>

También puedes escribir:

</p>

<ul>

<li>menu</li>

<li>ayuda</li>

<li>historial</li>

<li>exportar</li>

</ul>

</div>

`);

return;

} /* FIN procesarMensaje() */