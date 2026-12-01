const contenedor = document.getElementById("contenedorLista");
const modulos = ["DWEC", "DWES", "DIW"];

document.getElementById("btnGenerar").addEventListener("click", () => {
  if (contenedor.firstChild) return;

  const lista = document.createElement("ul");

  for (const nombre of modulos) {
    const item = document.createElement("li");
    item.appendChild(document.createTextNode(nombre));
    lista.appendChild(item);
  }

  contenedor.appendChild(lista);
});
