const indicador = document.getElementById("indicador");
const tablaCortes = document.getElementById("tablaCortes");
let numeroCorte = 0;

function actualizarIndicador(enLinea) {
  indicador.classList.toggle("online", enLinea);
  indicador.classList.toggle("offline", !enLinea);
  indicador.textContent = enLinea ? "Conexión Estable" : "Sin Conexión";
}

function registrarCorte() {
  const ahora = Temporal.Now.plainDateTimeISO();
  const fila = document.createElement("tr");
  const datos = [
    String(++numeroCorte),
    ahora.toPlainDate().toString(),
    ahora.toPlainTime().toString().slice(0, 8)
  ];

  for (const texto of datos) {
    const celda = document.createElement("td");
    celda.textContent = texto;
    fila.appendChild(celda);
  }
  tablaCortes.appendChild(fila);
}

window.ononline = () => actualizarIndicador(true);

window.onoffline = () => {
  actualizarIndicador(false);
  registrarCorte();
};

document.getElementById("btnSoporte").addEventListener("click", () => {
  window.location.replace("soporte.html");
});

actualizarIndicador(navigator.onLine);
