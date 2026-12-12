// Preguntas basadas en las reacciones explicadas en la guía de Combate. 
// Una lista que contiene las preguntas de la trivia (la estructura contiene pregunta - 
// posibles respuestas - respuesta correcta - explicación - pista)
const preguntas = [
  {
    consigna: "Hydro + Cryo",
    opciones: ["Vaporización", "Congelación", "Florecimiento"],
    correcta: "Congelación",
    explicacion: "Hydro y Cryo pueden dejar inmóvil a un enemigo durante un tiempo.",
    pista: "Hydro y Cryo pueden dejar a un enemigo inmóvil por un tiempo."
  },
  {
    consigna: "Pyro + Hydro",
    opciones: ["Florecimiento", "Vaporización", "Congelación"],
    correcta: "Vaporización",
    explicacion: "Vaporización aumenta el daño del ataque que activa la reacción. El orden de aplicación influye en el resultado.",
    pista: "Esta reacción aumenta el daño del ataque que la activa."
  },
  {
    consigna: "Dendro + Hydro",
    opciones: ["Vaporización", "Florecimiento", "Congelación"],
    correcta: "Florecimiento",
    explicacion: "Florecimiento genera núcleos Dendro que pueden reaccionar de otras maneras.",
    pista: "La combinación genera núcleos Dendro."
  },
  {
    consigna: "¿Qué reacción puede dejar inmóvil a un enemigo?",
    opciones: ["Vaporización", "Congelación", "Florecimiento"],
    correcta: "Congelación",
    explicacion: "Congelación puede dejar inmóvil a un enemigo durante un tiempo.",
    pista: "Se produce al combinar Hydro y Cryo."
  },
  {
    consigna: "¿Qué reacción aumenta el daño del ataque que la activa?",
    opciones: ["Florecimiento", "Vaporización", "Congelación"],
    correcta: "Vaporización",
    explicacion: "Vaporización aumenta el daño del ataque que activa la reacción.",
    pista: "Se produce al combinar Pyro y Hydro."
  },
  {
    consigna: "¿Qué reacción genera núcleos Dendro?",
    opciones: ["Congelación", "Vaporización", "Florecimiento"],
    correcta: "Florecimiento",
    explicacion: "Florecimiento genera núcleos Dendro que pueden reaccionar de otras maneras.",
    pista: "Se produce al combinar Dendro y Hydro."
  },
  {
    consigna: "¿Qué combinación produce Congelación?",
    opciones: ["Hydro + Cryo", "Pyro + Hydro", "Dendro + Hydro"],
    correcta: "Hydro + Cryo",
    explicacion: "Hydro y Cryo pueden dejar inmóvil a un enemigo durante un tiempo.",
    pista: "Esta combinación puede dejar inmóvil a un enemigo."
  },
  {
    consigna: "¿Qué combinación produce Vaporización?",
    opciones: ["Dendro + Hydro", "Pyro + Hydro", "Hydro + Cryo"],
    correcta: "Pyro + Hydro",
    explicacion: "Vaporización aumenta el daño del ataque que activa la reacción. El orden de aplicación influye en el resultado.",
    pista: "Esta reacción aumenta el daño del ataque que la activa."
  },
  {
    consigna: "¿Qué combinación produce Florecimiento?",
    opciones: ["Pyro + Hydro", "Hydro + Cryo", "Dendro + Hydro"],
    correcta: "Dendro + Hydro",
    explicacion: "Florecimiento genera núcleos Dendro que pueden reaccionar de otras maneras.",
    pista: "Esta combinación genera núcleos Dendro."
  }
];

//Recibe la lista de preguntas y la devuelve mezclada
function mezclarElementos(elementos) {
  const elementosMezclados = elementos.slice();

  //recorre la lista elemento por elemento , genera un num aleatorio entre 0 y el length de la lista
  for (let indice = elementosMezclados.length - 1; indice > 0; indice--) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
    const elementoTemporal = elementosMezclados[indice];
    elementosMezclados[indice] = elementosMezclados[indiceAleatorio];
    elementosMezclados[indiceAleatorio] = elementoTemporal;
  }

  return elementosMezclados;
}

//Elementos en pantalla de la trivia
const progresoPregunta = document.getElementById("progreso-pregunta");
const combinacionElemental = document.getElementById("combinacion-elemental");
const opcionesReaccion = document.querySelectorAll(".opcion-reaccion");
const mensajeRespuesta = document.getElementById("mensaje-respuesta");
const puntajeMostrado = document.getElementById("puntaje");
const botonSiguiente = document.getElementById("siguiente-pregunta");
const listaOpciones = document.getElementById("opciones-reaccion");
const pistaElemental = document.getElementById("pista-elemental");
const figuraReaccion = document.getElementById("imagen-reaccion");
const ilustracionReaccion = document.getElementById("ilustracion-reaccion");
const nombreReaccion = document.getElementById("nombre-reaccion");

