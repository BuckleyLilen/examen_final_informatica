//Se declaran los selectores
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

//crea una lista vacía para los personajes
let personajes = [];

function crearOpcion(select, valor, texto) {
  const opcion = document.createElement("option");
  opcion.value = valor;
  opcion.textContent = texto;
  select.append(opcion);
}

//retorna una lista con los personajes segun el filtro aplicado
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

//Arma las fichas del catalogo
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

//Se cargan las variables con los datos ingrasados por el usuario (por los filtros)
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

//La función crea la ficha del personaje seleccionado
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

  //controla si puede acceder a la API
  try {
    const respuesta = await fetch(`${API_PERSONAJES}/${encodeURIComponent(id)}`);
   //verifica si se obtubo una respuesta
    if (!respuesta.ok) {
      throw new Error("No se pudo consultar la ficha.");
    }

    //espera hasta que obtiene una respuesta
    const personaje = await respuesta.json();
    //crea la ficha del personaje y la carga en la estructura donde almacena todas la fichas
    detallePersonaje.append(crearFicha(personaje));
    estadoFicha.textContent = "Ficha cargada desde la API.";
    botonVolverCatalogo.hidden = false;
  } catch (error) {
    estadoFicha.textContent = "No se pudo cargar esta ficha ahora. Revisá tu conexión e intentá nuevamente.";
  } finally {
    boton.disabled = false;
  }
}

//Al seleccionar un elemento evita que se recargue la pagina pero actualiza el formulario
formularioPersonaje.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mostrarPersonajes();
});

//Fitros elegidos por el usuario
busquedaPersonaje.addEventListener("input", mostrarPersonajes);
filtroElemento.addEventListener("change", mostrarPersonajes);
filtroArma.addEventListener("change", mostrarPersonajes);

//El boton ver ficha te lleva a la ficha seleccionada
listaPersonajes.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-personaje-id]");
  if (boton) {
    consultarFicha(boton.dataset.personajeId, boton);
  }
});

//boton volver al inicio
botonVolverCatalogo.addEventListener("click", function () {
  tituloCatalogo.scrollIntoView({ behavior: "smooth", block: "start" });
});

async function cargarPersonajes() {
 //Verifica si puede acceder a la API
  try {
    //Await espera la respuesta antes de continuar
    const respuesta = await fetch(`${API_PERSONAJES}?details=true`);
    //comprueba que la solicitud tenga exito
    if (!respuesta.ok) {
      throw new Error("No se pudo consultar el catálogo.");
    }

    //almacena la informacion del json en un objeto datos
    const datos = await respuesta.json();
    //lo transforma en una lista
    const lista = Array.isArray(datos.characters) ? datos.characters : [];

    //aplica filtros segun lo que selecciona el usuario
    personajes = lista.filter(function (personaje) {
      return personaje && typeof personaje.key === "string" && typeof personaje.name === "string";
    //crea una copia de cada personaje en un map y le agrega un ID
    }).map(function (personaje) {
      return { ...personaje, id: personaje.key };
    //ordena la lista por nombre
    }).sort(function (a, b) {
      return a.name.localeCompare(b.name, "es");
    });

    //controla que se hayan cargado personajes
    if (personajes.length === 0) {
      throw new Error("La API no devolvió personajes.");
    }

    //muestra los resultados segun los filtros en pantalla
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