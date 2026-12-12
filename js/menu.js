const botonMenu = document.querySelector("#boton-menu");
const menuPrincipal = document.querySelector("#menu-principal");
const botonesSubmenu = document.querySelectorAll(".boton-submenu");

botonMenu.addEventListener("click", function () {
  const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";
  botonMenu.setAttribute("aria-expanded", !menuAbierto);
  botonMenu.setAttribute("aria-label", menuAbierto ? "Abrir menú principal" : "Cerrar menú principal");
  menuPrincipal.classList.toggle("menu-abierto");
});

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