//Declara la variable y la inicializa (le da un valor inicial)
let preguntaActual = 0;
let preguntasDeLaPartida = mezclarElementos(preguntas);
let puntaje = 0;
let respondida = false;
let desafioTerminado = false;

//recibe la pregunta del usuario, a partir de una comb devuelve una reaccion
//compara lo que respondió el usuario con la reacción y devuelve V O F
function obtenerReaccion(pregunta) {
  const reaccionesPorCombinacion = {
    "Hydro + Cryo": "Congelación",
    "Pyro + Hydro": "Vaporización",
    "Dendro + Hydro": "Florecimiento"
  };
  return reaccionesPorCombinacion[pregunta.correcta] || pregunta.correcta;
} //verdadero o falso

//Llama a obtener reacción y le asigna una imagen a cada una
function mostrarImagenReaccion(pregunta) {
  const reaccion = obtenerReaccion(pregunta);
  const imagenes = {
    "Congelación": "../img/congelacion.jpg",
    "Vaporización": "../img/vaporización.jpg",
    "Florecimiento": "../img/florecimiento.jpg"
  };
  ilustracionReaccion.src = imagenes[reaccion];
  ilustracionReaccion.alt = `Ilustración de la reacción ${reaccion.toLowerCase()}`;
  nombreReaccion.textContent = `Reacción: ${reaccion}`;
  figuraReaccion.hidden = false;
}

//Llama a la función mezclar elementos que devuelve preguntas de la partida mixeadas
//Y muestra las preguntas de la lista recibida
function mostrarPregunta() {
  const pregunta = preguntasDeLaPartida[preguntaActual];

  //muestra la pregunta seleccionada
  progresoPregunta.textContent = `Pregunta ${preguntaActual + 1} de ${preguntasDeLaPartida.length}`;
  combinacionElemental.textContent = pregunta.consigna;
  pistaElemental.textContent = pregunta.pista;
  mensajeRespuesta.textContent = "";
  figuraReaccion.hidden = true;
  botonSiguiente.disabled = true;
  botonSiguiente.textContent = "Siguiente pregunta";
  respondida = false;

  const opcionesMezcladas = mezclarElementos(pregunta.opciones);

  //Propiedades del boton
  opcionesReaccion.forEach(function (boton, indice) {
    boton.textContent = opcionesMezcladas[indice];
    boton.disabled = false;
    boton.removeAttribute("aria-pressed");
  });
}

//Controla que la pregunta esté respondida o que no sea la ultima
//para pasar a la siguiente
opcionesReaccion.forEach(function (boton) {
  boton.addEventListener("click", function () {
    if (respondida || desafioTerminado) {
      return;
    }

    //verifica si la respuesta es correcta 
    respondida = true;
    const pregunta = preguntasDeLaPartida[preguntaActual];
    const respuestaCorrecta = boton.textContent === pregunta.correcta;

    //reseteo de propiedades del botón
    opcionesReaccion.forEach(function (opcion) {
      opcion.disabled = true;
    });
    boton.setAttribute("aria-pressed", "true");

    //si la respuesta es correcta incrementa en 1 el puntaje
    if (respuestaCorrecta) {
      puntaje = puntaje + 1;
      puntajeMostrado.textContent = puntaje;
      mensajeRespuesta.textContent = `¡Correcto! ${pregunta.explicacion}`;
    } else {
      mensajeRespuesta.textContent = `Todavía no. La respuesta correcta es ${pregunta.correcta}. ${pregunta.explicacion}`;
    }

    //Muestra la respuesta junto con su imagen 
    mostrarImagenReaccion(pregunta);
    botonSiguiente.disabled = false;
    if (preguntaActual === preguntasDeLaPartida.length - 1) {
      botonSiguiente.textContent = "Ver resultado";
    }
  });
});

//Cuando finaliza el desafio se reinicia la partida
botonSiguiente.addEventListener("click", function () {
  if (desafioTerminado) {
    preguntaActual = 0;
    preguntasDeLaPartida = mezclarElementos(preguntas);
    puntaje = 0;
    puntajeMostrado.textContent = puntaje;
    desafioTerminado = false;
    listaOpciones.hidden = false;
    mostrarPregunta();
    return;
  }

  //Controla si no se repondió la ultima pregunta se incrementa el contadot de preguntas y pasa a la siguiente
  if (preguntaActual < preguntasDeLaPartida.length - 1) {
    preguntaActual = preguntaActual + 1;
    mostrarPregunta();
    return;
  }

  //Cuando finaliza el juego muestra los mensajes al usuario
  desafioTerminado = true;
  progresoPregunta.textContent = "Resultado final";
  combinacionElemental.textContent = "Desafío completado";
  mensajeRespuesta.textContent = `Terminaste el desafío con ${puntaje} de ${preguntasDeLaPartida.length} respuestas correctas.`;
  listaOpciones.hidden = true;
  botonSiguiente.textContent = "Volver a jugar";
});

mostrarPregunta();
