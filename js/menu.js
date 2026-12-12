//Declara los botones
const botonMenu = document.querySelector("#boton-menu");
const menuPrincipal = document.querySelector("#menu-principal");
const botonesSubmenu = document.querySelectorAll(".boton-submenu");

//Lo suscribe al evento click
botonMenu.addEventListener("click", function () {
  const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";
  botonMenu.setAttribute("aria-expanded", !menuAbierto);
  botonMenu.setAttribute("aria-label", menuAbierto ? "Abrir menú principal" : "Cerrar menú principal");
  menuPrincipal.classList.toggle("menu-abierto");
});

//Sucribe al evento click al submenu
botonesSubmenu.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const submenu = document.getElementById(boton.getAttribute("aria-controls"));
    const submenuAbierto = boton.getAttribute("aria-expanded") === "true";

    botonesSubmenu.forEach(function (otroBoton) {
      const otroSubmenu = document.getElementById(otroBoton.getAttribute("aria-controls"));
      otroBoton.setAttribute("aria-expanded", "false");
      otroBoton.setAttribute("aria-label", `Mostrar opciones de ${otroBoton.parentElement.querySelector("a").textContent}`);
      otroSubmenu.classList.remove("submenu-abierto");
    });

    if (!submenuAbierto) {
      boton.setAttribute("aria-expanded", "true");
      boton.setAttribute("aria-label", `Ocultar opciones de ${boton.parentElement.querySelector("a").textContent}`);
      submenu.classList.add("submenu-abierto");
    }
  });
});

//Boton de volver arriba
const botonVolverArriba = document.createElement("button");
botonVolverArriba.type = "button";
botonVolverArriba.className = "boton-volver-arriba";
botonVolverArriba.setAttribute("aria-label", "Volver arriba");
botonVolverArriba.title = "Volver arriba";
botonVolverArriba.textContent = "↑";
botonVolverArriba.hidden = true;
document.body.appendChild(botonVolverArriba);

//permite a la ventana el scroll para volver arriba
window.addEventListener("scroll", function () {
  botonVolverArriba.hidden = window.scrollY < 300;
}, { passive: true });

botonVolverArriba.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
});
