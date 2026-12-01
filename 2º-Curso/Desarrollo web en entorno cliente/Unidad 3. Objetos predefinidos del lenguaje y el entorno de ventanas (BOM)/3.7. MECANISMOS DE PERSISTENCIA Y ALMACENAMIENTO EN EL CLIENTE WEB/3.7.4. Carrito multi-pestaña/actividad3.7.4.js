const CLAVE_CARRITO = "carrito_tienda";
const cuerpoCarrito = document.getElementById("cuerpoCarrito");
const totalArticulos = document.getElementById("totalArticulos");
const importeTotal = document.getElementById("importeTotal");

function leerCarrito() {
  const raw = localStorage.getItem(CLAVE_CARRITO);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function renderizarCarrito() {
  const carrito = leerCarrito();
  let suma = 0;

  const filas = carrito.map((item) => {
    const precio = Number(item.precio) || 0;
    suma += precio;

    const tr = document.createElement("tr");
    for (const texto of [String(item.id), item.nombre, `${precio.toFixed(2)} €`]) {
      const td = document.createElement("td");
      td.textContent = texto;
      tr.appendChild(td);
    }
    return tr;
  });

  cuerpoCarrito.replaceChildren(...filas);
  totalArticulos.textContent = String(carrito.length);
  importeTotal.textContent = `${suma.toFixed(2)} €`;
}

document.querySelectorAll(".btn-producto").forEach((boton) => {
  boton.addEventListener("click", () => {
    const carrito = leerCarrito();
    carrito.push({
      id: Number(boton.dataset.id),
      nombre: boton.dataset.nombre,
      precio: Number(boton.dataset.precio)
    });
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    renderizarCarrito();
  });
});

document.getElementById("btnVaciar").addEventListener("click", () => {
  localStorage.removeItem(CLAVE_CARRITO);
  renderizarCarrito();
});

window.addEventListener("storage", (evento) => {
  if (evento.key === CLAVE_CARRITO || evento.key === null) {
    renderizarCarrito();
  }
});

renderizarCarrito();
