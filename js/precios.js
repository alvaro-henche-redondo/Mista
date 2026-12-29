// Cambia los precios entre pago mensual y anual en precios.html.
const botones = document.querySelectorAll(".periodo button");
const precios = document.querySelectorAll(".precio");

botones.forEach((pulsado) => {
  pulsado.addEventListener("click", () => {
    const periodo = pulsado.dataset.periodo; // "mensual" o "anual"

    // Cada precio guarda sus dos textos en data-mensual y data-anual
    precios.forEach((precio) => {
      precio.textContent = precio.dataset[periodo];
    });

    // Marca como activo solo el botón pulsado
    botones.forEach((b) => b.setAttribute("aria-pressed", b === pulsado));
  });
});
