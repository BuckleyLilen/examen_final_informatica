// Capturamos el formulario, los campos y sus mensajes.
const formularioContacto = document.querySelector("#formulario-contacto");
const campoNombre = document.querySelector("#nombre");
const campoCorreo = document.querySelector("#correo");
const campoTema = document.querySelector("#tema");
const campoPregunta = document.querySelector("#pregunta");
const errorNombre = document.querySelector("#error-nombre");
const errorCorreo = document.querySelector("#error-correo");
const errorTema = document.querySelector("#error-tema");
const errorPregunta = document.querySelector("#error-pregunta");
const mensajeError = document.querySelector("#mensaje-error");

function validarNombre() {
  const nombreOriginal = campoNombre.value;
  campoNombre.value = nombreOriginal.replace(/[0-9]/g, "");

  if (nombreOriginal !== campoNombre.value) {
    errorNombre.textContent = "El nombre no puede contener números.";
    campoNombre.setAttribute("aria-invalid", "true");
    return false;
  }

  if (campoNombre.value.trim() === "") {
    errorNombre.textContent = "Campo obligatorio.";
    campoNombre.setAttribute("aria-invalid", "true");
    return false;
  }

  errorNombre.textContent = "";
  campoNombre.setAttribute("aria-invalid", "false");
  return true;
}

function validarCorreo() {
  const correo = campoCorreo.value.trim();
  const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (correo === "") {
    errorCorreo.textContent = "Campo obligatorio.";
    campoCorreo.setAttribute("aria-invalid", "true");
    return false;
  }

  if (!expresionCorreo.test(correo)) {
    errorCorreo.textContent = "Ingresá un correo electrónico válido.";
    campoCorreo.setAttribute("aria-invalid", "true");
    return false;
  }

  errorCorreo.textContent = "";
  campoCorreo.setAttribute("aria-invalid", "false");
  return true;
}

function validarTema() {
  if (campoTema.value === "") {
    errorTema.textContent = "Campo obligatorio.";
    campoTema.setAttribute("aria-invalid", "true");
    return false;
  }

  errorTema.textContent = "";
  campoTema.setAttribute("aria-invalid", "false");
  return true;
}

function validarPregunta() {
  if (campoPregunta.value.trim() === "") {
    errorPregunta.textContent = "Campo obligatorio.";
    campoPregunta.setAttribute("aria-invalid", "true");
    return false;
  }

  errorPregunta.textContent = "";
  campoPregunta.setAttribute("aria-invalid", "false");
  return true;
}

campoNombre.addEventListener("input", validarNombre);
campoCorreo.addEventListener("input", validarCorreo);
campoTema.addEventListener("change", validarTema);
campoPregunta.addEventListener("input", validarPregunta);

formularioContacto.addEventListener("submit", function (evento) {
  let primerCampoInvalido = null;

  if (!validarNombre()) {
    primerCampoInvalido = campoNombre;
  }
  if (!validarCorreo() && primerCampoInvalido === null) {
    primerCampoInvalido = campoCorreo;
  }
  if (!validarTema() && primerCampoInvalido === null) {
    primerCampoInvalido = campoTema;
  }
  if (!validarPregunta() && primerCampoInvalido === null) {
    primerCampoInvalido = campoPregunta;
  }

  if (primerCampoInvalido !== null) {
    evento.preventDefault();
    mensajeError.textContent = "Revisá los campos marcados antes de enviar.";
    primerCampoInvalido.focus();
  } else {
    mensajeError.textContent = "";
  }
});
