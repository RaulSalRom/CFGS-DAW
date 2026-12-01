const contenedorVista = document.getElementById("contenedor-vista");

const vistas = {
  inicio: "<h2>Bienvenido al portal DAW</h2><p>Selecciona una sección para navegar sin recargar la página.</p>",
  modulos: {
    todos: "<h2>Módulos de DAW (1º y 2º)</h2><ul><li>1º: Programación, Bases de Datos, Lenguajes de Marcas, Sistemas Informáticos</li><li>2º: DWEC, DWES, DIW, Despliegue</li></ul>",
    primero: "<h2>Módulos de 1º DAW</h2><p><strong>Filtro activo:</strong> 1º Curso</p><ul><li>Programación</li><li>Bases de Datos</li><li>Lenguajes de Marcas</li><li>Sistemas Informáticos</li></ul>",
    segundo: "<h2>Módulos de 2º DAW</h2><p><strong>Filtro activo:</strong> 2º Curso</p><ul><li>DWEC</li><li>DWES</li><li>DIW</li><li>Despliegue</li></ul>"
  },
  contacto: "<h2>Departamento de Informática</h2><p>IES Kursaal — Correo: informatica@ieskursaal.example</p>"
};

function actualizarVista(estado) {
  if (!estado || !estado.seccion) {
    contenedorVista.innerHTML = vistas.inicio;
    return;
  }

  if (estado.seccion === "modulos") {
    if (estado.filtro === "primero") {
      contenedorVista.innerHTML = vistas.modulos.primero;
    } else if (estado.filtro === "segundo") {
      contenedorVista.innerHTML = vistas.modulos.segundo;
    } else {
      contenedorVista.innerHTML = vistas.modulos.todos;
    }
    return;
  }

  contenedorVista.innerHTML = vistas[estado.seccion] || vistas.inicio;
}

function navegar(seccion, url) {
  const estado = { seccion };
  history.pushState(estado, "", url);
  actualizarVista(estado);
}

function aplicarFiltro(filtro, url) {
  const estado = { seccion: "modulos", filtro };
  history.replaceState(estado, "", url);
  actualizarVista(estado);
}

document.getElementById("btn-inicio").addEventListener("click", () => navegar("inicio", "/inicio"));
document.getElementById("btn-modulos").addEventListener("click", () => navegar("modulos", "/modulos"));
document.getElementById("btn-contacto").addEventListener("click", () => navegar("contacto", "/contacto"));

document.getElementById("btn-filtro-1").addEventListener("click", () => aplicarFiltro("primero", "/modulos?curso=1"));
document.getElementById("btn-filtro-2").addEventListener("click", () => aplicarFiltro("segundo", "/modulos?curso=2"));

window.onpopstate = (event) => {
  actualizarVista(event.state);
};

actualizarVista(history.state);
