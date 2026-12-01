# Teoría — 3.3. Control de la apariencia y manipulación del entorno de ventanas

**Resultado de Aprendizaje 3 (RA3):** Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje.
**Criterio Curricular Oficial: CE 3.c** (Se han escrito sentencias que utilicen los objetos predefinidos del lenguaje para cambiar el aspecto del navegador y el documento que contiene).
**Ponderación del Criterio:** 30% del RA3 | 4,5% sobre la calificación final del módulo.

> **Nota:** el monolito [[DesarrolloWebEnEntornoCliente]] cubre por ahora los temas 1 y 2. Esta nota es la fuente de teoría del apartado 3.3.

## Índice

- [1. Ventanas auxiliares: window.open y window.close](#1-ventanas-auxiliares-windowopen-y-windowclose)
- [2. Redimensionado y posicionamiento](#2-redimensionado-y-posicionamiento)
- [3. Control del desplazamiento y scroll](#3-control-del-desplazamiento-y-scroll)
- [4. Foco de la ventana: focus y blur](#4-foco-de-la-ventana-focus-y-blur)
- [5. Modificación dinámica del aspecto visual](#5-modificación-dinámica-del-aspecto-visual)
- [6. Actividades](#6-actividades)

---

## 1. Ventanas auxiliares: window.open y window.close

`window.open()` crea una nueva ventana o pestaña.

```javascript
const referenciaVentana = window.open(url, destino, caracteristicas);
```

1. **`url`:** dirección que se cargará. Con `""` se crea una ventana en blanco.
2. **`destino`:** contexto de navegación, como el atributo `target`:
   - `'_blank'`: nueva ventana o pestaña.
   - `'_self'`: la ventana actual.
   - `'_parent'` / `'_top'`: navegación dentro de marcos (`iframe`).
   - Un nombre personalizado (p. ej. `'ventanaInformes'`): si ya existe, se reutiliza.
3. **`caracteristicas`:** cadena de opciones separadas por comas, sin espacios:
   - `width` / `innerWidth` y `height` / `innerHeight`: tamaño del área útil.
   - `left` (o `screenX`) y `top` (o `screenY`): posición respecto al monitor.
   - `popup=yes`: fuerza una ventana emergente independiente sin barra de pestañas.

```javascript
// Ventana secundaria de 600x400 px centrada en pantalla
const ancho = 600;
const alto = 400;
const posicionX = Math.round((screen.availWidth - ancho) / 2);
const posicionY = Math.round((screen.availHeight - alto) / 2);

const miVentana = window.open(
  "https://www.juntadeandalucia.es",
  "paginajunta",
  `width=${ancho},height=${alto},left=${posicionX},top=${posicionY},popup=yes`
);
```

### 1.1. Cierre y estado

- `window.close()` cierra la ventana. Por seguridad, un script **solo puede cerrar ventanas que haya abierto él mismo** con `window.open()`.
- `ventana.closed` es una propiedad booleana de solo lectura: `true` si ya se cerró.

```javascript
if (miVentana && !miVentana.closed) {
  miVentana.close();
}
```

## 2. Redimensionado y posicionamiento

> **Restricción de seguridad (W3C):** estos métodos solo tienen efecto sobre ventanas auxiliares creadas con `window.open()` con dimensiones especificadas. Las pestañas normales no pueden alterarse por código. La **Same-Origin Policy** bloquea además el control de ventanas de otro dominio.

| Método | Efecto |
|---|---|
| `resizeTo(ancho, alto)` | Fija el tamaño exacto en píxeles. |
| `resizeBy(deltaAncho, deltaAlto)` | Incremento o decremento relativo. |
| `moveTo(x, y)` | Mueve a coordenadas absolutas de la pantalla. |
| `moveBy(deltaX, deltaY)` | Desplazamiento relativo a la posición actual. |

```javascript
miVentana.resizeTo(800, 600);   // 800x600 px exactos
miVentana.resizeBy(50, -20);    // +50 px de ancho, -20 px de alto
miVentana.moveTo(100, 100);     // 100 px desde el margen superior izquierdo
miVentana.moveBy(25, 0);        // 25 px a la derecha
```

## 3. Control del desplazamiento y scroll

| Método | Efecto |
|---|---|
| `window.scrollTo(x, y)` | Desplaza a la posición absoluta; `(0, 0)` es la esquina superior izquierda. |
| `window.scrollBy(deltaX, deltaY)` | Desplazamiento relativo a la posición actual. |
| `elemento.scrollIntoView(opciones)` | Desplaza el viewport hasta el elemento indicado. |

### 3.1. Smooth scrolling

`scrollTo()` y `scrollBy()` aceptan un objeto de opciones para animar el desplazamiento:

```javascript
window.scrollTo({ top: 800, left: 0, behavior: "smooth" });
window.scrollTo({ top: 0, behavior: "smooth" }); // Ir arriba del todo
window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" }); // Ir al final
window.scrollTo({ top: window.scrollY + window.innerHeight, behavior: "smooth" }); // Bajar una pantalla
```

### 3.2. scrollIntoView

Es la mejor práctica para mover la vista a un elemento concreto sin calcular coordenadas:

```javascript
const seccionDestino = document.getElementById("seccion-matriculacion");
seccionDestino.scrollIntoView({ behavior: "smooth", block: "center" });
```

- **`behavior`:** `'smooth'` anima; `'instant'` salta en un fotograma; `'auto'` (por defecto) respeta el CSS.
- **`block`:** alineación vertical: `'start'` (arriba), `'center'` (centro), `'end'` (abajo), `'nearest'` (lo mínimo).
- **`inline`:** alineación horizontal, con los mismos valores.

```javascript
document.querySelector("#mi-seccion").scrollIntoView({
  behavior: "smooth",
  block: "center",
  inline: "nearest"
});
```

## 4. Foco de la ventana: focus y blur

- `window.focus()` trae la ventana o pestaña al frente y le asigna el foco.
- `window.blur()` retira el foco y la pasa a segundo plano.

```javascript
miVentana.focus();
miVentana.blur();
```

## 5. Modificación dinámica del aspecto visual

### 5.1. Estilos en línea: la propiedad style

Todos los elementos del DOM exponen `style`, un objeto `CSSStyleDeclaration`.

**Regla de nomenclatura camelCase:** las propiedades CSS con guion (`background-color`, `font-size`, `border-top`) se escriben sin guion y con la siguiente letra en mayúscula (`backgroundColor`, `fontSize`, `borderTop`).

```javascript
const caja = document.getElementById("caja-informativa");

caja.style.backgroundColor = "#e8f4fc";
caja.style.fontSize = "1.2rem";
caja.style.border = "2px dashed #0066cc";
caja.style.padding = "15px";
```

> **Limitación crítica:** `elemento.style` solo lee y escribe los estilos **en línea** del atributo `style`. No consulta las hojas externas: leer `caja.style.backgroundColor` devuelve `""` si el color viene de un CSS externo.

### 5.2. Estilos calculados: getComputedStyle

Para conocer el valor real que aplica el motor de renderizado tras la cascada CSS:

```javascript
const estilosReales = window.getComputedStyle(caja);
console.log("Color de fondo real:", estilosReales.backgroundColor);
console.log("Ancho computado en píxeles:", estilosReales.width);
```

El objeto devuelto es estrictamente **de solo lectura**.

### 5.3. Clases CSS: className y classList

La buena práctica separa capas: el diseño vive en el CSS y JavaScript solo cambia el estado mediante clases.

- `elemento.className`: asigna o recupera la cadena completa de clases.
- `elemento.classList`: objeto iterable con métodos atómicos:

| Método | Efecto |
|---|---|
| `classList.add(clase)` | Añade la clase. |
| `classList.remove(clase)` | Elimina la clase. |
| `classList.toggle(clase)` | La quita si existe o la añade si no (ideal para menús). |
| `classList.contains(clase)` | Devuelve `true` si el elemento tiene la clase. |
| `classList.replace(antigua, nueva)` | Sustituye una clase por otra. |

```javascript
// Activar modo oscuro alternando la clase 'dark-mode' en el body
document.body.classList.toggle("dark-mode");

// Añadir una clase de éxito sin repetirla
caja.classList.add("operacion-exitosa");

// Sustituir un estado por otro sin tocar las demás clases
tarjeta.classList.replace("estado-pendiente", "estado-completado");
```

**Ventaja frente a `className`:** `className` sobrescribe todas las clases de golpe; `classList` modifica solo la clase indicada sin destruir las demás.

## 6. Actividades

Resueltas en la carpeta `3.3. CONTROL DE LA APARIENCIA Y MANIPULACIÓN DEL ENTORNO DE VENTANAS/`:

- **3.3.1.** Cambiar el aspecto de una caja con `classList` (`3.3.1. Aspecto con classList/`).
- **3.3.2.** Botón «Subir al inicio» con `scrollTo({ behavior: "smooth" })` (`3.3.2. Scroll suave/`).
- **3.3.3.** Manipulación de clases con estados de error, éxito y modo oscuro (`3.3.3. Manipulación de clases/`).
- **3.3.4.** Ventana emergente con `window.open`, `resizeBy`, `moveBy`, `focus` y `close` (`3.3.4. Ventana emergente/`).
