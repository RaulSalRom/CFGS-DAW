const lista = document.getElementById("listaTareas");
const campo = document.getElementById("nuevaTarea");

function crearTarea(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  return li;
}

function insertarTarea(metodo) {
  const texto = campo.value.trim();
  if (!texto) return;
  lista[metodo](crearTarea(texto));
  campo.value = "";
  campo.focus();
}

document.getElementById("btnFinal").addEventListener("click", () => insertarTarea("append"));
document.getElementById("btnPrincipio").addEventListener("click", () => insertarTarea("prepend"));

document.getElementById("btnReiniciar").addEventListener("click", () => {
  lista.replaceChildren(crearTarea("Lista reiniciada"));
});
