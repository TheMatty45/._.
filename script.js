let mensajes = [];

const params = new URLSearchParams(location.search);
// Para probar: index.html?fecha=2026-12-03
const hoy = params.has("fecha")
  ? new Date(params.get("fecha") + "T00:00:00")
  : new Date();

const calendario = document.getElementById("calendario");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalFoto = document.getElementById("modal-foto");
const modalMensaje = document.getElementById("modal-mensaje");

function abrirModal(n) {
  modalTitulo.textContent = "Día " + n;
  modalFoto.src = `fotos/dia${n}.jpg`;
  modalFoto.alt = "Foto del día " + n;
  modalMensaje.textContent = mensajes[n - 1] ?? "";
  modal.classList.remove("oculto");
}

function cerrarModal() {
  modal.classList.add("oculto");
}

for (let n = 1; n <= 24; n++) {
  const fila = Math.floor((n - 1) / 6);
  const columna = (n - 1) % 6;

  const casilla = document.createElement("div");
  casilla.className = "casilla";
  casilla.style.backgroundPosition =
    `${(columna / 5) * 100}% ${(fila / 3) * 100}%`;

  const fechaApertura = new Date(hoy.getFullYear(), 11, n); // mes 11 = diciembre
  if (hoy >= fechaApertura) {
    casilla.classList.add("abierta");
    casilla.addEventListener("click", () => abrirModal(n));
  }

  const numero = document.createElement("span");
  numero.textContent = n;
  casilla.appendChild(numero);

  calendario.appendChild(casilla);
}

document.getElementById("cerrar").addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) cerrarModal(); // clic fuera de la tarjeta
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarModal();
});