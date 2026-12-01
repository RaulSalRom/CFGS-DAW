const tarjeta = document.querySelector("#tarjeta");
const btnOscuro = document.querySelector("#btn-oscuro");

function cambiarEstado(nuevoEstado, texto) {
  for (const estado of ["estado-pendiente", "estado-completado", "estado-error"]) {
    if (estado !== nuevoEstado && tarjeta.classList.contains(estado)) {
      tarjeta.classList.replace(estado, nuevoEstado);
    }
  }
  tarjeta.textContent = texto;
}

btnOscuro.addEventListener("click", () => {
  document.body.classList.toggle("modo-oscuro");
  btnOscuro.textContent = document.body.classList.contains("modo-oscuro")
    ? "Modo Claro"
    : "Modo Oscuro";
});

document.querySelector("#btn-ocultar").addEventListener("click", () => {
  tarjeta.classList.toggle("oculto");
});

document.querySelector("#btn-exito").addEventListener("click", () => {
  cambiarEstado("estado-completado", "Estado actual: ¡Tarea completada!");
});

document.querySelector("#btn-error").addEventListener("click", () => {
  cambiarEstado("estado-error", "Estado actual: Error en la tarea.");
});

document.querySelector("#btn-borde").addEventListener("click", () => {
  if (tarjeta.classList.contains("resaltado")) {
    tarjeta.classList.remove("resaltado");
  } else {
    tarjeta.classList.add("resaltado");
  }
});

document.querySelector("#btn-reset").addEventListener("click", () => {
  tarjeta.className = "caja estado-pendiente";
  tarjeta.textContent = "Estado actual: Tarea pendiente de revisión.";
});
