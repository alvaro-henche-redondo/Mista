// Validación del formulario de contacto. No se envía ni se guarda ningún dato.
const formulario = document.querySelector("#formulario");
const confirmacion = document.querySelector("#confirmacion");
const mensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");
const campos = formulario.querySelectorAll("[required]");

const avisosVacio = {
  nombre: "Escribe tu nombre.",
  correo: "Escribe tu correo electrónico.",
  motivo: "Elige una opción.",
  mensaje: "Escribe tu mensaje.",
  privacidad: "Tienes que aceptar para continuar."
};

// Devuelve el texto del error, o una cadena vacía si el campo está bien
function buscarError(campo) {
  const valor = campo.value.trim();
  if (campo.type === "checkbox") return campo.checked ? "" : avisosVacio[campo.id];
  if (valor === "") return avisosVacio[campo.id];
  if (campo.id === "correo" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
    return "Revisa el correo: debe parecerse a nombre@empresa.com.";
  }
  if (campo.id === "mensaje" && valor.length < 10) return "Cuéntanos un poco más (mínimo 10 caracteres).";
  return "";
}

function validar(campo) {
  const error = buscarError(campo);
  document.querySelector("#error-" + campo.id).textContent = error;
  campo.setAttribute("aria-invalid", error !== "");
  return error === "";
}

function actualizarContador() {
  const quedan = mensaje.maxLength - mensaje.value.length;
  contador.textContent = quedan === 1 ? "Queda 1 carácter" : `Quedan ${quedan} caracteres`;
}

// Con JavaScript usamos nuestros avisos en lugar de los del navegador
formulario.noValidate = true;
formulario.querySelector("button").disabled = false;
actualizarContador();
mensaje.addEventListener("input", actualizarContador);

// Un enlace como contacto.html?motivo=demo deja ese motivo ya elegido
const motivo = new URLSearchParams(location.search).get("motivo");
if ([...formulario.motivo.options].some((opcion) => opcion.value === motivo)) {
  formulario.motivo.value = motivo;
}

// Si un campo ya tiene un error, se vuelve a comprobar mientras se corrige
campos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") validar(campo);
  });
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const conError = [...campos].filter((campo) => !validar(campo));
  if (conError.length > 0) {
    conError[0].focus();
    return;
  }
  // textContent evita que se interprete como HTML lo que escriba el usuario
  document.querySelector("#confirmacion-nombre").textContent = ", " + formulario.nombre.value.trim();
  formulario.hidden = true;
  confirmacion.hidden = false;
  confirmacion.focus();
});

document.querySelector("#otro-mensaje").addEventListener("click", () => {
  formulario.reset();
  actualizarContador();
  confirmacion.hidden = true;
  formulario.hidden = false;
  formulario.nombre.focus();
});
