const btnAuditar = document.getElementById("btnAuditar");
const contenedor = document.getElementById("entorno");

btnAuditar.addEventListener("click", () => {
  const datos = [
    ["Idioma del navegador", navigator.language],
    ["Conexión a internet", navigator.onLine ? "Conectado (Online)" : "Sin conexión (Offline)"],
    ["Dimensiones interiores (viewport)", `${window.innerWidth} × ${window.innerHeight} px`],
    ["Resolución del monitor", `${screen.width} × ${screen.height} px`]
  ];

  const nodos = datos.flatMap(([clave, valor]) => {
    const dt = document.createElement("dt");
    dt.textContent = clave;
    const dd = document.createElement("dd");
    dd.textContent = valor;
    return [dt, dd];
  });

  contenedor.replaceChildren(...nodos);
  contenedor.hidden = false;
});
