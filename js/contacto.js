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

//valida que los campos estén completos y nocontengan caracteres no permitidos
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

//Se activa la validacion cuando el usuario selecciona la opcion
campoNombre.addEventListener("input", validarNombre);
campoCorreo.addEventListener("input", validarCorreo);
campoTema.addEventListener("change", validarTema);
campoPregunta.addEventListener("input", validarPregunta);

//Valida los datos para permitirle al usuario enviar el form
formularioContacto.addEventListener("submit", function (evento) {
  evento.preventDefault();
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
    mensajeError.textContent = "Revisá los campos marcados antes de enviar.";
    primerCampoInvalido.focus();
  } else {
    mensajeError.textContent = "";
    const claveAcceso = formularioContacto.querySelector('input[name="access_key"]').value;
    if (claveAcceso === "REEMPLAZAR_CON_TU_CLAVE_DE_WEB3FORMS") {
      mensajeError.textContent = "Falta configurar la clave de envío del formulario.";
      return;
    }

    const botonEnviar = formularioContacto.querySelector('button[type="submit"]');
    botonEnviar.disabled = true;
    botonEnviar.textContent = "Enviando...";
    const controladorEnvio = new AbortController();
    const limiteDeEspera = setTimeout(function () {
      controladorEnvio.abort();
    }, 20000);

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(Object.fromEntries(new FormData(formularioContacto))),
      signal: controladorEnvio.signal
    })
      .then((respuesta) => respuesta.json())
      .then((resultado) => {
        if (resultado.success === true) {
          mensajeError.textContent = "¡Listo! Tu pregunta fue enviada.";
          formularioContacto.reset();
        } else {
          mensajeError.textContent = resultado.message || "No se pudo enviar. Revisá la configuración del formulario.";
        }
      })
      .catch((error) => {
        if (error.name === "AbortError") {
          mensajeError.textContent = "El servicio tardó demasiado en responder. Revisá tu correo antes de volver a enviar para evitar duplicar la consulta.";
        } else {
          mensajeError.textContent = "No se pudo conectar para enviar. Revisá tu conexión e intentá de nuevo.";
        }
      })
      .finally(() => {
        clearTimeout(limiteDeEspera);
        botonEnviar.disabled = false;
        botonEnviar.textContent = "Enviar pregunta";
      });
  }
});
