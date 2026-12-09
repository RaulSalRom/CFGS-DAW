# Optativa · UD3 — Creación y Gestión de Contenidos (Teoría Completa)

> 🏠 [[📚 Indice General]] ▸ [[Optativa|Optativa · Gestores de Contenido]] │ 📄 Fuente: `UD3. Creación y gestión de contenidos.pdf` (Daniel Ocaña Aguilera) │ ⬅️ [[Optativa-UD2-Teoria]]

## Índice
- [3.1. ¿Qué vamos a aprender?](#31-qué-vamos-a-aprender)
- [3.2. Entradas vs Páginas — Diferencias fundamentales](#32-entradas-vs-páginas--diferencias-fundamentales)
- [3.3. Cuándo usar Entradas vs Páginas](#33-cuándo-usar-entradas-vs-páginas)
- [3.4. Editor Gutenberg — Bloques fundamentales](#34-editor-gutenberg--bloques-fundamentales)
- [3.5. Categorías — Sistema de organización jerárquico](#35-categorías--sistema-de-organización-jerárquico)
- [3.6. Etiquetas — Sistema de organización horizontal](#36-etiquetas--sistema-de-organización-horizontal)
- [3.7. Menús de navegación — Estructura web](#37-menús-de-navegación--estructura-web)
- [3.8. Configuración de menús en WordPress](#38-configuración-de-menús-en-wordpress)
- [3.9. Biblioteca de Medios — Gestión multimedia](#39-biblioteca-de-medios--gestión-multimedia)
- [3.10. Optimización de imágenes — Mejores prácticas](#310-optimización-de-imágenes--mejores-prácticas)
- [3.11. Textos ALT y Títulos — SEO y Accesibilidad](#311-textos-alt-y-títulos--seo-y-accesibilidad)
- [3.12. Estructura de contenido para web corporativa](#312-estructura-de-contenido-para-web-corporativa)
- [3.13. Jerarquía de páginas — Relaciones Padre-Hijo](#313-jerarquía-de-páginas--relaciones-padre-hijo)
- [3.14. Configuración avanzada de entradas](#314-configuración-avanzada-de-entradas)
- [3.15. Buenas prácticas de contenido en WordPress](#315-buenas-prácticas-de-contenido-en-wordpress)
- [3.16. Flujo de trabajo profesional](#316-flujo-de-trabajo-profesional)
- [3.17. Resumen de la unidad](#317-resumen-de-la-unidad)

---

## 3.1. ¿Qué vamos a aprender?

Al finalizar esta unidad, el alumno será capaz de:
- **Diferenciación de contenido:**
  - Distinguir claramente entre entradas y páginas.
  - Seleccionar el tipo de contenido apropiado para cada necesidad.
- **Organización avanzada:**
  - Implementar sistemas de categorías y etiquetas.
  - Crear y gestionar menús de navegación complejos.
- **Gestión de medios:**
  - Optimizar y gestionar la biblioteca multimedia.
  - Aplicar buenas prácticas para imágenes y archivos.
- **Proyecto integrado:**
  - Desarrollar un blog completo con estructura profesional.

---

## 3.2. Entradas vs Páginas — Diferencias fundamentales

| Característica | Entradas (Posts) | Páginas (Pages) |
|---|---|---|
| **Naturaleza** | Contenido dinámico y temporal | Contenido estático y permanente |
| **Organización** | Categorías y etiquetas | Jerarquía parental |
| **Fechas** | Orden cronológico | Sin fecha de publicación |
| **Ejemplos** | Noticias, artículos, blog | Quiénes somos, Contacto, Servicios |
| **Comentarios** | Habilitados por defecto | Deshabilitados por defecto |
| **RSS** | Incluidas en feeds | No incluidas |
| **Plantillas** | Limitadas | Múltiples opciones |

---

## 3.3. Cuándo usar Entradas vs Páginas

| Usar **ENTRADAS** cuando: | Usar **PÁGINAS** cuando: |
|---|---|
| El contenido es temporal y se actualiza regularmente | El contenido es permanente y estructural |
| Necesitas organizar por categorías y etiquetas | Necesitas jerarquía (páginas padre/hijo) |
| Quieres fomentar la interacción con comentarios | Requieres diferentes plantillas de diseño |
| El contenido forma parte de un flujo cronológico | Es información corporativa básica |
| Planeas *syndication* vía RSS | No quieres comentarios o interacción |

> Vídeo extra: https://www.youtube.com/watch?v=Dv4XeGgaJqU&t=8s

---

## 3.4. Editor Gutenberg — Bloques fundamentales

Estructura del editor moderno (`+ AÑADIR BLOQUE`):

```text
+ AÑADIR BLOQUE
├── BLOQUES DE TEXTO
│   ├── Párrafo
│   ├── Encabezado (H1-H6)
│   ├── Lista
│   └── Cita (+ Código, Detalles, Preformateado, Párrafo de cita, Tabla, Verso, Clásico)
├── BLOQUES DE MEDIOS
│   ├── Imagen
│   ├── Galería
│   ├── Audio
│   └── Video (+ Fondo, Archivo, Medios y texto)
├── BLOQUES DE DISEÑO
│   ├── Columnas
│   ├── Grupo
│   ├── Separador
│   └── Espaciador (+ Botones, Fila, Pila, Cuadrícula, Más, Salto de página)
├── BLOQUES DE WIDGETS (Archivos, Calendario, Lista de términos, HTML personalizado, Búsqueda, Shortcode…)
├── BLOQUES DE TEMA (Navegación, Logo, Título del sitio, Bucle de consulta, Imagen destacada…)
└── BLOQUES INCRUSTADOS (YouTube, Twitter, Spotify, SoundCloud, Vimeo…)
```

> Vídeo extra: https://www.youtube.com/watch?v=6l5grnPCPK8&t=122s

---

## 3.5. Categorías — Sistema de organización jerárquico

Las **categorías** son la clasificación principal para organizar entradas.

**Características:**
- **Jerárquicas:** pueden tener subcategorías.
- **Obligatorias:** toda entrada debe tener al menos 1 categoría.
- **URL amigables:** aparecen en la estructura de URLs.
- **Navegación:** permiten filtrar contenido por temas.

**Ejemplo de estructura para un blog tecnológico:**
```text
Tecnología
├── Móviles
│   ├── Android
│   └── iOS
├── Ordenadores
│   ├── Portátiles
│   └── Sobremesa
└── Gaming
    ├── PC Gaming
    └── Consolas
```

> Vídeo extra: https://www.youtube.com/watch?v=5kKhEmSLHgE

---

## 3.6. Etiquetas — Sistema de organización horizontal

Las **etiquetas** son palabras clave que describen detalles específicos.

**Características:**
- **No jerárquicas:** todas al mismo nivel.
- **Opcionales:** no son obligatorias.
- **Específicas:** describen detalles, no temas generales.
- **Nube de etiquetas:** visualización popular en widgets.

**Ejemplo para entrada sobre iPhone 15:**
- Categorías: `Móviles → iOS`
- Etiquetas: `#apple #iphone15 #review #cámara #5g #ios17`

**Buenas prácticas con etiquetas:**
- Usar entre 3 y 5 etiquetas por entrada.
- Evitar duplicar conceptos de categorías.
- Mantener consistencia en el *naming*.
- No crear etiquetas que solo usarás una vez.

---

## 3.7. Menús de navegación — Estructura web

**Tipos de menús comunes:**
- **Menú principal:** navegación principal del sitio.
- **Menú footer:** enlaces secundarios en pie de página.
- **Menú social:** iconos a redes sociales.
- **Menú móvil:** versión adaptada para dispositivos.

**Estructura típica del menú principal:**
```text
Inicio
Servicios
├── Desarrollo Web
├── Consultoría
└── Formación
Quiénes Somos
Blog
Contacto
```

---

## 3.8. Configuración de menús en WordPress

**Ubicación:** `Apariencia → Menús`

**Elementos que se pueden añadir:**
- Páginas (estáticas)
- Entradas (dinámicas)
- Categorías de entradas
- Enlaces personalizados
- Etiquetas (menos común)

**Configuraciones avanzadas:**
- **Ubicaciones del tema:** dónde aparece el menú (principal, secundario, pie de página, móvil…).
- **Enlaces personalizados:** URLs externas o *anchors*.
- **Elementos padres/hijos:** crear submenús desplegables.
- **CSS personalizado:** añadir clases para diseño.

---

## 3.9. Biblioteca de Medios — Gestión multimedia

**Capacidades de la biblioteca:**
- **Imágenes:** JPG, PNG, GIF, WebP.
- **Vídeos:** MP4, MOV, AVI.
- **Audio:** MP3, WAV, OGG.
- **Documentos:** PDF, DOC, PPT.

**Proceso de subida optimizado:**
- **Pre-optimización:** comprimir imágenes antes de subir.
- **Nombres descriptivos:** `desarrollo-web.jpg` frente a `IMG_1.jpg`.
- **Textos ALT:** descripciones para accesibilidad y SEO.
- **Títulos y leyendas:** información adicional opcional.

> Vídeo extra: https://www.youtube.com/watch?v=dP9gsmOSdf8

---

## 3.10. Optimización de imágenes — Mejores prácticas

- **Antes de subir:**
  - **Formatos:** JPEG (fotos), PNG (gráficos), WebP (moderno).
  - **Tamaños:** máximo 1920 px de ancho para web.
  - **Compresión:** 60–80 % de calidad para JPEG.
  - **Peso:** ideal 100–300 KB por imagen.
- **Herramientas gratuitas:**
  - **Compresión:** TinyPNG, Squoosh.
  - **Redimensionado:** GIMP, Photopea (online).
  - **Conversión:** Convertio, Online-Convert.
- **Datos técnicos en WordPress:**
  - **Límite de subida:** 64 MB por defecto (configurable).
  - **Tamaños generados:** Miniatura, Medio, Grande, Original.
  - **Organización:** por mes y año en carpetas.

> Vídeo extra: https://www.youtube.com/watch?v=7Fc2ceNoNFM

---

## 3.11. Textos ALT y Títulos — SEO y Accesibilidad

| **Texto ALT (Alternativo)** | **Título de imagen** |
|---|---|
| Describe la imagen para lectores de pantalla (discapacidad visual), motores de búsqueda (SEO) y cuando la imagen no carga | Texto que aparece al pasar el ratón por encima |
| Buen ejemplo: `alt="Equipo de desarrollo web trabajando en proyecto"` | Menos importante para SEO; mejora experiencia de usuario |
| Mal ejemplo: `alt="imagen123.jpg"` o `alt=""` | Opcional en la mayoría de casos |

> Vídeo extra: https://www.youtube.com/watch?v=wh74z9aelvE

---

## 3.12. Estructura de contenido para web corporativa

- **Páginas estáticas típicas:**
  1. **Inicio:** presentación y destacados.
  2. **Quiénes Somos:** historia y equipo.
  3. **Servicios:** qué ofrecemos.
  4. **Contacto:** formulario e información.
- **Entradas de blog típicas:**
  1. Noticias de la empresa.
  2. Tutoriales y guías.
  3. Casos de éxito.
  4. Novedades del sector.

---

## 3.13. Jerarquía de páginas — Relaciones Padre-Hijo

**Ejemplo de estructura corporativa:**
```text
Inicio (página principal)
Quiénes Somos (padre)
├── Historia (hijo)
├── Equipo (hijo)
└── Valores (hijo)
Servicios (padre)
├── Desarrollo Web (hijo)
├── Consultoría TI (hijo)
└── Formación (hijo)
Contacto
```

**Ventajas:**
- **URLs semánticas:** `dominio.com/servicios/desarrollo-web/`
- **Menús desplegables automáticos.**
- **Mejor organización del contenido.**
- **Breadcrumbs automáticos:** sistema de navegación (*migas de pan*) en la parte superior que muestra la ruta desde la página de inicio hasta la página actual.

---

## 3.14. Configuración avanzada de entradas

- **Opciones de publicación:**
  - **Visibilidad:** Público, Privado, Protegido con contraseña.
  - **Programación:** publicar inmediatamente o programar fecha/hora.
  - **Destacada:** añadir a portada o secciones especiales.
- **Metadatos importantes:**
  - **Extracto:** resumen para listados y SEO.
  - **Imagen destacada:** foto principal de la entrada.
  - **Slug:** parte final de la URL personalizable.
  - **Comentarios:** habilitar o deshabilitar por entrada.

---

## 3.15. Buenas prácticas de contenido en WordPress

- **Para páginas estáticas:**
  - Usar estructura clara con encabezados (`H1`, `H2`, `H3`).
  - Incluir llamadas a la acción (CTA).
  - Mantener consistencia en el tono corporativo.
  - Optimizar para conversiones.
- **Para entradas de blog:**
  - Longitud ideal: 800–2000 palabras.
  - Usar formato *scannable* (listas, negritas).
  - Incluir imágenes cada 300–400 palabras.
  - Terminar con una pregunta para fomentar comentarios.

---

## 3.16. Flujo de trabajo profesional

Proceso de creación de contenido:
1. **Planificación:** estructura y objetivos.
2. **Borrador:** contenido básico sin formato.
3. **Formato:** aplicar estilos y bloques.
4. **Medios:** añadir y optimizar imágenes.
5. **SEO:** meta descripción, etiquetas ALT.
6. **Revisión:** corregir ortografía y enlaces.
7. **Publicación:** programar o publicar inmediatamente.

---

## 3.17. Resumen de la unidad

**Hemos aprendido a:**
- Diferenciar entre entradas y páginas.
- Organizar contenido con categorías y etiquetas.
- Crear menús de navegación profesionales.
- Gestionar la biblioteca de medios eficientemente.
- Aplicar buenas prácticas de SEO y accesibilidad.

**Conceptos clave dominados:**
- Taxonomías de WordPress.
- Editor Gutenberg y bloques.
- Optimización de imágenes.
- Estructura web corporativa.

---

## 🔗 Relacionado
- [[Optativa|Optativa · Gestores de Contenido (Índice)]]
- [[Optativa-UD2-Teoria|UD2 · El Panel de Administración de WordPress]]

🏷️ #optativa #ud3 #wordpress #cms #gutenberg #seo #2daw
