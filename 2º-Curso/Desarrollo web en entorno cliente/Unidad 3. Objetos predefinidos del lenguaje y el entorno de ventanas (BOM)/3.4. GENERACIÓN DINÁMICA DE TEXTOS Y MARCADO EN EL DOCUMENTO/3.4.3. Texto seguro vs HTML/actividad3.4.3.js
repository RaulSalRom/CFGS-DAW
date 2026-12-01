const entrada = document.getElementById("entradaHtml");
const salida = document.getElementById("contenedorSalida");

document.getElementById("btnTexto").addEventListener("click", () => {
  salida.textContent = entrada.value;
});

document.getElementById("btnHtml").addEventListener("click", () => {
  salida.innerHTML = entrada.value;
});
