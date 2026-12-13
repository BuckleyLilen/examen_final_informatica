// Filtramos las postales por nación.
const filtrosGaleria = document.querySelectorAll(".filtro-galeria");
const postalesGaleria = document.querySelectorAll(".postal-teyvat");

filtrosGaleria.forEach(function (filtro) {
  filtro.addEventListener("click", function () {
    const nacionElegida = filtro.dataset.filtro;
    filtrosGaleria.forEach(function (otroFiltro) {
      otroFiltro.setAttribute("aria-pressed", "false");
    });
    filtro.setAttribute("aria-pressed", "true");
    postalesGaleria.forEach(function (postal) {
      const mostrarTodas = nacionElegida === "todas";
      const coincideNacion = postal.dataset.nacion === nacionElegida;
      postal.hidden = !mostrarTodas && !coincideNacion;
    });
  });
});

// Bootstrap administra el modal y el carrusel de imágenes.
const visorGaleria = document.querySelector("#visor-galeria");
const carruselGaleria = document.querySelector("#carrusel-galeria");
const contenidoCarrusel = document.querySelector("#carrusel-galeria-contenido");
const tituloVisor = document.querySelector("#titulo-visor");
const contadorPostales = document.querySelector("#contador-postales");
const botonesPostales = document.querySelectorAll(".boton-postal");
const modalBootstrap = bootstrap.Modal.getOrCreateInstance(visorGaleria);
let carruselBootstrap = null;

function crearDiapositiva(boton, esActiva) {
  const imagenOriginal = boton.querySelector("img");
  const diapositiva = document.createElement("div");
  diapositiva.className = "carousel-item";
  if (esActiva) diapositiva.classList.add("active");
  const imagen = document.createElement("img");
  imagen.src = imagenOriginal.currentSrc || imagenOriginal.src;
  imagen.alt = imagenOriginal.alt;
  imagen.className = "imagen-carrusel-teyvat";
  diapositiva.appendChild(imagen);
  return diapositiva;
}

function actualizarContador() {
  const diapositivas = Array.from(contenidoCarrusel.querySelectorAll(".carousel-item"));
  const indiceActual = diapositivas.findIndex(function (diapositiva) {
    return diapositiva.classList.contains("active");
  });
  contadorPostales.innerText = (indiceActual + 1) + " / " + diapositivas.length;
}

botonesPostales.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const postalesVisibles = Array.from(botonesPostales).filter(function (otraPostal) {
      return !otraPostal.closest(".postal-teyvat").hidden;
    });
    const indiceSeleccionado = postalesVisibles.indexOf(boton);
    contenidoCarrusel.replaceChildren();
    postalesVisibles.forEach(function (postal, indice) {
      contenidoCarrusel.appendChild(crearDiapositiva(postal, indice === indiceSeleccionado));
    });
    tituloVisor.innerText = boton.dataset.titulo;
    actualizarContador();
    if (carruselBootstrap) carruselBootstrap.dispose();
    carruselBootstrap = new bootstrap.Carousel(carruselGaleria, {
      interval: false,
      keyboard: true,
      touch: true,
      wrap: true
    });
    modalBootstrap.show();
  });
});

//El carrusel se activa cuando el usuario selecciona una imagen
carruselGaleria.addEventListener("slid.bs.carousel", actualizarContador);
visorGaleria.addEventListener("hidden.bs.modal", function () {
  if (carruselBootstrap) {
    carruselBootstrap.dispose();
    carruselBootstrap = null;
  }
  contenidoCarrusel.replaceChildren();
});