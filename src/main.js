import "../sass/styles.scss";

// Menú móvil: abre/cierra el desplegable y mantiene aria-expanded
const toggle = document.querySelector(".navbar__toggle");
const menu = document.querySelector("#menu");

if (toggle && menu) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  
  // Inicializa el estado abierto/cerrado del menú
  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Cierra al pulsar un enlace o Escape
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}
