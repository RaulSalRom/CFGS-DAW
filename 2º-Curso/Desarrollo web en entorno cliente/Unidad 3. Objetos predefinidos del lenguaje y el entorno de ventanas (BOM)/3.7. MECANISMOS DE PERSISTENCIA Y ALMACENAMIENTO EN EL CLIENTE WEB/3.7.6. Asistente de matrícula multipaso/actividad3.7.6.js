const CLAVE_PASO1 = "matricula_paso1";
const CLAVE_PASO2 = "matricula_paso2";
const CLAVE_FASE = "matricula_fase";

const fase1 = document.getElementById("fase1");
const fase2 = document.getElementById("fase2");
const resumen = document.getElementById("resumen");
const mensajeError = document.getElementById("mensajeError");
const inputNombre = document.getElementById("nombre");
const inputDni = document.getElementById("dni");
const checksModulos = Array.from(document.querySelectorAll('input[name="modulo"]'));

function leerJson(clave) {
  const raw = sessionStorage.getItem(clave);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function mostrarFase(numero) {
  fase1.hidden = numero !== 1;
  fase2.hidden = numero !== 2;
  sessionStorage.setItem(CLAVE_FASE, String(numero));
}

function guardarModulosSeleccionados() {
  const seleccionados = checksModulos.filter((c) => c.checked).map((c) => c.value);
  sessionStorage.setItem(CLAVE_PASO2, JSON.stringify(seleccionados));
  return seleccionados;
}

document.getElementById("btnSiguiente").addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const dni = inputDni.value.trim();

  if (!nombre || !dni) {
    mensajeError.textContent = "Completa Nombre y DNI antes de continuar.";
    return;
  }

  mensajeError.textContent = "";
  resumen.hidden = true;
  sessionStorage.setItem(CLAVE_PASO1, JSON.stringify({ nombre, dni }));
  mostrarFase(2);
});

document.getElementById("btnAtras").addEventListener("click", () => {
  mensajeError.textContent = "";
  const datos1 = leerJson(CLAVE_PASO1);
  if (datos1) {
    inputNombre.value = datos1.nombre || "";
    inputDni.value = datos1.dni || "";
  }
  mostrarFase(1);
});

checksModulos.forEach((check) => {
  check.addEventListener("change", guardarModulosSeleccionados);
});

document.getElementById("btnConfirmar").addEventListener("click", () => {
  const datos1 = leerJson(CLAVE_PASO1);
  const modulos = guardarModulosSeleccionados();

  if (!datos1) {
    mostrarFase(1);
    return;
  }
  if (modulos.length === 0) {
    mensajeError.textContent = "Selecciona al menos un módulo.";
    return;
  }

  mensajeError.textContent = "";
  const filas = [
    ["Nombre", datos1.nombre],
    ["DNI", datos1.dni],
    ["Módulos solicitados", modulos.join(", ")]
  ];

  const nodos = filas.flatMap(([clave, valor]) => {
    const dt = document.createElement("dt");
    dt.textContent = clave;
    const dd = document.createElement("dd");
    dd.textContent = valor;
    return [dt, dd];
  });

  resumen.replaceChildren(...nodos);
  resumen.hidden = false;

  sessionStorage.removeItem(CLAVE_PASO1);
  sessionStorage.removeItem(CLAVE_PASO2);
  sessionStorage.removeItem(CLAVE_FASE);
  fase1.hidden = true;
  fase2.hidden = true;
});

function restaurarEstado() {
  const datos1 = leerJson(CLAVE_PASO1);
  const modulos = leerJson(CLAVE_PASO2);
  const faseGuardada = sessionStorage.getItem(CLAVE_FASE);

  if (datos1) {
    inputNombre.value = datos1.nombre || "";
    inputDni.value = datos1.dni || "";
  }
  if (Array.isArray(modulos)) {
    checksModulos.forEach((check) => {
      check.checked = modulos.includes(check.value);
    });
  }

  if (datos1 && faseGuardada === "2") {
    mostrarFase(2);
  } else {
    mostrarFase(1);
  }
}

restaurarEstado();
