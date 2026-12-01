const CLAVE_RGPD = "rgpd_consentimiento";
const banner = document.getElementById("bannerRgpd");
const estadoCookie = document.getElementById("estadoCookie");

function obtenerConsentimiento() {
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const entrada of cookies) {
    const cookie = entrada.trim();
    if (cookie.startsWith(`${CLAVE_RGPD}=`)) {
      return cookie.slice(CLAVE_RGPD.length + 1);
    }
  }
  return null;
}

function actualizarVista() {
  const valor = obtenerConsentimiento();
  const existe = valor === "aceptado" || valor === "rechazado";
  banner.style.display = existe ? "none" : "flex";
  estadoCookie.textContent = existe
    ? `Preferencia actual guardada en cookie: "${valor}".`
    : "Sin decisión registrada todavía.";
}

document.getElementById("btnAceptar").addEventListener("click", () => {
  document.cookie = `${CLAVE_RGPD}=aceptado; max-age=2592000; path=/; SameSite=Lax`;
  actualizarVista();
});

document.getElementById("btnRechazar").addEventListener("click", () => {
  document.cookie = `${CLAVE_RGPD}=rechazado; path=/; SameSite=Lax`;
  actualizarVista();
});

document.getElementById("btnRestablecer").addEventListener("click", () => {
  document.cookie = `${CLAVE_RGPD}=; max-age=0; path=/; SameSite=Lax`;
  actualizarVista();
});

actualizarVista();
