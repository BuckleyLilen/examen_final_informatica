const API_PERSONAJES = "https://genshin.jmp.blue/characters/all?lang=es";
const formularioPersonaje = document.querySelector("#formulario-personaje");
const busquedaPersonaje = document.querySelector("#nombre-busqueda");
const filtroElemento = document.querySelector("#filtro-elemento");
const filtroArma = document.querySelector("#filtro-arma");
const estadoApi = document.querySelector("#estado-api");
const listaPersonajes = document.querySelector("#lista-personajes");
const sinResultados = document.querySelector("#sin-resultados");

let personajes = [];

function crearOpcion(select, valor, texto) {
  const opcion = document.createElement("option");
  opcion.value = valor;
  opcion.textContent = texto;
  select.append(opcion);
}

function completarFiltro(select, campo, etiquetaInicial) {
  const valores = [...new Set(personajes.map(function (personaje) {
    return personaje[campo];
  }).filter(Boolean))].sort(function (a, b) {
    return String(a).localeCompare(String(b), "es");
  });

  select.replaceChildren();
  crearOpcion(select, "", etiquetaInicial);

  valores.forEach(function (valor) {
    crearOpcion(select, String(valor), String(valor));
  });
}

function crearFicha(personaje) {
  const tarjeta = document.createElement("li");
  tarjeta.className = "ficha-personaje";

  const titulo = document.createElement("h3");
  titulo.textContent = personaje.name;
  tarjeta.append(titulo);

  const datos = document.createElement("dl");
  const campos = [
    ["Elemento", personaje.vision],
    ["Arma", personaje.weapon],
    ["Nación", personaje.nation],
    ["Rareza", personaje.rarity ? `${personaje.rarity} estrellas` : "No disponible"]
  ];

  campos.forEach(function ([etiqueta, valor]) {
    const grupo = document.createElement("div");
    const termino = document.createElement("dt");
    const descripcion = document.createElement("dd");
    termino.textContent = etiqueta;
    descripcion.textContent = valor || "No disponible";
    grupo.append(termino, descripcion);
    datos.append(grupo);
  });

  tarjeta.append(datos);
  return tarjeta;
}

function mostrarPersonajes() {
  const texto = busquedaPersonaje.value.trim().toLocaleLowerCase("es");
  const elemento = filtroElemento.value;
  const arma = filtroArma.value;
  const encontrados = personajes.filter(function (personaje) {
    const coincideNombre = personaje.name.toLocaleLowerCase("es").includes(texto);
    const coincideElemento = !elemento || String(personaje.vision || "") === elemento;
    const coincideArma = !arma || String(personaje.weapon || "") === arma;
    return coincideNombre && coincideElemento && coincideArma;
  });

  listaPersonajes.replaceChildren();
  encontrados.forEach(function (personaje) {
    listaPersonajes.append(crearFicha(personaje));
  });

  sinResultados.hidden = encontrados.length > 0;
  estadoApi.textContent = `Se muestran ${encontrados.length} de ${personajes.length} personajes.`;
}

formularioPersonaje.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mostrarPersonajes();
});

busquedaPersonaje.addEventListener("input", mostrarPersonajes);
filtroElemento.addEventListener("change", mostrarPersonajes);
filtroArma.addEventListener("change", mostrarPersonajes);

async function cargarPersonajes() {
  try {
    const respuesta = await fetch(API_PERSONAJES);
    if (!respuesta.ok) {
      throw new Error("No se pudo consultar el catálogo.");
    }

    const datos = await respuesta.json();
    const lista = Array.isArray(datos)
      ? datos
      : Object.values(datos);

    personajes = lista.filter(function (personaje) {
      return personaje && typeof personaje.name === "string";
    }).sort(function (a, b) {
      return a.name.localeCompare(b.name, "es");
    });

    if (personajes.length === 0) {
      throw new Error("La API no devolvió personajes.");
    }

    completarFiltro(filtroElemento, "vision", "Todos");
    completarFiltro(filtroArma, "weapon", "Todas");
    mostrarPersonajes();
  } catch (error) {
    estadoApi.textContent = "No se pudo cargar el catálogo ahora. Revisá tu conexión e intentá nuevamente más tarde.";
    sinResultados.hidden = false;
    listaPersonajes.replaceChildren();
  }
}

cargarPersonajes();
