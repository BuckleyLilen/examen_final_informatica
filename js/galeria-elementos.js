// Seleccionamos los botones y los elementos donde mostramos la ficha.
const botonesElementos = document.querySelectorAll(".elemento-galeria");
const nombreElemento = document.querySelector("#nombre-elemento");
const descripcionElemento = document.querySelector("#descripcion-elemento");

botonesElementos.forEach(function (boton) {
  boton.addEventListener("click", function () {
    botonesElementos.forEach(function (otroBoton) {
      otroBoton.setAttribute("aria-pressed", "false");
    });

    boton.setAttribute("aria-pressed", "true");
    nombreElemento.innerText = boton.dataset.nombre;
    descripcionElemento.innerText = boton.dataset.descripcion;
  });
});
