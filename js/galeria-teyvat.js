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

// Abrimos cada imagen en una ventana ampliada.
const visorGaleria = document.querySelector("#visor-galeria");
const imagenAmpliada = document.querySelector("#imagen-ampliada");
const tituloVisor = document.querySelector("#titulo-visor");
const botonCerrarVisor = document.querySelector("#cerrar-visor");
const botonesPostales = document.querySelectorAll(".boton-postal");
const botonPostalAnterior = document.querySelector("#postal-anterior");
const botonPostalSiguiente = document.querySelector("#postal-siguiente");
const contadorPostales = document.querySelector("#contador-postales");
let postalesVisibles = [];
let indicePostalActual = 0;

function mostrarPostal(indice) {
  indicePostalActual = (indice + postalesVisibles.length) % postalesVisibles.length;
  const botonActual = postalesVisibles[indicePostalActual];
  const imagenPostal = botonActual.querySelector("img");
  imagenAmpliada.src = imagenPostal.src;
  imagenAmpliada.alt = imagenPostal.alt;
  tituloVisor.innerText = botonActual.dataset.titulo;
  contadorPostales.innerText = (indicePostalActual + 1) + " / " + postalesVisibles.length;
}

botonesPostales.forEach(function (boton) {
  boton.addEventListener("click", function () {
    postalesVisibles = Array.from(botonesPostales).filter(function (otraPostal) {
      return !otraPostal.closest(".postal-teyvat").hidden;
    });
    indicePostalActual = postalesVisibles.indexOf(boton);
    mostrarPostal(indicePostalActual);
    visorGaleria.showModal();
    botonPostalAnterior.focus();
  });
});

botonPostalAnterior.addEventListener("click", function () {
  mostrarPostal(indicePostalActual - 1);
});

botonPostalSiguiente.addEventListener("click", function () {
  mostrarPostal(indicePostalActual + 1);
});

visorGaleria.addEventListener("keydown", function (evento) {
  if (evento.key === "ArrowLeft") {
    mostrarPostal(indicePostalActual - 1);
  }

  if (evento.key === "ArrowRight") {
    mostrarPostal(indicePostalActual + 1);
  }
});

botonCerrarVisor.addEventListener("click", function () {
  visorGaleria.close();
});

visorGaleria.addEventListener("click", function (evento) {
  if (evento.target === visorGaleria) {
    visorGaleria.close();
  }
});
