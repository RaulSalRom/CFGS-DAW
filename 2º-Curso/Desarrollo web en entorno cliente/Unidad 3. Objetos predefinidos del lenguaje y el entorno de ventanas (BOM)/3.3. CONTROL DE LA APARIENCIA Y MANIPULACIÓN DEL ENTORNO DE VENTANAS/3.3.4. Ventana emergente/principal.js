const estadoVentana = document.getElementById("estadoVentana");
let ventanaAuxiliar = null;

function obtenerVentanaActiva() {
  if (!ventanaAuxiliar || ventanaAuxiliar.closed) {
    estadoVentana.textContent = "La ventana auxiliar no está abierta.";
    return null;
  }
  return ventanaAuxiliar;
}

document.getElementById("btnAbrir").addEventListener("click", () => {
  ventanaAuxiliar = window.open(
    "auxiliar.html",
    "ventanaAuxiliar",
    "width=500,height=400,popup=yes"
  );

  if (!ventanaAuxiliar || ventanaAuxiliar.closed || typeof ventanaAuxiliar.closed === "undefined") {
    estadoVentana.textContent = "El navegador ha bloqueado la apertura de la ventana emergente (pop-up).";
    return;
  }

  estadoVentana.textContent = "Ventana auxiliar abierta (500×400 px).";
});

document.getElementById("btnAgrandar").addEventListener("click", () => {
  const v = obtenerVentanaActiva();
  if (!v) return;
  v.resizeBy(40, 40);
  estadoVentana.textContent = "Ventana redimensionada (+40×40 px).";
});

document.getElementById("btnBajar").addEventListener("click", () => {
  const v = obtenerVentanaActiva();
  if (!v) return;
  v.moveBy(0, 30);
  estadoVentana.textContent = "Ventana desplazada (+30 px hacia abajo).";
});

document.getElementById("btnFoco").addEventListener("click", () => {
  const v = obtenerVentanaActiva();
  if (!v) return;
  v.focus();
  estadoVentana.textContent = "Foco enviado a la ventana auxiliar.";
});

document.getElementById("btnCerrar").addEventListener("click", () => {
  const v = obtenerVentanaActiva();
  if (!v) return;
  v.close();
  estadoVentana.textContent = "Ventana auxiliar cerrada.";
});
