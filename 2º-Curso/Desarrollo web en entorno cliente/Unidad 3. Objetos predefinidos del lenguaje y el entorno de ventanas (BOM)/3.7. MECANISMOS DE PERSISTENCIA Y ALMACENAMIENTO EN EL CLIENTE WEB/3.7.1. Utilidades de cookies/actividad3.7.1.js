const CLAVE = "alumnoActual";
const campo = document.getElementById("nombreAlumno");
const salida = document.getElementById("salida");

document.getElementById("btnGuardar").addEventListener("click", () => {
  const valor = campo.value.trim();
  if (!valor) {
    salida.textContent = "Introduce un nombre antes de guardar.";
    return;
  }
  setCookie(CLAVE, valor, 7, "/");
  salida.textContent = `Cookie "${CLAVE}" guardada: ${valor}`;
});

document.getElementById("btnLeer").addEventListener("click", () => {
  const valor = getCookie(CLAVE);
  salida.textContent = valor === null
    ? `La cookie "${CLAVE}" no existe.`
    : `Valor leído de "${CLAVE}": ${valor}`;
});

document.getElementById("btnBorrar").addEventListener("click", () => {
  deleteCookie(CLAVE, "/");
  salida.textContent = `Cookie "${CLAVE}" eliminada (max-age=0).`;
});
