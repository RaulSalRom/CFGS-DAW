# Teoría — 3.5. Interacción con el usuario mediante objetos predefinidos

**Resultado de Aprendizaje 3 (RA3):** Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje.
**Criterio Curricular Oficial: CE 3.e** (Se han escrito sentencias que utilicen los objetos predefinidos del lenguaje para interactuar con el usuario).
**Ponderación del Criterio:** 20% del RA3 | 3% sobre la calificación final del módulo.

> **Nota:** el monolito [[DesarrolloWebEnEntornoCliente]] cubre por ahora los temas 1 y 2. Esta nota es la fuente de teoría del apartado 3.5.

## Índice

- [1. Diálogos modales síncronos clásicos del BOM](#1-diálogos-modales-síncronos-clásicos-del-bom)
- [2. Alternativa moderna accesible: el elemento HTML5 dialog](#2-alternativa-moderna-accesible-el-elemento-html5-dialog)
- [3. Notificaciones desacopladas: Notification API](#3-notificaciones-desacopladas-notification-api)
- [4. Actividades](#4-actividades)

---

## 1. Diálogos modales síncronos clásicos del BOM

`window` proporciona tres métodos históricos para enviar información al usuario o solicitar datos elementales de forma interactiva e inmediata.

### 1.1. window.alert(mensaje)

Muestra una ventana modal flotante con un mensaje textual y un único botón («Aceptar»). Devuelve `undefined`.

Mientras la ventana permanece abierta, **el hilo principal de ejecución de JavaScript queda congelado**: el usuario no puede interactuar con ningún otro elemento ni se ejecutan temporizadores de fondo.

```javascript
window.alert("Atención: Se han actualizado las directivas de seguridad del sistema.");
```

### 1.2. window.confirm(pregunta)

Muestra un cuadro con un mensaje interrogativo y dos opciones: «Aceptar» y «Cancelar». Devuelve un booleano primitivo: `true` si se acepta, `false` si se cancela o se cierra con `Esc`.

```javascript
const deseaEliminar = window.confirm("¿Confirma la eliminación definitiva del expediente académico?");
if (deseaEliminar) {
  console.log("Procediendo al borrado del registro en el almacén de datos...");
} else {
  console.log("Operación cancelada por el usuario.");
}
```

### 1.3. window.prompt(mensaje, valorPorDefecto)

Abre un diálogo con un mensaje, un campo de texto y los botones «Aceptar» y «Cancelar».

Valores de retorno:

- Si el usuario escribe y acepta: una **cadena** (`string`) con los caracteres introducidos. Aunque escriba números, el retorno siempre es cadena.
- Si acepta sin escribir: cadena vacía `""`.
- Si cancela o pulsa `Esc`: estrictamente `null`.

```javascript
const entradaUsuario = window.prompt("Introduce tu identificador de matrícula:", "DAW-2026");
if (entradaUsuario === null) {
  console.warn("El usuario ha cancelado la solicitud de datos.");
} else if (entradaUsuario.trim() === "") {
  console.warn("El usuario ha aceptado sin introducir ningún carácter.");
} else {
  console.log(`Identificador procesado: ${entradaUsuario.trim()}`);
}
```

Flujo interactivo condicional de entrada y confirmación:

```javascript
let prmpt = window.prompt("Indica una cantidad en píxeles, por favor:");
if (prmpt !== null) {
  let cnfrm = window.confirm(`¿Estás seguro de aplicar ${prmpt} px?`);
  if (cnfrm === true) {
    console.log(`Aplicando ${prmpt} píxeles de ajuste.`);
  } else {
    console.log("El usuario ha desestimado la aplicación del valor.");
  }
} else {
  console.log("El usuario pulsó Cancelar en el cuadro inicial.");
}
```

### 1.4. Por qué están desaconsejados en producción

El uso de `alert()`, `confirm()` y `prompt()` está desaconsejado en entornos profesionales:

1. Son **síncronos y bloquean la interfaz** (*thread blocking*). Los navegadores modernos ofrecen al usuario la opción de «impedir que esta página cree más diálogos» si se disparan de forma reiterada.
2. Su **diseño depende del sistema operativo** (Windows, macOS, Linux) y no se puede personalizar con CSS.
3. En dispositivos móviles degradan gravemente la experiencia de usuario (UX).

## 2. Alternativa moderna accesible: el elemento HTML5 dialog

El estándar HTML *living standard* normaliza el elemento semántico `<dialog>`: ventanas modales personalizables con CSS y accesibles para lectores de pantalla sin librerías externas.

### 2.1. Métodos nativos de HTMLDialogElement

| Miembro | Comportamiento |
|---|---|
| `dialog.show()` | Abre el diálogo de forma **no modal**: se puede seguir interactuando con el resto de la página. |
| `dialog.showModal()` | Abre el diálogo como **modal nativo**: bloquea el documento, añade una capa semitransparente accesible con el pseudo-elemento CSS `::backdrop`, atrapa el foco dentro del diálogo (*focus trapping*) y permite cerrarlo con `Esc`. |
| `dialog.close(valorRetorno)` | Cierra el diálogo y opcionalmente establece `dialog.returnValue`. |

### 2.2. Propiedades y eventos

| Miembro | Significado |
|---|---|
| `open` | Booleano que indica si el diálogo está visible. |
| `returnValue` | Valor pasado a `close()` o el atributo `value` del botón de formulario que provocó el cierre. |
| Evento `close` | Se dispara al cerrarse (por código, formulario o `Esc`). |
| Evento `cancel` | Se dispara específicamente cuando el usuario pulsa `Esc`. |

**Ventajas frente a `alert()` / `confirm()`:** no bloquea el hilo principal, admite formularios complejos, imágenes y CSS propio, y gestiona automáticamente el foco del teclado.

### 2.3. Ejemplo básico

```html
<button id="abrir">Abrir modal</button>
<dialog id="mi-dialogo">
  <form method="dialog">
    <p>¿Confirmas esta acción?</p>
    <button value="cancelar">Cancelar</button>
    <button value="aceptar">Aceptar</button>
  </form>
</dialog>
```

```javascript
const dialogo = document.querySelector("#mi-dialogo");
const btnAbrir = document.querySelector("#abrir");

btnAbrir.addEventListener("click", () => {
  dialogo.showModal();
});

dialogo.addEventListener("close", () => {
  console.log("Acción elegida:", dialogo.returnValue); // "aceptar", "cancelar" o "" si usó Esc
});

dialogo.addEventListener("cancel", () => {
  console.log("El usuario usó ESC para cerrar el diálogo");
});
```

### 2.4. Formulario dentro de `<dialog>`

Patrón visto en el material: crear la fila con HTML estático y rellenar cada celda con `.append()` para evitar inyecciones; capturar el envío con `FormData`; cerrar con `modal.close()`; y usar delegación de eventos con `e.target.dataset.accion` y `e.target.closest("tr")`.

```javascript
const modal = document.getElementById("modal-libro");
const form = document.getElementById("form-libro");

document.getElementById("btn-nuevo-libro").addEventListener("click", () => {
  form.reset();
  modal.show();
});

// Cerrar desde la X, Cancelar o haciendo clic fuera (<article>)
document.getElementById("btn-cancelar").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Evita recargar la página
  const datos = new FormData(form);
  const fila = document.createElement("tr");
  fila.innerHTML = `<td></td><td><strong></strong></td><td></td><td></td>
                    <td><button type="button" data-accion="eliminar">Eliminar</button></td>`;
  const celdas = fila.querySelectorAll("td");
  celdas[0].append(datos.get("isbn"));
  celdas[1].querySelector("strong").append(datos.get("titulo"));
  document.getElementById("cuerpo-tabla").append(fila);
  form.reset();
  modal.close();
});
```

## 3. Notificaciones desacopladas: Notification API

Permite interactuar con el usuario de forma visible sin bloquear el navegador ni invadir el documento: proyecta alertas en el centro de notificaciones del sistema operativo (Windows, macOS, Android, Linux).

Pasos:

1. **Comprobación de soporte:** verificar que `'Notification' in window`.
2. **Autorización:** `Notification.requestPermission()` devuelve una promesa con `'granted'`, `'denied'` o `'default'`.
3. **Instanciación:** con permiso `'granted'`, se emite con `new Notification(titulo, opciones)`.

```javascript
async function emitirNotificacionSistema(textoMensaje) {
  if (!("Notification" in window)) {
    console.warn("Este navegador no soporta notificaciones de escritorio.");
    return;
  }

  let permiso = Notification.permission;
  if (permiso === "default") {
    permiso = await Notification.requestPermission();
  }

  if (permiso === "granted") {
    const notificacion = new Notification("Portal DWEC - IES Kursaal", {
      body: textoMensaje,
      icon: "/assets/icono-kursaal.png"
    });
    notificacion.onclick = () => {
      window.focus(); // Trae el navegador al frente
    };
  } else {
    console.warn("Permiso de notificaciones denegado o ignorado:", permiso);
    mostrarAvisoAlternativo(textoMensaje);
  }
}
```

## 4. Actividades

Resuelta en la carpeta `3.5. INTERACCIÓN CON EL USUARIO MEDIANTE OBJETOS PREDEFINIDOS/`:

- **3.5.1. Alta de pacientes con `dialog`:** interfaz con botón `#btn-abrir-modal`, tabla `#tabla-pacientes` (ID, Nombre completo, Especialidad, Fecha) y `<dialog id="modal-paciente">` con `<form method="dialog" id="form-paciente">`. La lógica en `app.js` abre con `.showModal()`, extrae los valores del formulario, los inserta en la tabla, limpia el formulario y envía avisos mediante la Notification API.
