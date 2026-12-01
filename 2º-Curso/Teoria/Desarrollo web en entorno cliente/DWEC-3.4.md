# Teoría — 3.4. Generación dinámica de textos y marcado en el documento

**Resultado de Aprendizaje 3 (RA3):** Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje.
**Criterio Curricular Oficial: CE 3.d** (Se han generado textos y etiquetas como resultado de la ejecución de código en el navegador).
**Ponderación del Criterio:** 20% del RA3 | 3% sobre la calificación final del módulo.

> **Nota:** el monolito [[DesarrolloWebEnEntornoCliente]] cubre por ahora los temas 1 y 2. Esta nota es la fuente de teoría del apartado 3.4.

## Índice

- [1. Generación en el flujo inicial: document.write()](#1-generación-en-el-flujo-inicial-documentwrite)
- [2. Inyección de marcado frente a inserción de texto](#2-inyección-de-marcado-frente-a-inserción-de-texto)
- [3. Generación procedimental de nodos](#3-generación-procedimental-de-nodos)
- [4. Inserciones masivas: DocumentFragment](#4-inserciones-masivas-documentfragment)
- [5. Inserción posicional: insertAdjacentHTML()](#5-inserción-posicional-insertadjacenthtml)
- [6. Mutación moderna: append, prepend y replaceChildren](#6-mutación-moderna-append-prepend-y-replacechildren)
- [7. Actividades](#7-actividades)

---

## 1. Generación en el flujo inicial: document.write()

`document.write()` escribe texto o marcado HTML directamente en el **flujo de entrada del documento** (*document stream*) que el motor del navegador está analizando en ese instante.

```javascript
document.write("<p class='aviso'>Contenido insertado durante el parsing.</p>");
document.writeln("Línea con salto de línea al final del código fuente.");
```

### 1.1. El comportamiento destructivo

El efecto depende del momento en que se invoque:

1. **Durante el análisis sintáctico inicial (carga síncrona):** el texto se inyecta en el punto exacto donde está la etiqueta `<script>` y se integra en el DOM a medida que este se construye.
2. **Tras el evento `load` o finalizado el parseo:** si se invoca desde un botón o un temporizador, el navegador ejecuta implícitamente `document.open()`. Eso destruye de inmediato **todo el contenido HTML previo, los estilos y los scripts existentes**, dejando una página en blanco con el nuevo texto.

> **Regla de desarrollo:** `document.write()` está totalmente desaconsejado en el desarrollo web moderno.

## 2. Inyección de marcado frente a inserción de texto

Cuando el documento ya está cargado, se modifica sobre elementos concretos previamente seleccionados del DOM.

### 2.1. innerHTML

Lee o sustituye todo el marcado HTML interior del elemento como una cadena de texto. El navegador analiza la cadena y genera los nodos correspondientes.

```javascript
const caja = document.getElementById("contenedor");
caja.innerHTML = "<strong>Resultado:</strong> Operación completada con éxito.";
```

- **Ventaja:** permite inyectar estructuras jerárquicas complejas con cadenas literales.
- **Inconvenientes:**
  - **Pérdida de manejadores:** al reasignar (`caja.innerHTML += "<span>nuevo</span>"`), el navegador serializa el contenido anterior, destruye los elementos hijos y los reconstruye de cero. Los `addEventListener` de esos hijos se pierden irremediablemente.
  - **XSS:** si la cadena concatena datos del usuario o fuentes no confiables, un atacante puede ejecutar scripts maliciosos.

### 2.2. textContent

Recupera o establece el contenido textual de un nodo y de todos sus descendientes, tratando cualquier etiqueta HTML como **texto plano literal**.

```javascript
const usuario = "<img src='x' onerror='alert(1)'>";
const etiqueta = document.getElementById("nombreUsuario");
etiqueta.textContent = usuario;
// En pantalla se dibuja literalmente: <img src='x' onerror='alert(1)'>
// No se procesa la etiqueta ni se ejecuta el código inyectado
```

### 2.3. textContent frente a innerText

| Característica | `textContent` | `innerText` |
|---|---|---|
| ¿Previene XSS? | Sí, escapa todo el HTML y lo muestra como texto literal. | Sí, escapa todo el HTML y lo muestra como texto literal. |
| Texto oculto (`display: none`) | Lo lee, aunque esté oculto por CSS. | Lo ignora; solo devuelve lo que el usuario puede ver. |
| Estilos CSS (p. ej. `text-transform`) | Los ignora; devuelve el texto exacto del código fuente. | Los respeta; si CSS pone mayúsculas, lo devuelve en mayúsculas. |
| Rendimiento | Más rápido; no calcula estilos ni diseño. | Más lento; obliga al navegador a recalcular el diseño (*reflow*). |

`textContent` devuelve el texto de todos los nodos, incluidos los de `<script>` y `<style>`, sin evaluar estilos. `innerText` tiene en cuenta el diseño visual (ignora ocultos y normaliza saltos de línea), lo que fuerza un *reflow* sincrónico más costoso.

```html
<div id="ejemplo">Hola <span style="display: none;">secreto</span> mundo</div>
```

```javascript
const ejemplo = document.getElementById("ejemplo");
console.log(ejemplo.innerHTML);  // Hola <span style="display: none;">secreto</span> mundo
console.log(ejemplo.outerHTML);  // <div id="ejemplo">Hola <span ...>secreto</span> mundo</div>
console.log(ejemplo.textContent); // Hola secreto mundo
console.log(ejemplo.innerText);  // Hola mundo
```

### 2.4. outerHTML

Mientras `innerHTML` representa solo el contenido comprendido entre las etiquetas de apertura y cierre, `outerHTML` **incluye al propio elemento receptor y sus atributos**.

```javascript
const marcador = document.getElementById("marcador-posicion");
marcador.outerHTML = "<section class='datos-cargados'><h3>Información consolidada</h3></section>";
```

Reemplaza la etiqueta `<div>` completa sin necesidad de buscar su nodo padre.

## 3. Generación procedimental de nodos

La técnica canónica para construir interfaces dinámicas consiste en instanciar y conectar nodos en el árbol DOM de forma programática.

| Método | Función |
|---|---|
| `document.createElement(nombreEtiqueta)` | Crea un `Element` en memoria; todavía no forma parte del documento. |
| `document.createTextNode(contenidoTexto)` | Crea un nodo de texto puro (`TextNode`). |
| `parentNode.appendChild(nodoHijo)` | Añade el nodo como último hijo del padre. Si el padre ya está en el documento, se visualiza de inmediato. |
| `parentNode.insertBefore(nuevoNodo, nodoReferencia)` | Inserta `nuevoNodo` justo antes de `nodoReferencia`. |

```javascript
const nuevoArticulo = document.createElement("article");
nuevoArticulo.className = "tarjeta-producto";
nuevoArticulo.id = "prod-101";

const titulo = document.createElement("h4");
const textoTitulo = document.createTextNode('Monitor IPS 27"');
titulo.appendChild(textoTitulo);

nuevoArticulo.appendChild(titulo);
document.getElementById("ejemplo").appendChild(nuevoArticulo);
```

## 4. Inserciones masivas: DocumentFragment

Cada `appendChild()` directo al DOM desencadena *reflow* y repintado. Si se insertan cientos de elementos en un bucle, la interfaz se congela.

Un `DocumentFragment` es un contenedor ligero en memoria, un pseudo-documento sin padre: se le añaden elementos y al final se inyecta el fragmento completo con un solo *reflow*.

```javascript
const contenedor = document.getElementById("listaAlumnos");
const fragmento = document.createDocumentFragment();
const estudiantes = ["Alberto Román", "Oleksandr Riabyi", "Hugo Valero", "Elisa Illescas"];

estudiantes.forEach(nombre => {
  const item = document.createElement("li");
  item.textContent = nombre;
  fragmento.appendChild(item); // En memoria, coste cero de renderizado
});

contenedor.appendChild(fragmento); // Un solo reflow
// Tras appendChild, el fragmento se vacía automáticamente
```

## 5. Inserción posicional: insertAdjacentHTML()

Combina la rapidez de `innerHTML` con una ubicación precisa, sin destruir los nodos vecinos ni perder sus eventos.

```javascript
elementoDiana.insertAdjacentHTML(posicion, cadenaHTML);
```

| Posición | Efecto |
|---|---|
| `'beforebegin'` | Antes de la etiqueta de apertura de `elementoDiana` (hermano anterior). |
| `'afterbegin'` | Como primer hijo interior. |
| `'beforeend'` | Como último hijo interior (alternativa óptima a `innerHTML += ...`). |
| `'afterend'` | Tras la etiqueta de cierre (hermano posterior). |

`beforebegin` y `afterend` crean **hermanos**; `afterbegin` y `beforeend` crean **hijos**.

```javascript
const tabla = document.getElementById("tablaDatos");
tabla.insertAdjacentHTML("beforeend", "<tr><td>DWEC</td><td>132 horas</td></tr>");
```

**Por qué mejora el rendimiento frente a `innerHTML +=`:** esta última destruye todos los elementos internos, pierde sus eventos (`addEventListener`) y el texto escrito por el usuario en *inputs* internos, y vuelve a construir todo desde cero. Con `insertAdjacentHTML("beforeend", ...)` solo se analiza y añade el fragmento nuevo.

> **Aviso de seguridad:** al igual que `innerHTML`, `insertAdjacentHTML` ejecuta código malicioso si la cadena viene del usuario sin limpiar. La alternativa segura equivalente es `elementoDiana.insertAdjacentText("beforeend", textoUsuario)`.

## 6. Mutación moderna: append, prepend y replaceChildren

El estándar vivo de WHATWG simplifica la manipulación del árbol y evita crear nodos de texto auxiliares.

| Método | Efecto |
|---|---|
| `Element.append(...nodosOCadenas)` | Inserta nodos o cadenas después del último hijo; convierte cadenas en nodos de texto. |
| `Element.prepend(...nodosOCadenas)` | Inserta nodos o texto antes del primer hijo. |
| `Element.replaceChildren(...nodosOCadenas)` | Vacía todos los hijos en un paso y los sustituye por los nuevos. |

```javascript
const caja = document.getElementById("salida");
const btn = document.createElement("button");
btn.textContent = "Aceptar";

caja.append("Confirmar acción: ", btn);
caja.replaceChildren(); // Equivale de forma limpia a caja.innerHTML = ""
```

**Ventaja frente a `appendChild()`:** el método clásico solo acepta un nodo y da error si le pasas una cadena; `append()` admite varios nodos y textos en una sola línea. Además convierte las cadenas en nodos de texto seguros (como `textContent`), protegiendo contra XSS.

## 7. Actividades

Resueltas en la carpeta `3.4. GENERACIÓN DINÁMICA DE TEXTOS Y MARCADO EN EL DOCUMENTO/`:

- **3.4.1.** Lista de módulos de 2º de DAW con `createElement()`, `createTextNode()` y `appendChild()`.
- **3.4.2.** Lista de tareas con `append()`, `prepend()` y `replaceChildren()`.
- **3.4.3.** Comparar `textContent` (texto seguro) frente a `innerHTML` (inyección de HTML) con `<strong>Texto en Negrita</strong>` y `<span style="color:red;">Color Rojo</span>`.
