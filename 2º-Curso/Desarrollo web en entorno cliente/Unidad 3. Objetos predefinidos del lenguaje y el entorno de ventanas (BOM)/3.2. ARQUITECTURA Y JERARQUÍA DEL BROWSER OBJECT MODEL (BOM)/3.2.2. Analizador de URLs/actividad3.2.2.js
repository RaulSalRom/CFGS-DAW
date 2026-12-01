const desglose = document.getElementById("desgloseUrl");

const partes = [
  ["Protocolo", window.location.protocol],
  ["Servidor (hostname)", window.location.hostname || "(archivo local)"],
  ["Puerto", window.location.port || "(puerto por defecto / ninguno)"],
  ["Ruta (pathname)", window.location.pathname],
  ["Parámetros (search)", window.location.search || "(sin parámetros)"]
];

const nodos = partes.flatMap(([clave, valor]) => {
  const dt = document.createElement("dt");
  dt.textContent = clave;
  const dd = document.createElement("dd");
  dd.textContent = valor;
  return [dt, dd];
});

desglose.replaceChildren(...nodos);

document.getElementById("btnRecargar").addEventListener("click", () => {
  window.location.reload();
});
