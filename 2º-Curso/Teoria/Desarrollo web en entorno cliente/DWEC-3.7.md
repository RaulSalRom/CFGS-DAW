# Teoría — 3.7. Mecanismos de persistencia y almacenamiento en el cliente web (cookies y Web Storage)

**Resultado de Aprendizaje 3 (RA3):** Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje.
**Criterio Curricular Oficial: CE 3.g** (Se han utilizado «cookies» o mecanismos del navegador para almacenar información y recuperar su contenido).
**Ponderación del Criterio:** 6,67% del RA3 | 1% sobre la calificación final del módulo.

> **Nota:** el monolito [[DesarrolloWebEnEntornoCliente]] cubre por ahora los temas 1 y 2. Esta nota es la fuente de teoría del apartado 3.7.

## Índice

- [1. Cookies de cliente: document.cookie](#1-cookies-de-cliente-documentcookie)
- [2. Web Storage: localStorage y sessionStorage](#2-web-storage-localstorage-y-sessionstorage)
- [3. Serialización con JSON](#3-serialización-con-json)
- [4. Sincronización entre pestañas: el evento storage](#4-sincronización-entre-pestañas-el-evento-storage)
- [5. La API moderna CookieStore](#5-la-api-moderna-cookiestore)
- [6. Matriz comparativa](#6-matriz-comparativa)
- [7. Privacidad (RGPD / ePrivacy) y banner de cookies](#7-privacidad-rgpd--eprivacy-y-banner-de-cookies)
- [8. Ejemplos](#8-ejemplos)
- [9. Actividades](#9-actividades)

---

## 1. Cookies de cliente: document.cookie

Una **cookie** es un fragmento de información textual que el navegador almacena en el sistema del cliente. Se diseñaron para dotar de memoria y estado al protocolo HTTP, que es **sin estado** (*stateless*).

### 1.1. Escritura

Se leen y escriben mediante la propiedad `document.cookie`. Aunque parece una asignación ordinaria, se comporta como un *setter*: asignar un valor **no borra** las cookies previas, añade o actualiza exclusivamente la clave indicada.

```javascript
document.cookie = "usuario=AlbertoRoman";
document.cookie = "preferenciaTema=oscuro; max-age=86400; path=/; SameSite=Lax; Secure";
```

### 1.2. Directivas de configuración

| Directiva | Uso |
|---|---|
| `clave=valor` | Nombre y valor del dato. Conviene codificar el valor con `encodeURIComponent()` para admitir espacios, tildes y caracteres reservados. |
| `max-age=segundos` | Tiempo de vida en segundos desde la creación. Es la forma moderna recomendada frente a `expires`. |
| `expires=Fecha_UTC_GMT` | Fecha y hora exactas en formato GMT/UTC en que el navegador purga la cookie. |
| `path=ruta` | Rutas del sitio autorizadas a leerla. Por defecto, el directorio actual; `path=/` la hace accesible desde todo el dominio. |
| `domain=dominio` | Dominio y subdominios con acceso. |
| `Secure` | Transmite la cookie solo bajo HTTPS. En `http://` local suele ignorarse o rechazarse. |
| `SameSite=Strict\|Lax\|None` | Regula el envío en navegaciones entre sitios (*cross-site*); previene CSRF. |

El estándar RFC 6265 prohíbe espacios, caracteres de control, separadores `( ) < > @ , ; : \ " / [ ] ? = { }` y caracteres fuera de ASCII en el **nombre** de la cookie.

```javascript
const nombre = "Alberto Román";
document.cookie = `estudiante=${encodeURIComponent(nombre)}; max-age=3600; path=/`;
```

**Detalle de SameSite:**

- **`Strict`:** la cookie solo viaja si la petición se origina en tu propio sitio. Si el usuario llega desde un correo o red social, entrará como si no hubiera iniciado sesión hasta que navegue dentro del sitio.
- **`Lax`** (comportamiento por defecto en navegadores modernos): equilibra seguridad y UX. Permite el envío al seguir un enlace normal (`<a href="...">`), pero lo bloquea en peticiones ocultas en segundo plano, como formularios POST desde webs maliciosas.
- **`None`:** envío sin restricciones entre orígenes. **Exige siempre `Secure`** (`SameSite=None; Secure`), por lo que solo funciona por HTTPS; si falta `Secure`, el navegador rechaza la cookie.

### 1.3. Eliminación

No existe `document.cookie.remove()`. Para destruir una cookie se vuelve a escribir con la misma clave y el mismo `path`, usando `max-age=0` o una fecha pasada:

```javascript
document.cookie = "estudiante=; max-age=0; path=/";
```

### 1.4. Lectura y parseo

`document.cookie` devuelve una única cadena con los pares `clave=valor` separados por `;`, **sin mostrar los atributos** `path`, `max-age` ni `Secure`:

```text
"usuario=AlbertoRoman; preferenciaTema=oscuro; rol=alumno"
```

Para recuperar un valor individual hay que programar una búsqueda:

```javascript
function obtenerCookie(clave) {
  const claveCodificada = `${encodeURIComponent(clave)}=`;
  const cookies = document.cookie.split(";");
  for (let c of cookies) {
    c = c.trim();
    if (c.indexOf(claveCodificada) === 0) {
      return decodeURIComponent(c.substring(claveCodificada.length));
    }
  }
  return null;
}
```

## 2. Web Storage: localStorage y sessionStorage

Las cookies se reenvían al servidor en cada petición HTTP, consumiendo ancho de banda. HTML5 introdujo la especificación **Web Storage** para almacenar grandes volúmenes de datos solo en el navegador, sin impacto en la red. Ambos mecanismos implementan la misma interfaz `Storage`.

### 2.1. localStorage (persistencia a largo plazo)

- Los datos **no caducan**: permanecen al cerrar el navegador, apagar el equipo o reiniciar el sistema.
- Se comparten entre todas las ventanas, pestañas e *iframes* con el **mismo origen** (protocolo + dominio + puerto).
- Solo se destruyen con `.removeItem()`, `.clear()` o limpieza manual de datos del navegador.

### 2.2. sessionStorage (persistencia volátil por pestaña)

- Los datos viven solo mientras la pestaña permanezca abierta; al cerrarla se destruyen.
- **Aislamiento entre pestañas:** dos pestañas con la misma URL tienen instancias independientes. Si se duplica una pestaña, copia el estado inicial pero no sincroniza cambios posteriores.

### 2.3. Métodos

```javascript
localStorage.setItem("idiomaPreferido", "es-ES");
localStorage.setItem("intentosAcceso", "3");

const idioma = localStorage.getItem("idiomaPreferido");       // "es-ES"
const inexistente = localStorage.getItem("claveDesconocida"); // null

localStorage.removeItem("intentosAcceso");
// localStorage.clear(); // ¡Elimina todo lo almacenado en este origen!
```

## 3. Serialización con JSON

La interfaz `Storage` almacena exclusivamente **cadenas** (`DOMString`). Si se guarda directamente un número, booleano, array u objeto, JavaScript aplica `.toString()` de forma implícita:

```javascript
const alumno = { nombre: "Alberto", curso: "2º DAW", modulos: ["DWEC", "DWES"] };
localStorage.setItem("estudiante", alumno);
console.log(localStorage.getItem("estudiante")); // "[object Object]" → dato corrompido
```

El patrón canónico usa los métodos estáticos de `JSON`:

- `JSON.stringify(objeto)` transforma la estructura en una cadena con notación JSON.
- `JSON.parse(cadenaJSON)` reconstruye la estructura viva en memoria.

```javascript
const expediente = {
  nombre: "Alberto Román Segura",
  matricula: "DAW-2026",
  calificaciones: [8.5, 9.25, 7.8],
  becaConcedida: true
};

localStorage.setItem("expediente_101", JSON.stringify(expediente));

const datosCadena = localStorage.getItem("expediente_101");
if (datosCadena !== null) {
  try {
    const recuperado = JSON.parse(datosCadena);
    console.log(recuperado.calificaciones[0]); // 8.5 (tipo Number real)
  } catch (error) {
    console.error("Fallo crítico de deserialización: El JSON almacenado está corrupto.", error);
  }
}
```

## 4. Sincronización entre pestañas: el evento storage

Cuando una pestaña modifica `localStorage` (`setItem`, `removeItem`, `clear`), el navegador emite un evento `storage` en el `window` de **todas las demás pestañas** del mismo origen.

> **Punto crítico:** el evento **no se dispara en la ventana que provocó el cambio**; solo notifica a las pestañas hermanas.

El objeto `StorageEvent` aporta:

| Propiedad | Valor |
|---|---|
| `event.key` | Clave alterada, o `null` si se ejecutó `.clear()`. |
| `event.oldValue` | Valor anterior, o `null` si es una inserción nueva. |
| `event.newValue` | Nuevo valor, o `null` si se borró con `removeItem()`. |
| `event.url` | URL de la página que desencadenó el cambio. |
| `event.storageArea` | Referencia al objeto `Storage` modificado. |

```javascript
window.addEventListener("storage", (evento) => {
  console.log(`Clave modificada: ${evento.key}`);
  console.log(`Valor antiguo: ${evento.oldValue}`);
  console.log(`Nuevo valor: ${evento.newValue}`);
  if (evento.key === "preferenciaTema") {
    document.body.className = evento.newValue;
  }
});
```

## 5. La API moderna CookieStore

`window.cookieStore` es la interfaz asíncrona basada en Promises que sustituye la concatenación de cadenas de `document.cookie`.

| Método | Uso |
|---|---|
| `cookieStore.set(nombre, valor)` o `set({ name, value, expires, path, sameSite })` | Crea o modifica una cookie. |
| `cookieStore.get(nombre)` | Devuelve el objeto cookie completo, o `null`. Ya no hace falta `split(";")`. |
| `cookieStore.getAll()` | Devuelve un array con todas las cookies accesibles en el dominio. |
| `cookieStore.delete(nombre)` o `delete({ name, path })` | Elimina una cookie. |

```javascript
await cookieStore.set({ name: "usuario", value: "Ana",
  expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
  path: "/", sameSite: "lax" });

const cookie = await cookieStore.get("usuario");
if (cookie) console.log(cookie.value); // "Ana"

await cookieStore.delete("usuario");
```

También se puede usar `Temporal` para el cálculo de fechas, tal como aparece en el material:

```javascript
async function gestionarCookiesAsincronas() {
  if ("cookieStore" in window) {
    try {
      const en7Dias = Temporal.Now.zonedDateTimeISO("UTC").add({ days: 7 });
      await cookieStore.set({ name: "consentimientoRGPD", value: "aceptado",
        expires: en7Dias.epochMilliseconds, sameSite: "lax" });
      const cookie = await cookieStore.get("consentimientoRGPD");
      if (cookie) console.log(`Cookie ${cookie.name}: ${cookie.value}`);
    } catch (err) {
      console.error("Error al operar con CookieStore:", err);
    }
  }
}
```

## 6. Matriz comparativa

| Característica | Cookies (`document.cookie`) | `localStorage` | `sessionStorage` |
|---|---|---|---|
| Capacidad por dominio/origen | ≈ 4 KB | ≈ 5–10 MB | ≈ 5 MB |
| Tiempo de vida | Configurable (`max-age` / `expires`) o sesión | Permanente hasta borrado explícito | Se destruye al cerrar la pestaña |
| Transmisión de red | Se envía en cada cabecera HTTP | Exclusivo del cliente (0 tráfico HTTP) | Exclusivo del cliente (0 tráfico HTTP) |
| Ámbito | Mismo dominio y ruta configurada | Compartido por todo el mismo origen | Aislado en la pestaña individual |

## 7. Privacidad (RGPD / ePrivacy) y banner de cookies

En España y la UE, **ninguna cookie no esencial** (analítica, rastreo publicitario o personalización) puede instalarse antes de que el usuario dé su **consentimiento explícito mediante una acción afirmativa**.

El patrón consiste en guardar el consentimiento en `localStorage` (o en una cookie técnica exenta) bajo una clave como `consentimiento_rgpd`. Solo cuando esa clave existe y es afirmativa, los scripts inyectan librerías como Google Analytics o píxeles de seguimiento.

> **Error de principiante peligroso:** almacenar tokens JWT de autenticación o datos sensibles (contraseñas, tarjetas) en `localStorage`. Si la aplicación sufre XSS, un script inyectado puede leer `localStorage.getItem("token")` y enviarlo a un servidor externo para suplantar la identidad. En empresas, los tokens de sesión se guardan en cookies seguras con `HttpOnly` y `SameSite=Strict` gestionadas desde el backend; `localStorage` se reserva para datos no confidenciales (filtros, carritos locales, preferencias de tema).

## 8. Ejemplos

> [!note]
> El PDF numera este apartado como «3.8.8. Ejemplos»; se conservan aquí ambos ejemplos sin inventar contenido adicional.

### 8.1. Espacio de almacenamiento disponible

```javascript
async function verEstadoAlmacenamiento() {
  if (!navigator.storage || !navigator.storage.estimate) {
    console.log("Tu navegador no soporta esta opción.");
    return;
  }
  const estimacion = await navigator.storage.estimate();
  const factorMB = 1024 * 1024;
  const usadoMB = Math.round(estimacion.usage / factorMB);
  const totalMB = Math.round(estimacion.quota / factorMB);
  console.log("Espacio usado:", usadoMB, "MB");
  console.log("Espacio total permitido:", totalMB, "MB");
  console.log("Espacio libre:", totalMB - usadoMB, "MB");
  if (estimacion.usageDetails) console.log(estimacion.usageDetails);
}
```

### 8.2. Forzar el error de cuota

```javascript
function forzarQuotaExceededError() {
  const clavePrueba = "__test_limite_storage__";
  const bloqueDe1MB = "x".repeat(500_000); // 1 carácter UTF-16 = 2 bytes
  let acumulado = "";
  let megabytesGuardados = 0;
  try {
    while (true) {
      acumulado += bloqueDe1MB;
      localStorage.setItem(clavePrueba, acumulado);
      console.log(`Megabytes guardados ${++megabytesGuardados} MB`);
    }
  } catch (error) {
    if (error instanceof DOMException &&
        (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")) {
      console.error("¡Límite alcanzado!", error.name, error.message);
      console.info(`Capacidad máxima aproximada: ~${megabytesGuardados} MB`);
    } else {
      console.error("Otro error inesperado:", error);
    }
  } finally {
    localStorage.removeItem(clavePrueba);
    console.log("Espacio de prueba liberado.");
  }
}
```

## 9. Actividades

Resueltas en la carpeta `3.7. MECANISMOS DE PERSISTENCIA Y ALMACENAMIENTO EN EL CLIENTE WEB/`:

- **3.7.1.** Biblioteca `utilidades-cookies.js` con `setCookie()`, `getCookie()` y `deleteCookie()` sobre la clave `alumnoActual`.
- **3.7.2.** Persistencia con `sessionStorage` o `localStorage` añadida a la actividad 3.5.1.
- **3.7.3.** Lista de tareas persistente con `JSON.stringify()` / `JSON.parse()`, `localStorage.removeItem()` y `replaceChildren()`.
- **3.7.4.** Carrito reactivo multi-pestaña sincronizado con el evento `storage`.
- **3.7.5.** Banner de consentimiento RGPD con la cookie `rgpd_consentimiento` y directivas `SameSite=Lax`.
- **3.7.6.** Asistente de matrícula en dos pasos con `sessionStorage` y restauración tras `F5`.
