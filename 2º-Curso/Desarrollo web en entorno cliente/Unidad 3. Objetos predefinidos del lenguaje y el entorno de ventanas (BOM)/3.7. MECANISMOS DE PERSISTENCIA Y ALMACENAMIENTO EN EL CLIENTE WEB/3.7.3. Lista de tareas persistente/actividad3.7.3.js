const CLAVE_TAREAS = "tareas_clase_ud3";
const input = document.getElementById("inputTarea");
const lista = document.getElementById("listaTareas");

function leerTareas() {
  const raw = localStorage.getItem(CLAVE_TAREAS);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function renderizarTareas(tareas) {
  const items = tareas.map((texto) => {
    const li = document.createElement("li");
    li.textContent = texto;
    return li;
  });
  lista.replaceChildren(...items);
}

document.getElementById("btnAgregar").addEventListener("click", () => {
  const texto = input.value.trim();
  if (!texto) return;

  const tareas = leerTareas();
  tareas.push(texto);
  localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));

  renderizarTareas(tareas);
  input.value = "";
  input.focus();
});

document.getElementById("btnLimpiar").addEventListener("click", () => {
  localStorage.removeItem(CLAVE_TAREAS);
  lista.replaceChildren();
});

renderizarTareas(leerTareas());
