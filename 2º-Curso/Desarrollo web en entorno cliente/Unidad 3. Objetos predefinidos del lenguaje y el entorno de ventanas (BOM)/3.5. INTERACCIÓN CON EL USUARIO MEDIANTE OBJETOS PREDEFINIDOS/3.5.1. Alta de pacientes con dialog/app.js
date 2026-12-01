const modal = document.getElementById("modal-paciente");
const form = document.getElementById("form-paciente");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const estadoAviso = document.getElementById("estado-aviso");
let siguienteId = 1;

function agregarFilaPaciente({ id, nombre, especialidad, fecha }) {
  const fila = document.createElement("tr");
  for (const valor of [String(id), nombre, especialidad, fecha]) {
    const celda = document.createElement("td");
    celda.textContent = valor;
    fila.appendChild(celda);
  }
  cuerpoTabla.appendChild(fila);
}

async function notificarCitaGuardada(nombre, fecha) {
  const texto = `Cita guardada para ${nombre} el ${fecha}.`;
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

document.getElementById("btn-abrir-modal").addEventListener("click", () => {
  form.reset();
  modal.showModal();
});

document.getElementById("btn-cancelar").addEventListener("click", () => {
  modal.close();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = new FormData(form);
  const nombre = String(datos.get("nombre") || "").trim();
  const especialidad = String(datos.get("especialidad") || "");
  const fecha = String(datos.get("fecha") || "");

  if (!nombre || !fecha) return;

  agregarFilaPaciente({ id: siguienteId++, nombre, especialidad, fecha });
  form.reset();
  modal.close();
  notificarCitaGuardada(nombre, fecha);
});
