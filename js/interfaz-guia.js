//Declara las variables
const opcionesInterfaz = document.querySelectorAll("[role='tab'][data-descripcion]");
const panelInterfaz = document.querySelector("#panel-interfaz");
const tituloInterfaz = document.querySelector("#titulo-interfaz");
const descripcionInterfaz = document.querySelector("#descripcion-interfaz");

function seleccionarOpcion(opcion, moverFoco) {
  opcionesInterfaz.forEach(function (otraOpcion) {
    const seleccionada = otraOpcion === opcion;
    otraOpcion.setAttribute("aria-selected", seleccionada);
    otraOpcion.setAttribute("tabindex", seleccionada ? "0" : "-1");
  });

  //llena las variables que declaro
  panelInterfaz.setAttribute("aria-labelledby", opcion.id);
  tituloInterfaz.textContent = opcion.dataset.titulo;
  descripcionInterfaz.textContent = opcion.dataset.descripcion;

  if (moverFoco) {
    opcion.focus();
  }
}

//suscribe a los botones al evento click
opcionesInterfaz.forEach(function (opcion, indice) {
  opcion.addEventListener("click", function () {
    seleccionarOpcion(opcion, false);
  });

  /*opcion.addEventListener("keydown", function (evento) {
    let nuevoIndice = indice;

    if (evento.key === "ArrowDown" || evento.key === "ArrowRight") {
      nuevoIndice = (indice + 1) % opcionesInterfaz.length;
    } else if (evento.key === "ArrowUp" || evento.key === "ArrowLeft") {
      nuevoIndice = (indice - 1 + opcionesInterfaz.length) % opcionesInterfaz.length;
    } else if (evento.key === "Home") {
      nuevoIndice = 0;
    } else if (evento.key === "End") {
      nuevoIndice = opcionesInterfaz.length - 1;
    } else {
      return;
    }

    evento.preventDefault();
    seleccionarOpcion(opcionesInterfaz[nuevoIndice], true);
  });*/
}); 
