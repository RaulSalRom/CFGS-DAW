/**
 * Crea o actualiza una cookie codificando nombre y valor.
 *
 * @param {string} nombre         Nombre de la cookie.
 * @param {string} valor          Valor a guardar.
 * @param {number} [diasExpiracion] Días hasta caducar (si se omite, cookie de sesión).
 * @param {string} [ruta="/"]     Ruta de validez.
 */
function setCookie(nombre, valor, diasExpiracion, ruta = "/") {
  const partes = [
    `${encodeURIComponent(nombre)}=${encodeURIComponent(valor)}`,
    `path=${ruta}`,
    "SameSite=Lax"
  ];

  if (typeof diasExpiracion === "number" && Number.isFinite(diasExpiracion)) {
    partes.push(`max-age=${Math.round(diasExpiracion * 86400)}`);
  }

  document.cookie = partes.join("; ");
}

/**
 * Devuelve el valor decodificado de una cookie, o null si no existe.
 *
 * @param {string} nombre Nombre de la cookie.
 * @returns {string|null} Valor decodificado o null.
 */
function getCookie(nombre) {
  const prefijo = `${encodeURIComponent(nombre)}=`;
  const cookies = document.cookie ? document.cookie.split(";") : [];

  for (const entrada of cookies) {
    const cookie = entrada.trim();
    if (cookie.startsWith(prefijo)) {
      return decodeURIComponent(cookie.slice(prefijo.length));
    }
  }

  return null;
}

/**
 * Elimina una cookie fijando max-age=0 en la misma ruta.
 *
 * @param {string} nombre     Nombre de la cookie.
 * @param {string} [ruta="/"] Ruta con la que se creó.
 */
function deleteCookie(nombre, ruta = "/") {
  document.cookie = `${encodeURIComponent(nombre)}=; max-age=0; path=${ruta}; SameSite=Lax`;
}
