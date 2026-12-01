const caja = document.getElementById("caja");

document.getElementById("btnAmpliar").addEventListener("click", () => {
  caja.classList.add("caja-ampliada");
});

document.getElementById("btnRestablecer").addEventListener("click", () => {
  caja.classList.remove("caja-ampliada");
});
