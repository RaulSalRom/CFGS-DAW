const CLAVE_CITAS = "citas_pacientes";
const CLAVE_PREF = "citas_storage_preferido";

const selectorStorage = document.getElementById("tipo-storage");
const modal = document.getElementById("modal-paciente");
const form = document.getElementById("form-paciente");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const estadoAviso = document.getElementById("estado-aviso");

function obtenerAlmacen() {
  return selectorStorage.value === "sessionStorage" ? window.sessionStorage : window.localStorage;
}

function leerCitas() {
  const raw = obtenerAlmacen().getItem(CLAVE_CITAS);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function guardarCitas(citas) {
  obtenerAlmacen().setItem(CLAVE_CITAS, JSON.stringify(citas));
}

function renderizarTabla() {
  const citas = leerCitas();
  const filas = citas.map(({ id, nombre, especialidad, fecha }) => {
    const tr = document.createElement("tr");
    for (const valor of [String(id), nombre, especialidad, fecha]) {
      const td = document.createElement("td");
      td.textContent = valor;
      tr.appendChild(td);
    }
    return tr;
  });
  cuerpoTabla.replaceChildren(...filas);
}

async function notificarCitaGuardada(nombre, fecha) {
  const texto = `Cita guardada en ${selectorStorage.value} para ${nombre} el ${fecha}.`;
  estadoAviso.textContent = texto;

  if (!("Notification" in window)) return;

  let permiso = Notification.permission;
  if (permiso === "default") {
    permiso = await Notification.requestPermission();
  }
  if (permiso === "granted") {
    new Notification("Cita registrada", { body: texto });
  }
}

selectorStorage.addEventListener("change", () => {
  localStorage.setItem(CLAVE_PREF, selectorStorage.value);
  estadoAviso.textContent = `Almacenamiento cambiado a ${selectorStorage.value}.`;
  renderizarTabla();
});

document.getElementById("btn-abrir-modal").addEventListener("click", () => {
  form.reset();
  modal.showModal();
});

document.getElementById("btn-cancelar").addEventListener("click", () => {
  modal.close();
});

document.getElementById("btn-limpiar").addEventListener("click", () => {
  obtenerAlmacen().removeItem(CLAVE_CITAS);
  renderizarTabla();
  estadoAviso.textContent = `Citas eliminadas de ${selectorStorage.value}.`;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = new FormData(form);
  const nombre = String(datos.get("nombre") || "").trim();
  const especialidad = String(datos.get("especialidad") || "");
  const fecha = String(datos.get("fecha") || "");

  if (!nombre || !fecha) return;

  const citas = leerCitas();
  const siguienteId = citas.reduce((max, c) => Math.max(max, Number(c.id) || 0), 0) + 1;
  citas.push({ id: siguienteId, nombre, especialidad, fecha });
  guardarCitas(citas);
  renderizarTabla();

  form.reset();
  modal.close();
  notificarCitaGuardada(nombre, fecha);
});

const pref = localStorage.getItem(CLAVE_PREF);
if (pref === "sessionStorage" || pref === "localStorage") {
  selectorStorage.value = pref;
}
renderizarTabla();
