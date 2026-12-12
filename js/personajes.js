const API_PERSONAJES = "https://genshin-api.deve.sh/characters";
const formularioPersonaje = document.querySelector("#formulario-personaje");
const busquedaPersonaje = document.querySelector("#nombre-busqueda");
const filtroElemento = document.querySelector("#filtro-elemento");
const filtroArma = document.querySelector("#filtro-arma");
const estadoApi = document.querySelector("#estado-api");
const listaPersonajes = document.querySelector("#lista-personajes");
const sinResultados = document.querySelector("#sin-resultados");
const estadoFicha = document.querySelector("#estado-ficha");
const detallePersonaje = document.querySelector("#detalle-personaje");
const tituloFicha = document.querySelector("#titulo-ficha");
const tituloCatalogo = document.querySelector("#catalogo");
const botonVolverCatalogo = document.querySelector("#volver-catalogo");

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

function crearTarjetaCatalogo(personaje) {
  const tarjeta = document.createElement("li");
  tarjeta.className = "personaje-catalogo";

  const titulo = document.createElement("h3");
  titulo.textContent = personaje.name;

  const resumen = document.createElement("p");
  const elemento = personaje.vision || "Elemento no disponible";
  const arma = personaje.weapon || "Arma no disponible";
  resumen.textContent = `${elemento} · ${arma}`;

  const boton = document.createElement("button");
  boton.type = "button";
  boton.dataset.personajeId = personaje.id;
  boton.textContent = "Ver ficha";

  tarjeta.append(titulo, resumen, boton);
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
    listaPersonajes.append(crearTarjetaCatalogo(personaje));
  });

  sinResultados.hidden = encontrados.length > 0;
  estadoApi.textContent = `Se muestran ${encontrados.length} de ${personajes.length} personajes. Elegí “Ver ficha” para consultar uno.`;
}

function crearFicha(personaje) {
  const tarjeta = document.createElement("article");
  tarjeta.id = "tarjeta-personaje";

  const titulo = document.createElement("h3");
  titulo.textContent = personaje.name || "Personaje";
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

async function consultarFicha(id, boton) {
  estadoFicha.textContent = "Consultando la ficha...";
  detallePersonaje.replaceChildren();
  boton.disabled = true;
  tituloFicha.scrollIntoView({ behavior: "smooth", block: "start" });

  try {
    const respuesta = await fetch(`${API_PERSONAJES}/${encodeURIComponent(id)}`);
    if (!respuesta.ok) {
      throw new Error("No se pudo consultar la ficha.");
    }

    const personaje = await respuesta.json();
    detallePersonaje.append(crearFicha(personaje));
    estadoFicha.textContent = "Ficha cargada desde la API.";
    botonVolverCatalogo.hidden = false;
  } catch (error) {
    estadoFicha.textContent = "No se pudo cargar esta ficha ahora. Revisá tu conexión e intentá nuevamente.";
  } finally {
    boton.disabled = false;
  }
}

formularioPersonaje.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mostrarPersonajes();
});

busquedaPersonaje.addEventListener("input", mostrarPersonajes);
filtroElemento.addEventListener("change", mostrarPersonajes);
filtroArma.addEventListener("change", mostrarPersonajes);

listaPersonajes.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-personaje-id]");
  if (boton) {
    consultarFicha(boton.dataset.personajeId, boton);
  }
});

botonVolverCatalogo.addEventListener("click", function () {
  tituloCatalogo.scrollIntoView({ behavior: "smooth", block: "start" });
});

async function cargarPersonajes() {
  try {
    const respuesta = await fetch(`${API_PERSONAJES}?details=true`);
    if (!respuesta.ok) {
      throw new Error("No se pudo consultar el catálogo.");
    }

    const datos = await respuesta.json();
    const lista = Array.isArray(datos.characters) ? datos.characters : [];

    personajes = lista.filter(function (personaje) {
      return personaje && typeof personaje.key === "string" && typeof personaje.name === "string";
    }).map(function (personaje) {
      return { ...personaje, id: personaje.key };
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
