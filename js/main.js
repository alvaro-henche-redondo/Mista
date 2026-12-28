// Menú adaptable al móvil. Este archivo se carga en todas las páginas.
document.documentElement.classList.add("js");

const boton = document.querySelector(".menu-boton");
const menu = document.querySelector("#menu");

boton.addEventListener("click", () => {
  // toggle devuelve true si la clase queda puesta, es decir, si el menú se abre
  const abierto = menu.classList.toggle("abierto");
  boton.setAttribute("aria-expanded", abierto);
});
