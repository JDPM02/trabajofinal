// El evento "submit" solo se dispara si la validación nativa HTML5 fue superada
const formulario = document.querySelector("#formulario");
const confirmacion = document.querySelector("#confirmacion");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // Simulación: no se envía ni se almacena nada

  const nombre = formulario.elements.nombre.value.trim();
  const actividad = formulario.elements.actividad.value;

  confirmacion.textContent = `Listo, ${nombre}. Quedaste inscrito en "${actividad}".`;
  confirmacion.hidden = false;
  formulario.reset();
});

formulario.addEventListener("input", () => {
  confirmacion.hidden = true;
});
