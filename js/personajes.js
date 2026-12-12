// Elementos de la página que usamos para buscar y mostrar un personaje.
const formularioPersonaje = document.querySelector("#formulario-personaje");
const nombreBusqueda = document.querySelector("#nombre-busqueda");
const botonBuscar = document.querySelector("#formulario-personaje button[type='submit']");
const estadoApi = document.querySelector("#estado-api");
const tarjetaPersonaje = document.querySelector("#tarjeta-personaje");
const nombrePersonaje = document.querySelector("#nombre-personaje");
const elementoPersonaje = document.querySelector("#elemento-personaje");
const armaPersonaje = document.querySelector("#arma-personaje");
const nacionPersonaje = document.querySelector("#nacion-personaje");
const rarezaPersonaje = document.querySelector("#rareza-personaje");

async function consultarPersonaje(evento) {
  evento.preventDefault();

  const identificador = nombreBusqueda.value.trim().toLowerCase();
  const endpoint = `https://genshin.jmp.blue/characters/${identificador}?lang=es`;

  estadoApi.textContent = "Buscando personaje...";
  tarjetaPersonaje.hidden = true;
  botonBuscar.disabled = true;

  try {
    const respuesta = await fetch(endpoint);

    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (!datos.name) {
      throw new Error("La API no devolvió los datos del personaje.");
    }

    nombrePersonaje.textContent = datos.name;
    elementoPersonaje.textContent = datos.vision || "No disponible";
    armaPersonaje.textContent = datos.weapon || "No disponible";
    nacionPersonaje.textContent = datos.nation || "No disponible";
    rarezaPersonaje.textContent = datos.rarity ? `${datos.rarity} estrellas` : "No disponible";

    tarjetaPersonaje.hidden = false;
    estadoApi.textContent = "Personaje encontrado.";
    botonBuscar.disabled = false;
  } catch (error) {
    if (error.message === "HTTP 404") {
      estadoApi.textContent = "No encontré ese personaje. Revisá el identificador e intentá otra vez.";
    } else {
      estadoApi.textContent = "No se pudo consultar la API. Comprobá tu conexión e intentá nuevamente.";
    }

    botonBuscar.disabled = false;
  }
}

formularioPersonaje.addEventListener("submit", consultarPersonaje);
