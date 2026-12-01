# Teoría — 3.2. Arquitectura y jerarquía del Browser Object Model (BOM)

**Resultado de Aprendizaje 3 (RA3):** Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje.
**Criterio Curricular Oficial: CE 3.b** (Se han analizado los objetos referentes a las ventanas del navegador y los documentos Web que contienen).
**Ponderación del Criterio:** 6,67% del RA3 | 1% sobre la calificación final del módulo.

> **Nota:** el monolito [[DesarrolloWebEnEntornoCliente]] cubre por ahora los temas 1 y 2. Esta nota es la fuente de teoría del apartado 3.2 hasta que se integre en él.

## Índice

- [1. Qué es el BOM y cómo se jerarquiza](#1-qué-es-el-bom-y-cómo-se-jerarquiza)
- [2. El objeto raíz window](#2-el-objeto-raíz-window)
- [3. El objeto screen](#3-el-objeto-screen)
- [4. El objeto navigator](#4-el-objeto-navigator)
- [5. El objeto location](#5-el-objeto-location)
- [6. El objeto history y el enrutamiento SPA](#6-el-objeto-history-y-el-enrutamiento-spa)
- [7. Actividades](#7-actividades)

---

## 1. Qué es el BOM y cómo se jerarquiza

El **Browser Object Model (BOM)** es el conjunto de objetos que los navegadores exponen a JavaScript para interactuar con la propia aplicación que ejecuta el documento.

A diferencia del DOM, estandarizado rigurosamente por el W3C, el BOM careció históricamente de una norma estricta: surgió de las implementaciones de Netscape e Internet Explorer en los años 90. Hoy el estándar vivo de HTML (WHATWG) recoge y normaliza la mayoría de sus interfaces.

- **Jerarquía:** el objeto raíz absoluto es `window`. Todos los demás (`screen`, `navigator`, `document`, `location`, `history`) son propiedades directas suyas.
- **Ámbito global:** toda variable declarada con `var` o función tradicional en el ámbito superior se convierte automáticamente en propiedad o método de `window`.
- **Acceso implícito:** no hace falta anteponer `window.`; `location.href` es idéntico a `window.location.href`.

## 2. El objeto raíz window

`window` representa la pestaña o ventana del navegador donde se visualiza el contenido.

### 2.1. Dimensiones y coordenadas

| Propiedad | Devuelve |
|---|---|
| `window.innerWidth` / `innerHeight` | Ancho y alto en píxeles del área de visualización interior (viewport), sin barras del navegador. |
| `window.outerWidth` / `outerHeight` | Dimensiones totales de la ventana, incluidos bordes, barra de título y pestañas. |
| `window.screenX` / `screenY` (o `screenLeft` / `screenTop`) | Coordenadas de la esquina superior izquierda del navegador respecto al monitor. |

```javascript
const anchoViewport = window.innerWidth;
const altoViewport = window.innerHeight;
console.log(`Área visible del usuario: ${anchoViewport}x${altoViewport} px`);
console.log(`Ventana completa del navegador: ${window.outerWidth}x${window.outerHeight} px`);
console.log(`Distancia al borde del monitor: X=${window.screenX}, Y=${window.screenY}`);
```

## 3. El objeto screen

Representa las características físicas del monitor del cliente. Se accede como `window.screen` o directamente `screen`.

| Propiedad | Significado |
|---|---|
| `screen.width` / `height` | Resolución nativa total configurada en el monitor. |
| `screen.availWidth` / `availHeight` | Espacio disponible para el navegador, descontando las barras fijas del sistema operativo (barra de tareas, Dock…). |
| `screen.colorDepth` / `pixelDepth` | Profundidad de bits de la paleta de colores (habitualmente 24 bits, *True Color*). |
| `screen.orientation` | Objeto `ScreenOrientation` con la disposición del panel (`portrait-primary`, `landscape-primary`…). |

```javascript
console.log(`Resolución física: ${screen.width} x ${screen.height} px`);
console.log(`Resolución útil disponible: ${screen.availWidth} x ${screen.availHeight} px`);
console.log(`Profundidad de color: ${screen.colorDepth} bits`);
console.log(`Orientación actual: ${screen.orientation?.type}`);
```

> Los valores de `screen` informan del **monitor**, nunca del tamaño de la página web.

## 4. El objeto navigator

Contiene metadatos y capacidades del navegador y del dispositivo.

| Propiedad | Uso |
|---|---|
| `navigator.onLine` | Booleano: indica si hay conexión de red en ese instante. |
| `navigator.language` / `languages` | Idioma preferido (`es-ES`) o lista priorizada. |
| `navigator.cookieEnabled` | Confirma si el usuario permite cookies. |
| `navigator.userAgent` | Cadena técnica del motor, versión y sistema operativo. |
| `navigator.clipboard` | API asíncrona del portapapeles. |
| `navigator.hardwareConcurrency` | Núcleos lógicos de CPU disponibles (útil para dimensionar *Web Workers*). |

```javascript
if (!navigator.onLine) {
  console.warn("La aplicación se encuentra en modo sin conexión (Offline).");
} else {
  console.log("La aplicación se encuentra online.");
}

console.log(`Idioma principal del cliente: ${navigator.language}`);
console.log(`Hilos de CPU detectados: ${navigator.hardwareConcurrency}`);
```

### 4.1. Copiar al portapapeles

```javascript
const boton = document.getElementById("miBoton");

boton.addEventListener("click", () => {
  copiarTexto("El texto que quieres copiar");
});

// Copia un texto al portapapeles con autorización del usuario
async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    console.log("Texto copiado al portapapeles.");
  } catch (err) {
    console.error("Fallo al acceder al portapapeles:", err);
  }
}
```

### 4.2. Inspección del dispositivo y de la red

Por privacidad (evitar *fingerprinting*), muchos datos son aproximados o requieren permiso expreso.

```javascript
async function inspeccionarDispositivo() {
  console.log("Hilos de CPU:", navigator.hardwareConcurrency);
  console.log("RAM aproximada (GB):", navigator.deviceMemory || "No soportado");
  console.log("Puntos táctiles:", navigator.maxTouchPoints);
  console.log("Idioma principal:", navigator.language);
  console.log("¿En línea?:", navigator.onLine);

  if (navigator.connection) {
    console.log("Tipo de red:", navigator.connection.effectiveType);
  }
  if (navigator.getBattery) {
    const bateria = await navigator.getBattery();
    console.log(`Batería: ${Math.round(bateria.level * 100)}% (Cargando: ${bateria.charging})`);
  }
  if (navigator.userAgentData) {
    console.log("¿Es móvil?:", navigator.userAgentData.mobile);
    console.log("Sistema operativo:", navigator.userAgentData.platform);
    console.log("Navegadores:", navigator.userAgentData.brands);
  }
}

inspeccionarDispositivo();
```

### 4.3. La obsolescencia de navigator.userAgent

Durante años se usó `navigator.userAgent` para detectar Chrome, Firefox o Internet Explorer. Hoy está **formalmente desaconsejado**: los navegadores falsean conscientemente esa cadena por compatibilidad histórica y las nuevas directivas de privacidad la congelan para impedir el rastreo.

## 5. El objeto location

`location` representa la URL activa del documento y permite provocar navegaciones, saltos y redirecciones. Es accesible como `window.location` o `document.location`.

### 5.1. Anatomía de una URL

Para `https://ieskursaal.es:8080/alumnos/index.html?curso=daw&trimestre=1#evaluacion`:

| Propiedad | Valor |
|---|---|
| `location.href` | URL completa. |
| `location.protocol` | `'https:'` (incluye los dos puntos). |
| `location.host` | `'ieskursaal.es:8080'` (dominio + puerto si no es el estándar). |
| `location.hostname` | `'ieskursaal.es'`. |
| `location.port` | `'8080'`; cadena vacía si usa 80/443. |
| `location.pathname` | `'/alumnos/index.html'`. |
| `location.search` | `'?curso=daw&trimestre=1'`. |
| `location.hash` | `'#evaluacion'`. |
| `location.origin` | `'https://ieskursaal.es:8080'`. |

### 5.2. Métodos de navegación

| Método | Comportamiento |
|---|---|
| `location.assign(url)` | Carga la URL **registrando** la página actual en el historial (se puede volver con «Atrás»). |
| `location.replace(url)` | Carga la URL **sobrescribiendo** el registro actual; no se puede volver. Indispensable tras un logout o un pago. |
| `location.reload(forzarServidor)` | Recarga el documento actual. |

```javascript
location.assign("https://www.juntadeandalucia.es");
location.replace("https://www.juntadeandalucia.es");
location.reload(); // Respeta la caché del navegador
```

> **Error habitual:** tras cerrar sesión, usar `location.href = "/login"`. Si el usuario pulsa «Atrás», el navegador puede mostrar la pantalla privada desde la caché. En producción se exige `location.replace("/login")` para destruir ese registro del historial.

### 5.3. URLSearchParams y el constructor URL

`location.search` devuelve la *query string* completa y obliga a parsearla a mano. El estándar moderno incorpora `URLSearchParams`:

```javascript
const parametros = new URLSearchParams("?curso=daw&grupo=2&turno=manana");

console.log(parametros.get("curso")); // "daw"
console.log(parametros.has("turno")); // true

parametros.set("convocatoria", "ordinaria");
parametros.delete("turno");

console.log(parametros.toString()); // "curso=daw&grupo=2&convocatoria=ordinaria"
```

Para manipular cualquier URL externa sin navegar a ella se usa `new URL(cadenaURL, base)`:

```javascript
const enlaceExterno = new URL("https://portal.juntadeandalucia.es:443/tramites/becas?tipo=fp#requisitos");

console.log(enlaceExterno.hostname);                 // "portal.juntadeandalucia.es"
console.log(enlaceExterno.pathname);                 // "/tramites/becas"
console.log(enlaceExterno.searchParams.get("tipo")); // "fp"

const base = "https://juntadeandalucia.es";
const urlCompleta = new URL("/tramites/becas?tipo=fp", base);
console.log(urlCompleta.href);
```

## 6. El objeto history y el enrutamiento SPA

`history` da acceso al historial de la sesión de la pestaña actual. Por seguridad y privacidad, JavaScript **no puede leer las URLs** almacenadas; solo puede desplazarse por ellas.

| Miembro | Comportamiento |
|---|---|
| `history.length` | Número de páginas de la pila de historial. |
| `history.back()` | Equivale a «Atrás». |
| `history.forward()` | Equivale a «Adelante». |
| `history.go(delta)` | Salto relativo: `-1`, `1`, `-3`; `go(0)` recarga. |

### 6.1. History API en aplicaciones SPA

En las *Single Page Applications* (React, Angular, Vue) el enrutamiento ya no recarga páginas completas: se coordinan `location.pathname` y `history.pushState()`, evitando descargas innecesarias y dando una experiencia instantánea.

| Método | Efecto |
|---|---|
| `history.pushState(estado, titulo, url)` | Añade una entrada nueva y cambia la URL visual **sin recargar**. |
| `history.replaceState(estado, titulo, url)` | Modifica la entrada actual sin añadir otra. |
| `window.onpopstate` | Evento que se dispara al usar Atrás/Adelante; `event.state` contiene los datos asociados. |

```javascript
const vista = document.getElementById("vista");

function actualizarPantalla(estado) {
  if (!estado || estado.seccion === "inicio") {
    vista.textContent = "Estás en: Inicio";
  } else if (estado.seccion === "perfil") {
    vista.textContent = "Estás en: Perfil del usuario" +
      (estado.filtro ? ` (Filtro: ${estado.filtro})` : "");
  }
}

document.getElementById("btn-inicio").addEventListener("click", () => {
  const estado = { seccion: "inicio" };
  history.pushState(estado, "", "/inicio");
  actualizarPantalla(estado);
});

document.getElementById("btn-perfil").addEventListener("click", () => {
  const estado = { seccion: "perfil" };
  history.pushState(estado, "", "/perfil");
  actualizarPantalla(estado);
});

document.getElementById("btn-filtro").addEventListener("click", () => {
  const estadoModificado = { seccion: "perfil", filtro: "activos" };
  history.replaceState(estadoModificado, "", "/perfil?filtro=activos");
  actualizarPantalla(estadoModificado);
});

window.onpopstate = (event) => {
  actualizarPantalla(event.state);
};
```

## 7. Actividades

Resueltas en [[3.2. resolucionActividades]] y en la carpeta `3.2. ARQUITECTURA Y JERARQUÍA DEL BROWSER OBJECT MODEL (BOM)/`:

- **3.2.1.** Recopilando información visual del BOM.
- **3.2.2.** Analizador de URLs con `location`.
- **3.2.3.** Monitor online/offline con `navigator.onLine` y `location.replace()`.
- **3.2.4.** Autoevaluación tipo test.
- **3.2.5.** Enrutador SPA con `pushState`, `replaceState` y `onpopstate`.
