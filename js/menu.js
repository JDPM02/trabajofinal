// Menú hamburguesa (compartido por ambas páginas)
const botonMenu = document.querySelector(".hamburguesa");
const menu = document.querySelector("#menu");

function cambiarMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  botonMenu.setAttribute("aria-expanded", String(abrir));
  botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

botonMenu.addEventListener("click", () => {
  cambiarMenu(!menu.classList.contains("abierto"));
});

menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) cambiarMenu(false);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cambiarMenu(false);
});
