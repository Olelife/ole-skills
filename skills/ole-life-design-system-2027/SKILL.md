---
name: ole-life-design-system-2027
description: "Implements and reviews Olé Life web UI against the 2027 design system after the Olé v1 rebranding: brand colors (indigo, plum, lilac, mint, sand, stone), Geist and Editorial Today typography, the new Olé logo with the spark inside the O, spacing, and usage guides for buttons, fields, cards, tables, badges, tabs, toast, modal, navigation, icons, footer, motion and photography. Contains only the shared design system; each screen's layout comes from its own screen design (handoff). This skill is the source of truth for the design system. Use when building or reviewing any Olé Life web UI or email, or when someone mentions the design system, tokens, índigo, ciruela, spark or the 2027 visual language."
---

# Sistema de diseño Olé Life 2027 · rebranding Olé v1

Esta skill sirve para construir y revisar la web, los correos y los documentos de Olé Life con el sistema del rebranding (Olé v1, versión 1.0, diciembre 2026) [70:2]. Aquí están los valores y las reglas más usados; cada sección enlaza al detalle.

## 1. Qué es y alcance

**Esto es el design system; el layout y el contenido de cada pantalla se toman del diseño de esa pantalla (handoff).** [77:349]

| Este archivo y sus referencias | Diseño de cada pantalla (handoff) |
| --- | --- |
| Fundamentos, tokens, marca, componentes reutilizables y reglas transversales | Layout, jerarquía de contenido, textos, destinos de navegación y pasos de un flujo concreto |

Usar esta skill al crear o revisar cualquier pantalla del portal, correo, PDF o UI de Olé Life. Al mantenerla, agregar solo lo que sirva para más de una pantalla. Si el handoff necesita algo que el sistema no tiene, no crear una variante por cuenta propia: anotarlo. Si el diseño de una pantalla contradice el design system, para colores, tipografía, componentes y demás reglas compartidas se aplica esta skill y se anota la diferencia.

**Fuente de verdad:** esta skill (este archivo, `references/` y `assets/`). Contiene los valores, las reglas y los recursos necesarios para implementar; no hace falta abrir otra herramienta.

**Origen de extracción, en construcción:** Figma [Olé Life New Design System 2027](https://www.figma.com/design/GAJ4L2QX88FOk5fQSaioNp/Ol%C3%A9-Life-New-Design-System-2027). La información se extrajo de ahí y se volcó en esta skill. Si el Figma cambia, ese cambio no se aplica hasta que se decida e incorpore a la skill. El índice temporal de páginas y nodos está en [fuentes.md](references/fuentes.md). El canvas anterior de Claude Design, con lima, periwinkle, Plus Jakarta Sans y el logo viejo, es solo historia.

**Citas temporales:** los números entre corchetes, por ejemplo [75:10], indican de qué nodo se extrajo el dato. Se quitarán cuando se cierren las decisiones abiertas. El valor o la regla ya está escrito en la skill. Un nombre de token como `surface/section` se escribe `--surface-section` en CSS.

**Si dos reglas no coinciden**, seguir este orden:

1. Los defaults **provisorios** de la sección 6 de este archivo, que prevalecen sobre las demás referencias en esos casos puntuales.
2. Este archivo, `SKILL.md`, para las demás reglas.
3. [tokens.css](references/tokens.css) junto con [tokens.json](references/tokens.json), y [guias-de-uso.md](references/guias-de-uso.md).
4. Los archivos de `references/components/` y las demás referencias. Lo marcado «sin fuente en Figma» o como propuesta o exploración no se usa como componente final.

Si se encuentra una contradicción dentro de la skill, anotarla y corregirla en la propia skill.

[readme.md](references/readme.md) conserva la voz de la marca, pero sus fundamentos visuales son anteriores al rebranding: no copiar colores ni tipografía de ahí.

## 2. Principios del sistema

1. **Usar siempre tokens semánticos.** Los componentes referencian `--surface-*`, `--text-*`, `--action-*` y `--border-*`, nunca valores sueltos ni primitivas de marca [75:7] [75:96].
2. **Una base neutra y el color con significado.** Página arena, contenido blanco, una sola acción principal por pantalla o ventana. Cada producto conserva su color [1282:181] [135:116] [96:588].
3. **Reutilizar antes de crear.** Usar los componentes, estilos de texto, íconos y logos oficiales; no dibujar variantes locales ni menús a medida [1282:164] [53:14] [1379:10771]. Las pantallas usan los componentes del DS (Botón, Pill, Tabs, Input, Table, Modal…), nunca HTML o estilos sueltos; si falta un componente, se crea primero en el DS.
7. **Corregir en lo compartido.** Cada corrección visual se resuelve en el componente o token compartido. Un problema visto en una pantalla se asume global hasta comprobar lo contrario.
8. **Analizar antes de implementar.** Antes de implementar una pantalla nueva o con muchas diferencias, hacer un análisis visual: inventario de elementos, tokens, SVG y brechas contra esta skill.
4. **Todo estado se lee sin depender del color.** Un error, un badge o un cambio de estado lleva texto e ícono cuando corresponde [54:67] [5:6] [53:68].
5. **Mobile adapta el componente, no lo reduce.** Usar la variante mobile oficial de navegación, tablas y ventanas [53:25] [34:460] [1282:143].
6. **El movimiento informa.** Acompaña una acción o una espera; no decora ni distrae mientras se completa un formulario [1099:594].

## 3. Fundamentos

### 3.1 Color

Fuente: [75:5]. Un solo tema. Ya no existen lima, periwinkle, `ink` azulado ni tema gris. Los alias del final de `tokens.css` solo mantienen código viejo: no usarlos en implementaciones nuevas.

| Token | Hex / valor | Uso |
| --- | --- | --- |
| `--surface-section` | `#F6F6F3` arena | Fondo de página y de sección; campo deshabilitado; hover del menú |
| `--surface-base` | `#FFFFFF` | Tarjetas, tablas, campos, cabeceras y modales |
| `--surface-block` | `#E0E1DC` piedra | Bloques de cifras, totales y subtotales |
| `--surface-brand` | `#2C90FF` índigo | Fondos de cierre; mismo color que `--icon-spark` y `--action-indigo` |
| `--surface-deep` | `#2C104D` ciruela | Fondos profundos y footer |
| `--surface-deep-black` | `#000000` | Encabezado de tabla, toast y selección activa |
| `--product-vida` | `#BA9FDC` lila | Producto Vida |
| `--product-ahorro` | `#6FF4AE` menta | Producto Ahorro; nunca para barras de progreso [1282:184] |
| `--product-retiro` | `#2C104D` ciruela | Producto Retiro, con texto blanco |
| `--action-cta` / `--action-cta-text` | `#000000` / `#FFFFFF` | Acción principal sobre fondos claros y de color |
| `--action-cta-hover` | `#2C104D` | Hover de la acción principal negra (ver sección 6) |
| `--action-cta-inverse` | `#FFFFFF` | Acción inversa sobre fondo oscuro |
| `--action-indigo` / `--action-indigo-hover` / `--action-indigo-text` | `#2C90FF` / `#1A7AE6` / `#FFFFFF` | Acción principal sobre fondos oscuros; el texto cambia de forma provisoria (sección 6) |
| `--action-indigo-tint` | `#E8F3FF` | Ítem activo del menú y fondos de selección suave |
| `--icon-spark` | `#2C90FF` | Spark en color de la marca |
| `--border-default` / `--border-strong` | `#E0E1DC` / `#000000` | Bordes y separadores de 1 px / borde enfatizado y hover de campos |
| `--border-focus` | `#2C90FF` | Borde del control con foco |

**Texto** [75:63]: no hay grises propios. Sobre fondos claros se usa negro con opacidad; sobre fondos oscuros (`#2C104D`, `#1A0830`, `#1E1330`, `#000000`), blanco puro `--text-inverse` en el portal [1282:182].

| Token | Valor | Uso |
| --- | --- | --- |
| `--text-primary` | negro 100 % | Títulos y texto principal |
| `--text-secondary` | negro 75 % | Descripciones de tarjetas y nivel actual del breadcrumb |
| `--text-body` | negro 70 % | Texto corrido |
| `--text-tertiary` | negro 60 % | Metadatos, placeholders y separadores |
| `--text-eyebrow` | negro 50 % | Volanta sobre claro; contraste insuficiente (sección 6) |
| `--text-inverse` | `#FFFFFF` | Texto sobre fondos oscuros y botones negros |
| `--text-inverse-secondary` / `--text-inverse-body` | blanco 75 % / 70 % | Textos secundarios en piezas de marca oscuras, como enlaces del footer y volanta oscura |
| `--text-inverse-tertiary` | blanco 45 % | Copyright del footer; contraste insuficiente (sección 6) |
| `--text-link` | `#0A5BC0` | Enlaces de texto y destino activo de la barra mobile |
| `--text-menu-active` | `#0A5BC0` | Texto e ícono del ítem activo del menú lateral Light [347:1555] [347:1568] |
| `--text-outline-brand` | `#0A5BC0` | Texto y borde de acciones secundarias de contorno azul [512:4782] [1249:2691] |
| `--ui-indigo-ink` | `#1B5CA7` | Texto informativo (`--ui-info-text`); no es el texto del menú activo |

**Estados** [136:180]: el texto de un aviso usa siempre el tono `-text`.

| Estado | Base | Fondo | Texto | Significado |
| --- | --- | --- | --- | --- |
| Error | `--ui-error` `#C41E56` | `--ui-error-bg` `#FDEEF3` | `--ui-error-text` `#9E1543` | Error de validación o rechazo |
| Advertencia | `--ui-warning` `#F5A300` | `--ui-warning-bg` `#FFF6DD` | `--ui-warning-text` `#7A4A00` | Pendiente; el ámbar solo va en íconos y bordes |
| Éxito | `--ui-success` `#6FF4AE` | `--ui-success-bg` `#EEFEF5` | `--ui-success-text` `#0C6E3C` | Confirmación o aprobación |
| Información | `--ui-info` `#2C90FF` | `--ui-info-bg` `#E6F2FF` | `--ui-info-text` `#1B5CA7` | Información y filas seleccionadas |

### 3.2 Tipografía

Fuente: [tipografia.md](references/tipografia.md) [75:222]. **Editorial Today** para titulares y caption; **Geist** para la interfaz; **Geist Mono** para códigos. No usar Plus Jakarta Sans ni Outfit. Mientras falte el archivo de Editorial Today, aplicar el default provisorio de la sección 6.

Cada estilo conserva el peso, el tamaño, el alto de línea y la familia. El tracking se aplica aparte: `--tracking-display` (−3 %), `--tracking-tight` (−2 %), `--tracking-eyebrow` (+8 %) y `--tracking-otp` (12 px).

```css
font: var(--type-body);
/* Un estilo con tracking, por ejemplo: */
/* font: var(--type-modal-title); letter-spacing: var(--tracking-tight); */
```

| Token | Familia | Tamaño / alto (px) | Peso | Tracking | Uso |
| --- | --- | --- | --- | --- | --- |
| `--type-title` | Editorial Today | 150 / 150 | 400 | −3 % | Título editorial de máxima jerarquía; reservado al título principal de pantalla [1282:161] |
| `--type-h1` | Editorial Today | 100 / 108 | 400 | −3 % | Titular editorial grande |
| `--type-h2` | Editorial Today | 75 / 68 | 400 | −3 % | Titular editorial; sección de cierre [96:781] |
| `--type-h3` | Editorial Today | 60 / 65 | 400 | −3 % | Titular editorial menor; titular del correo Editorial [153:342] |
| `--type-modal-title` | Editorial Today | 32 / 36 | 600 | −2 % | Modales, hojas inferiores, paneles y avisos [1282:144] |
| `--type-document-title` | Editorial Today | 28 / 32 | 400 | 0 | Títulos de PDF [1352:46209] |
| `--type-caption` | Editorial Today | 20 / 28 | 400 | 0 | Texto editorial breve de apoyo (caption) |
| `--type-section` | Geist | 44 / 44 | 400 | −3 % | Título de sección y valor de StatBlock [96:643] |
| `--type-h4` | Geist | 36 / 44 | 400 | −3 % | Subtítulo grande de interfaz, según el handoff |
| `--type-card-title` | Geist | 34 / 40 | 400 | 0 | Título de ProductCard y tarjetas grandes |
| `--type-title-m` | Geist | 30 / 36 | 400 | −2 % | Título intermedio; también montos destacados |
| `--type-quote` | Geist | 30 / 38 | 400 | 0 | Citas de testimonios, de 1 a 3 frases [96:676] |
| `--type-title-s` | Geist | 26 / 32 | 400 | −2 % | Título compacto de un bloque |
| `--type-title-s-medium` | Geist | 26 / 32 | 500 | −2 % | Título compacto con énfasis; tarjeta del tour [194:45] |
| `--type-paragraph` | Geist | 24 / 32 | 400 | −2 % | Párrafo introductorio |
| `--type-cta` | Geist | 20 / 24 | 500 | 0 | Llamados a la acción de marca (PillButton legado); no para los botones del portal |
| `--type-body` | Geist | 15 / 20 | 400 | 0 | Texto predeterminado: párrafos, campos y tablas [1282:163] |
| `--type-body-medium` | Geist | 15 / 20 | 500 | 0 | Énfasis, enlaces, botones del portal Grande y Mediano |
| `--type-small` | Geist | 14 / 16 | 400 | 0 | Texto secundario y etiquetas de datos |
| `--type-label` | Geist | 12 / 16 | 500 | 0 | Etiquetas de campos y botones chicos |
| `--type-helper` | Geist | 12 / 16 | 400 | 0 | Ayuda y mensajes de campos [138:16] |
| `--type-eyebrow` | Geist | 12 / 16 | 500 | +8 % | Volanta en MAYÚSCULAS, de 1 a 3 palabras, antes de un título [96:548] |
| `--type-otp` | Geist Mono | 40 / 48 | 600 | 12 px | Código de verificación [239:4295] |

La familia y la escala se aplican igual en todo el sitio, desde los tokens `--type-*` y `--font-*`; ninguna pantalla define su propia familia o tamaño.

Las cabeceras del portal usan Editorial Today con medidas propias. No copiar el tamaño de 150 px a una cabecera compacta. Ficha: [CabeceraPagina.md](references/components/CabeceraPagina.md).

| Cabecera | Estilo del título | Padding (arriba / lateral / abajo) |
| --- | --- | --- |
| Escritorio, sección [512:4780] [1249:2674] | `--type-page-title`: Editorial Today 32/36,57, peso 600, tracking −1 % | 26 / 40 / 26 px |
| Escritorio, detalle simple o con acciones [521:2352] | `--type-detail-title`: Editorial Today 32/35,84, peso 700, tracking −3 % | 26 / 40 / 26 px |
| Mobile, principal con acción o detalle | `--type-page-title-mobile`: Editorial Today 28/31,36, peso 700, tracking −3 % | 16 / 16 / 16 px |

La cabecera de página es una **franja blanca a todo el ancho del área de trabajo**, pegada arriba, sin radio, sin sombra y sin margen: no es una tarjeta blanca flotante. Los componentes de cabecera [1281:1320] y [1288:2164] muestran 42/48 y 26/29,12; las pantallas aprobadas usan 32 (ver sección 6).

La descripción opcional de la cabecera de detalle va debajo del título, separada por 10 px, en Geist 14,5/22,48, peso 400. El título y las acciones de escritorio se separan 24 px; en mobile la acción ocupa todo el ancho.

### 3.3 Espaciado, radios, sombras y grilla

Fuente: [75:340].

- **Espaciado:** base 4. `--space-4`, `--space-8`, `--space-12`, `--space-16`, `--space-24`, `--space-32` y `--space-40`, cada uno con ese valor en px. Usarlos en padding, gap y separaciones [75:372]. Excepción definida: `--button-lg-pad-x` = 30 px en botones. Las tarjetas de producto y los bloques de cifras usan 24 px.
- **Radios** [75:345]:

| Token | Valor | Uso |
| --- | --- | --- |
| `--radius-panel` | 20 px | Columnas, secciones y modales |
| `--radius-card` | 18 px | ProductCard y tarjetas |
| `--radius-block` | 16 px | Fotos, StatBlock, campos, tablas y toast |
| `--radius-pill` | 999 px | Botones con fondo, chips, badges y círculos |
| `--radius-fantasma-md` / `--radius-fantasma-sm` | 12 px / 10 px | Botón Fantasma Grande y Mediano / Chico [154:274] |
| `--radius-portal` | 14 px | Tablas, secciones y tarjetas de métricas del portal [512:4828] [521:1778] [1290:459] |
| `--radius-popover` | 12 px | Popover de columnas [683:12939] |
| `--radius-sheet` | 24 px | Esquinas superiores de la hoja inferior mobile [10:128] |

En general, las superficies se separan con cambios de fondo y bordes de 1 px. Usar sombras **solo** donde el componente oficial las tiene (sección 6).

| Nivel | Token | Valor | Uso |
| --- | --- | --- | --- |
| Plano | — | sin sombra | Página, secciones y piezas de marca [75:441] |
| Contorno | `--effect-chip-hairline` | filete interno 1 px, negro 6 % | Chips de color [69:71] |
| Suave | `--shadow-soft` | `0 2px 8px` negro 12 % | Tarjetas y tablas [101:47] |
| Editorial | `--shadow-editorial` | `0 1px 3px` y `0 12px 32px -6px` | Módulos editoriales destacados [1155:1840] |
| Elevado | `--shadow-raised` | `0 16px 40px` negro 12 % | Modales, hojas, desplegables y toasts [101:48] |
| Portal | `--shadow-portal` | `0 1px 3px rgba(24, 37, 44, 0.05)` | Tablas, secciones y tarjetas del portal [521:1778] [1290:459] |
| Modal del portal | `--shadow-modal` | `0 14px 40px rgba(24, 37, 44, 0.12)` | Modales y hojas [1290:1698] |
| Popover | `--shadow-popover` | `0 8px 20px rgba(24, 37, 44, 0.18)` | Popover de columnas [683:12939] |
| Sobre foto | `--shadow-text-on-photo` | `0 1px 10px` 55 % | Texto sobre fotografía [182:189] |
| Foco | `--focus-ring` | anillo 3 px índigo 35 % | Control con foco [101:49] |
| Foco con error | `--focus-ring-error` | anillo 1 px `#B3213F` | Campo inválido; usar `#C41E56` de forma provisoria [101:50] |

**Shell del portal** [512:4774] [521:2339]: en escritorio, menú lateral de 248 px (76 px contraído) y área de trabajo; margen lateral del contenido `--page-gutter` 40 px, igual en la cabecera y en el contenido; en mobile, 16 px. El margen y la alineación los define el shell, no cada página. El fondo llega hasta el borde superior del viewport, no hay overscroll y el menú lateral no se mueve con el scroll. Detalle: [shell-y-layout.md](references/shell-y-layout.md).

**Grilla** [75:412]: escritorio sobre lienzo de 1920 px, `--grid-columns` 12, `--grid-column` 118 px, `--grid-gutter` 24 px y `--grid-margin` 120 px. Tres columnas miden 402 px, el ancho de ProductCard. En anchos menores, seguir el handoff y mantener el margen y la separación dentro de la escala.

### 3.4 Iconografía

Fuente: [Iconografía](references/guias-de-uso.md#iconografía). Usar el set propio incluido en la skill, con todos los SVG en [iconos.md](references/iconos.md) [1279:28125]: generales [1098:3979], formulario [1098:747], navegación Light [1088:1719] y lista [1098:3978]. Son íconos de línea sobre una grilla de 24, con puntas y uniones redondeadas, en `currentColor`. No mezclar otras familias ni usar emoji [53:42]. Desde el 30/12 existe el catálogo unificado «Iconografía» [1730:242]: grilla de 24 × 24, trazo 1,5 px, con 39 íconos nuevos `Ícono/*` [1730:16] (sección 05 de [iconos.md](references/iconos.md)). **Los íconos son siempre SVG del DS**, nunca caracteres de texto (✕, ‹, →, ···). La flecha de los indicadores es `icon/arrow-up-right`, diagonal ascendente hacia la derecha [886:1394].

| Uso | Tamaño | Trazo |
| --- | --- | --- |
| Interfaz general (`Icon/*`) | 20 × 20 px | 1,67 px [151:263] |
| Menú lateral | 18 px | 1,7 px |
| Barra mobile | 22 px | 1,8 px; 2,1 px activo |
| Campos | 16 px (alerta), 18 px (ojo), 20 px (formulario) | el del set [1098:747] |
| Navegación Light y acciones de lista | 24 px en el set | el del set [1088:1719] [1098:3978] |

Cada sección tiene un ícono, el mismo en escritorio y mobile. Icon/Arrow right va siempre dentro de un contenedor oscuro y no se rota: para volver se usa la flecha izquierda [96:347]. La spark es un ornamento de marca, no un ícono de interfaz.

### 3.5 Logo

Fuente: [marca.md](references/marca.md) [1379:10769]. «Olé» lleva la spark dentro de la O. Usar siempre uno de los SVG oficiales [70:15], en proporción 120:60,5 (base 120 × 60,5 px), con un área de respiro de media altura del logo por todos los lados [1379:11024].

| Variante | Archivo | Cuándo usarla |
| --- | --- | --- |
| Black | `assets/ole-logo-black.svg` | Principal sobre blanco o arena |
| White | `assets/ole-logo-white.svg` | Principal sobre ciruela o negro; footer |
| MonoBlack | `assets/ole-logo-monoblack.svg` | Sobre índigo, lila o menta, o impresión a una sola tinta |
| MonoWhite | `assets/ole-logo-monowhite.svg` | A una tinta sobre fondo oscuro o fotografía oscura; nunca sobre claro o piedra |
| Spark sola | `assets/ole-spark.svg` | Menú lateral contraído (31 × 31 px) o acento decorativo; no va sobre índigo [70:10] |

No estirar, rotar, redibujar, recolorear ni pintar el logo con máscaras. `assets/ole-logo.webp` y `assets/ole-isotipo.webp` son el logo anterior y no se usan.

### 3.6 Movimiento

Fuente: [movimiento.md](references/movimiento.md) [53:76]. Máximo **320 ms**. La curva solo está definida para el menú lateral. **Provisorio:** en los demás elementos usar la misma curva, `cubic-bezier(.2,.8,.2,1)`, salvo que la ficha del componente indique otra.

| Elemento | Duración y curva |
| --- | --- |
| Menú lateral, ampliar o contraer | 320 ms, `cubic-bezier(.2,.8,.2,1)`; textos salen en 100 ms; íconos quietos [53:78] |
| Hoja «Más» mobile y panel de filtros | 280 ms [53:79] [51:1368] |
| Tour | foco 300 ms; puntos 200 ms [53:80] |
| Toast | entrada 320 ms; salida sin animación; permanece 5 s en éxito y 8 s en error [53:81] |
| Lista desplegable | 160 ms; el ejemplo usa `ease-out` [37:96] |
| Filas de tabla | fade de 240 ms escalonado [34:191] |

Las implementaciones nuevas usan `motion` y `vaul` para transiciones y hojas. No usar las animaciones de ambiente anteriores (malla, pulso, lectura).

**Transiciones de interfaz nuevas: 150–250 ms con easing de salida** (`--ease-out`): `--motion-fast` 150 ms para hover y feedback, `--motion-base` 200 ms para popovers, tabs y contenido que reemplaza a un skeleton, `--motion-slow` 250 ms para modales, hojas, cambio de pantalla y sidebar. Las duraciones del Figma de arriba (hasta 320 ms) se conservan para esas piezas. Se anima: apertura y cierre de modales y hojas, cambio de pantalla (sin remontar; los cambios de query como `?tab` no disparan la transición), colapso del sidebar e indicador activo, drawer mobile, popovers, indicador de tabs, hover, entrada del contenido después de un skeleton y feedback de copiado. No se anima nada decorativo que distraiga. Detalle: [movimiento.md](references/movimiento.md).

### 3.7 Fotografía y tramas

- **Fotografía** [70:6]: las personas están en el centro; la naturaleza es el escenario. Luz natural, estilo documental y diversidad de la región [77:6] [77:69]. Elegir una de las ocho líneas del Imaginario: Close to life, Feeling alive, Touches of life, Life in bloom, Life together, Sparks of life, Life untamed y Human scale. Formatos: 3:4 para portadas, 4:5 para retratos y 3:2 para paisajes [77:58]. Testimonios solo reales y con autorización [96:676]. Usos y prompts: [fotografia-usos.md](references/fotografia-usos.md) y [fotografia.md](references/fotografia.md).
- **Tramas** [339:8739]: fondos vectoriales **Rayos** (fragmentos de la spark) y **Cortes** (rombos y estrellas). Usar una de las ocho variantes sin recolorear, y proteger el texto con un scrim o ponerlo en una zona lisa. Sus verdes exclusivos no son colores de interfaz. Ver [patrones-graficos.md](references/patrones-graficos.md).

## 4. Catálogo de componentes

Leer primero la sección correspondiente de [guias-de-uso.md](references/guias-de-uso.md) para elegir la variante y, si existe, la ficha del componente para medidas, comportamiento y ejemplo en React.

### Acciones

| Componente | Cuándo usarlo |
| --- | --- |
| [BotonPrimario](references/components/BotonPrimario.md) y [variantes de botón](references/guias-de-uso.md#botones) | Ejecutar una acción: principal (una sola), secundaria, en espera, acento Ahorro, fantasma o solo ícono |
| [Link de texto](references/guias-de-uso.md#tabs-paginador-y-breadcrumb) | Llevar a otro contenido con un enlace discreto, como «Ver todos» |
| [BarraEdicion](references/components/BarraEdicion.md) | Indicar que hay una edición en curso y ofrecer guardar o cancelar |

### Formularios

| Componente | Cuándo usarlo |
| --- | --- |
| [CampoFormulario](references/components/CampoFormulario.md) | Pedir texto libre o mostrar un buscador, con etiqueta visible |
| [CampoCodigo](references/components/CampoCodigo.md) | Pedir un código de verificación de seis dígitos |
| [CampoMonto](references/components/CampoMonto.md) | Elegir un monto dentro de un rango, con botones para disminuir y aumentar |
| [Desplegable](references/components/Desplegable.md) | Elegir una opción entre varias que conviene ocultar hasta que se necesiten |
| [SelectorCodigoPais](references/components/SelectorCodigoPais.md) | Elegir el prefijo telefónico a la izquierda de un campo de teléfono |
| [SelectorSegmentado](references/components/SelectorSegmentado.md) | Elegir entre pocas opciones excluyentes que conviene ver a la vez |
| [Tarjeta seleccionable](references/guias-de-uso.md#primitivos-de-formulario-y-banners) | Decidir entre dos alternativas presentadas como tarjetas |
| [TarjetaOpcion](references/components/TarjetaOpcion.md) | Agregar o quitar una opción adicional que puede habilitar opciones dependientes |
| [Carga de archivo](references/guias-de-uso.md#primitivos-de-formulario-y-banners) | Subir un archivo mostrando formatos permitidos y tamaño máximo |
| [RequisitosContrasena](references/components/RequisitosContrasena.md) | Mostrar en vivo qué requisitos cumple una contraseña nueva |
| [PasoAcordeon](references/components/PasoAcordeon.md) | Dividir un formulario en pasos numerados, con un solo paso abierto |
| [Filtros](references/components/Filtros.md) | Filtrar una colección y mostrar o quitar los filtros aplicados |

### Navegación

| Componente | Cuándo usarlo |
| --- | --- |
| [MenuLateral](references/components/MenuLateral.md) y [navegacion.md](references/navegacion.md) | Navegación principal del portal en escritorio, expandida o contraída |
| [MenuMobile](references/components/MenuMobile.md) | Navegación del portal en mobile: barra superior, barra inferior y hoja «Más» |
| [Tabs](references/components/Tabs.md) y [guía](references/guias-de-uso.md#tabs-paginador-y-breadcrumb) | Alternar entre contenidos del mismo nivel dentro de una vista |
| [CabeceraPagina](references/components/CabeceraPagina.md) y [shell-y-layout.md](references/shell-y-layout.md) | Abrir una vista del portal con el título y sus acciones; variantes sección, detalle y perfil |
| [Breadcrumb](references/guias-de-uso.md#tabs-paginador-y-breadcrumb) | Mostrar la ruta de una vista de detalle en escritorio |
| [Paginador](references/guias-de-uso.md#tabs-paginador-y-breadcrumb) | Recorrer por páginas una colección larga en escritorio |
| [RielPasos](references/components/RielPasos.md) y [Stepper](references/guias-de-uso.md#primitivos-de-formulario-y-banners) | Indicar en qué paso está la persona, sin incluir el contenido del paso |
| [FilaNavegable](references/components/FilaNavegable.md) | Abrir el detalle desde una lista con pocos datos por registro |
| [SelectorVista](references/components/SelectorVista.md) | Cambiar una misma colección entre vista Tabla y Pipeline |
| [SelectorColumnas](references/components/SelectorColumnas.md) | Permitir mostrar u ocultar columnas de una tabla |
| [SelectorIdioma](references/components/SelectorIdioma.md) | Cambiar el idioma entre ES, EN y PT |

### Contenido y datos

| Componente | Cuándo usarlo |
| --- | --- |
| [Tabla](references/components/Tabla.md) | Listar y comparar registros con las mismas columnas |
| [TablaDatos](references/components/TablaDatos.md) | Mostrar pares etiqueta-valor de solo lectura |
| [ResumenImportes](references/components/ResumenImportes.md) | Mostrar un importe, su desglose y la acción para continuar antes de confirmar |
| [TarjetaIndicador](references/components/TarjetaIndicador.md) | Mostrar un indicador con su dato complementario y el acceso al detalle con flecha diagonal |
| [BotonCopiar](references/components/BotonCopiar.md) | Copiar un código, identificador o dato de contacto, con feedback |
| [TarjetaKPI](references/components/TarjetaKPI.md) y [StatBlock](references/guias-de-uso.md#tarjetas-y-bloques) | Dar una lectura rápida de indicadores numéricos antes del detalle |
| [TarjetaAcceso](references/components/TarjetaAcceso.md) | Ofrecer un acceso directo con foto a otra sección o recurso |
| [TarjetaDestacada](references/components/TarjetaDestacada.md) | Destacar un único contenido editorial o promocional con una acción |
| [TarjetaProgreso](references/components/TarjetaProgreso.md) | Mostrar el avance hacia metas sucesivas de un periodo |
| [ProgresoAnillos](references/components/ProgresoAnillos.md) | Mostrar tres objetivos relacionados que avanzan en secuencia; para un solo valor, barra índigo [1282:184] |
| [ProductCard](references/guias-de-uso.md#tarjetas-y-bloques) | Presentar un producto con su color: Vida, Ahorro o Retiro |
| [TestimonialCard](references/guias-de-uso.md#tarjetas-y-bloques) | Mostrar un testimonio real con foto autorizada |
| [Carrusel](references/components/Carrusel.md) | Mostrar por partes una colección complementaria de tarjetas |
| [Acordeon](references/components/Acordeon.md) | Ocultar un detalle complementario hasta que la persona lo pida |
| [ChipPersona](references/components/ChipPersona.md) | Identificar a la persona asociada a un contenido |
| [Badges](references/guias-de-uso.md#tablas-listas-y-badges) | Etiquetar la categoría o el estado de un registro |
| [Volanta](references/guias-de-uso.md#eyebrow--volanta) | Anticipar en pocas palabras el contexto de un título |
| [CodigoQR](references/components/CodigoQR.md) | Permitir continuar en el celular, descargar o compartir un enlace escaneable |

### Feedback

| Componente | Cuándo usarlo |
| --- | --- |
| [Toast](references/components/Toast.md) | Confirmar de forma breve el resultado de una acción |
| [Banner de estado](references/guias-de-uso.md#primitivos-de-formulario-y-banners) | Mantener un aviso contextual dentro del contenido, con una acción opcional |
| [Estados vacíos y de carga](references/guias-de-uso.md#estados-vacíos-y-de-carga) y [estados-de-carga.md](references/estados-de-carga.md) | Explicar que no hay datos, o mostrar un skeleton con la forma del contenido mientras se carga |
| [CargaRedireccion](references/components/CargaRedireccion.md) | Informar la espera mientras el sistema lleva a la persona a otro destino |

### Overlays

| Componente | Cuándo usarlo |
| --- | --- |
| [Modal](references/components/Modal.md) | Pedir atención para un formulario corto, una confirmación o una elección; en mobile es una hoja inferior |
| [ModalCompartir](references/components/ModalCompartir.md) | Elegir y configurar un solo canal para compartir: correo, WhatsApp o link |
| [Tooltip y aviso de ítem bloqueado](references/guias-de-uso.md#tooltips-y-avisos-del-menú) | Nombrar un ícono del menú contraído o explicar qué falta para habilitar un ítem |
| [Popover](references/components/Popover.md) | Mostrar opciones desde un botón (columnas, filtros, menús) en un panel flotante que no cambia el tamaño del contenedor |
| [BotonFlotanteAyuda](references/components/BotonFlotanteAyuda.md) | Abrir la ayuda desde cualquier pantalla del portal, sin tapar contenido |
| [Tour](references/components/Tour.md) | Guiar un recorrido por la interfaz, con un máximo de siete paradas |

### Marca y canales

| Componente | Cuándo usarlo |
| --- | --- |
| [Logo y spark](references/marca.md) | Identificar a Olé Life, con la variante que corresponde al fondo |
| [CabeceraOscura](references/components/CabeceraOscura.md) | Cabecera de marca para una página que no tiene menú lateral |
| [Footer y ClosingSection](references/guias-de-uso.md#footer-y-cierre) | Cerrar una página con enlaces institucionales o con un único llamado final |
| [EmailTransaccional](references/components/EmailTransaccional.md) | Construir un correo con la plantilla Editorial y estilos en línea |
| [Documentos PDF](references/documentos-pdf.md) | Aplicar las reglas comunes a un documento impreso o PDF; su layout sale del handoff |

## 5. Reglas transversales

### Estados

| Estado | Regla |
| --- | --- |
| Reposo y completo | Campo de 48 px, radio 16, fondo blanco y borde `--border-default`, con etiqueta arriba. Completo mantiene el mismo aspecto con el valor [5:85]. |
| Hover | Cada variante cambia según su ficha, sin cambiar de tamaño. Botón negro: sección 6. Botón índigo: `--action-indigo-hover`. Secundario: fondo `#EAF4FF` y borde índigo. Campo: borde `--border-strong` [163:102]. Menú: fondo arena [53:32]. |
| Foco | Borde `--border-focus` y anillo `--focus-ring` de 3 px índigo al 35 % [101:49]. Usarlo en todos los controles interactivos con foco de teclado (`:focus-visible`); no quitarlo sin reemplazo. |
| Deshabilitado | Botón negro al 40 %, mismos tamaño y forma, `<button disabled>` y sin hover [135:136]. Campo con fondo arena, borde punteado y etiqueta al 50 % [5:70]. No usar deshabilitado para representar una carga [93:165]. |
| Error | Campo con fondo `--ui-error-bg`, borde `--ui-error`, anillo de error y mensaje con ícono de alerta que dice cómo corregirlo [5:85]. También aplica a selectores. |
| Éxito | Campo con borde `--ui-success-border` `#4AAB87` de 1,5 px y check [163:109]. Los demás avisos usan la rampa de éxito y un texto que confirma el resultado. |
| Seleccionado | Selectores y opciones elegidas en negro con texto blanco [1282:145]; tarjeta seleccionable con borde y control índigo [579:446]; menú activo con fondo `--action-indigo-tint` y barra índigo de 3 px [53:32]. |
| Carga y vacío | Skeleton con la forma del contenido en toda la web, sin spinner [51:1511]. El vacío dice qué pasó y qué hacer [34:429]. Ver [estados-de-carga.md](references/estados-de-carga.md). |
| Autocompletado | El fondo del autocompletado del navegador se neutraliza; el campo autocompletado se marca en todo su contenedor con un token del DS, nunca con el celeste del navegador. |

### Accesibilidad

- **Contraste:** usar como criterio general WCAG AA: 4,5:1 para texto normal y 3:1 para texto grande, íconos y controles. En avisos, escribir con los tokens `-text` [136:181]. Sobre fotos y tramas, asegurar la lectura con scrim [408:860]. Resolver las combinaciones conocidas con la sección 6.
- **No depender solo del color:** errores con ícono y mensaje [5:6], badges con texto y estados seleccionados también expuestos por semántica.
- **Foco y teclado:** todos los controles se operan con teclado y muestran el foco. Los tooltips también abren con foco y se asocian con `aria-describedby` [51:289]. El modal usa `role="dialog"` y `aria-modal="true"`, retiene el foco, se cierra con Escape y devuelve el foco al origen.
- **Nombres accesibles:** cada campo tiene `<label>` asociado; la ayuda y el error se vinculan con `aria-describedby`, y el campo inválido lleva `aria-invalid="true"`. Todo botón de solo ícono tiene `aria-label` que describe la acción [158:174]. Los íconos decorativos y la spark decorativa llevan `aria-hidden="true"` [70:10]; el logo con significado lleva la alternativa «Olé Life».
- **Anuncios:** toast de éxito con `role="status"` y de error con `role="alert"`.
- **Área táctil:** mínimo 38 px en botones; en mobile, preferir 44 px o más [4:580].
- **Movimiento reducido:** con `prefers-reduced-motion: reduce`, eliminar transiciones y animaciones: el cambio es instantáneo y los elementos quedan quietos [53:72].

### Responsive

**Breakpoints por defecto (provisorios):** los diseños de referencia son escritorio (lienzo de 1920) y mobile (390); los cortes todavía no están decididos. Usar estos; si el proyecto ya tiene otros que reproducen el handoff, conservarlos.

| Rango | Ancho | Aplicación |
| --- | --- | --- |
| Mobile | menos de 768 px | Variantes mobile. Revisar a 390 px. |
| Tablet | 768 a 1023 px | Variantes mobile por debajo de 1024 px para la navegación del portal; contenido en 2 columnas cuando entre. |
| Escritorio | 1024 px o más | Variantes de escritorio. Entre 1024 y 1279 px, preferir el menú lateral contraído. |

| Elemento | Escritorio | Mobile |
| --- | --- | --- |
| Navegación | Menú lateral Light, 248 px o 76 px contraído | Barra inferior de hasta 5 posiciones con la acción principal al centro y «Más» al final, más top bar [53:25] |
| Detalle | Breadcrumb y cabecera blanca | Top bar negra con «‹», sin breadcrumb; acciones secundarias de solo ícono [1282:126] [1282:127] [1282:185] |
| Modal | Centrado, 440 px | Hoja inferior a todo el ancho [10:128] |
| Toast | 440 × 60 px, arriba a la derecha | Arriba, a todo el ancho [54:116] |
| Tabla | Tabla con selector de columnas y paginador | Tarjetas con pares dato-valor y «Ver más»; filtros con botón de solo ícono de 44 px [34:460] |
| Campos | 48 px de alto | 50 px; el contenido se desplaza para que el campo activo quede visible sobre el teclado [5:85] |
| Pasos y tarjetas | Riel de pasos y grilla de tarjetas | Riel horizontal o resumen «Paso 1 de 4»; tarjetas apiladas o en carrusel [1148:3285] |
| Resumen de importes | Panel lateral | Barra inferior expandible [41:375] |

### Contenido y copy

- Español neutro de Latinoamérica, con **tú**: «Completa», «Puedes», «Ingresa». Sin voseo ni emoji.
- No asumir un país, una moneda ni un documento nacional: usar los datos del contexto. Decir «asesor», no «agente», y usar palabras que la persona reconozca («verifica tu identidad», no «proceso KYC»).
- Una acción principal por pantalla o ventana. El título dice qué hacer y el texto siguiente, solo lo necesario.
- Los botones dicen qué pasa: «Volver a escanear mi documento», no «No».
- Las etiquetas de campo siempre se ven arriba; el placeholder es solo un ejemplo [5:85]. Lo obligatorio lleva `*`.
- Los errores y vacíos explican qué pasó y cómo seguir, sin culpar: «Escribe un correo válido, por ejemplo nombre@correo.com.» [165:131].
- Volantas de 1 a 3 palabras, en mayúsculas, sin información crítica [96:553].
- Encabezados de tabla y etiquetas en formato oración: solo la primera letra en mayúscula.
- Los textos accesibles (`aria-label` de skeleton, copiar, cerrar) se traducen a ES, EN y PT.
- **Números y montos (INT):** formato en-US, coma de miles y punto decimal («US$ 250,000», «US$ 52,840.00», «88.4%»), con un solo formateador del DS. Ver [formato-numeros.md](references/formato-numeros.md).

Más ejemplos en [readme.md](references/readme.md#voz-y-contenido).

## 6. Decisiones abiertas y pendientes de decisión

Detalle en [decisiones-abiertas.md](references/decisiones-abiertas.md). Los siguientes defaults son **decisiones provisorias de esta skill, todavía sin cierre definitivo**. Aplicarlos, anotar en la verificación cuáles se usaron y reemplazarlos cuando diseño decida. No cambiar los tokens compartidos hasta entonces.

| Tema | Qué falta o qué está en conflicto | Default provisorio |
| --- | --- | --- |
| Editorial Today | No hay archivo de fuente cargado [75:226]. En web se usó Geist y en algunos PDF, Geist Serif. | **Provisorio:** mantener todos los tokens `--type-*` con su peso y tamaño, y usar Geist como reemplazo en web, correos y PDF. Ya es el primer fallback de `--font-display`; al incorporar el archivo con `@font-face`, todo vuelve a Editorial Today. |
| Breakpoints | Falta definir los cortes entre mobile y escritorio. | **Provisorio:** mobile < 768 px; tablet 768–1023 px; escritorio ≥ 1024 px, como en la sección 5. |
| Variables no legibles | La API de Figma no permite leer las variables (falta `file_variables:read`). | **Provisorio:** usar los valores de `tokens.css` y `tokens.json`, tomados de Fundamentos y de los componentes. Si falta uno, usar el token semántico existente más adecuado y anotarlo en la nota de verificación; no crear un token nuevo sin registrarlo en esta skill con su origen. |
| Hover del CTA negro | Fundamentos y PillButton usan ciruela [75:151] [93:142]; el Botón del portal usa `#2A2A2A` [615:12700]. | **Provisorio:** usar `var(--action-cta-hover)`, ciruela `#2C104D`, en todos los botones negros: es el token oficial y unifica el hover. |
| Blanco sobre índigo | La etiqueta blanca sobre `#2C90FF` da 3,21:1 [93:206]. | **Provisorio:** conservar el fondo índigo y usar texto e ícono negros (`#000000`, 6,54:1) en botones y controles activos sobre índigo, incluido el hover `#1A7AE6` (4,97:1). Solo en estos casos se aparta de `--action-indigo-text`. |
| Anillo de error | `--focus-ring-error` es `#B3213F` [101:50]; el error vigente es `#C41E56`. | **Provisorio:** usar un anillo `0 0 0 1px var(--ui-error)`, igual al borde del campo. |
| Tres puntos en tablas | Las reglas de tablas piden una columna fija con menú de 3 puntos [1282:87]; el ícono lo marca como obsoleto y pide acciones visibles [18:33]. | **Provisorio:** seguir las reglas consolidadas del portal [1282:186]: columna fija a la derecha con el **Menú de acciones** [32:278], también en tarjetas mobile. Si la fila tiene una sola acción, mostrarla como botón visible. |
| Verde `#5C9F1C` | Aparece en el tercer anillo de progreso y no está en la paleta [374:845]. | **Provisorio:** reemplazarlo por `--ui-success-text` `#0C6E3C`, en el anillo y en su leyenda; conservar ciruela e índigo en los otros dos. |
| Top bar mobile | La variante Sección mide 70 px [1005:5910] y la regla dice 68 px [1282:127]. La raíz mide 68 px y el detalle, 70 px. | **Provisorio:** unificar las tres variantes en **70 px**, la medida de Sección y Sub-sección del componente, para que la barra no cambie al navegar. |
| Textos de bajo contraste | Volanta Light con negro 50 % (3,98:1) [96:571] y copyright con blanco 45 % (4,23:1) [96:770]. | **Provisorio:** volanta con `--text-tertiary` y copyright con `--text-inverse-body`. |
| Otras diferencias | Sombras negadas en Fundamentos pero presentes en componentes [75:441]; Small es 14/19 en Fundamentos [75:322] y 14/16 en el estilo oficial; separador de breadcrumb con dos descripciones [1006:1881]. | **Provisorio:** sombras solo donde las tiene el componente; Small 14/16; breadcrumb con Icon/Chevron right. |
| Errores generales | No hay un diseño para un error que no pertenece a un campo. | **Provisorio:** usar el banner de estado de tipo Error [579:480] con una acción para reintentar. |
| Título de cabecera de página | Los componentes [1281:1320] y [1288:2164] muestran 42/48 (sección) y 26/29,12 (detalle); las pantallas aprobadas usan 32. | **Provisorio:** 32 px en escritorio (sección 600, detalle 700) y 28 px en mobile, como las pantallas aprobadas. |
| Acciones de cabecera índigo | Las pantallas usan acciones índigo `#2C90FF` con texto blanco [852:11157] [521:2356] y secundarias de contorno `#0A5BC0` [512:4782], contra «primario negro sobre claro». | **Provisorio:** documentarlas como variantes de la cabecera de página (primaria índigo, secundaria de contorno azul) y confirmar con diseño. Fuera de la cabecera sigue la regla del Botón. |
| Radio de tablas del portal | Las pantallas usan 14 [512:4828]; el componente Tabla, 16 [34:191]. | **Provisorio:** `--radius-portal` 14 px en tablas y secciones del portal. |
| Tabs de sección | El componente [1007:1822] mide 48 px con texto 15; las pantallas [512:4793], 52 px con texto 17. | **Provisorio:** 52 px y 17 px para tabs de sección. |
| Modal ancho | El modal con formulario y resultado mide 480 px [1290:1698]; el modal base, 440 px. | **Provisorio:** 440 px por defecto; 480 px como variante ancha para formularios con resultado. |
| Línea de agarre | Las hojas mobile nuevas traen una línea de agarre de 36 × 4 px piedra [1290:1797]; la guía anterior dice «sin línea de agarre» [54:103]. | **Provisorio:** mostrar la línea solo en las hojas que la traen en su diseño; confirmar con diseño. |
| Popover de columnas | Componente [19:180]: radio 16 y opciones de 44; pantalla [683:12939]: radio 12 y opciones de 34. | **Provisorio:** usar el de la pantalla (radio 12, opciones de 34) para el selector de columnas. |
| Campo con prefijo de moneda | El input con prefijo «US$» tiene radio 12 en el Figma [1290:1691]; el Campo usa 16. | **Provisorio:** radio 16, como el resto de los campos. |
| Botón flotante de ayuda | No hay componente en el sistema. | **Provisorio:** definirlo con tokens existentes según [BotonFlotanteAyuda.md](references/components/BotonFlotanteAyuda.md) y pedir el componente a diseño. |
| Piezas sin definición final | Riel oscuro de pasos, animaciones de ambiente, fotos por modo A–D y secciones de propuestas o exploración. | **Provisorio:** no usarlas en implementaciones nuevas; elegir el componente oficial equivalente (por ejemplo, Stepper [579:478]). |

## 7. Flujo de implementación y verificación

### Implementar

1. **Tomar el layout y el contenido del diseño de la pantalla** (handoff), del correo o del documento, junto con los destinos de navegación. Para los fundamentos y los componentes se aplica esta skill.
2. **Cargar los tokens** enlazando [tokens.css](references/tokens.css). Usar los nombres semánticos vigentes, no los alias anteriores.
3. **Cargar las fuentes** como indica [tipografia.md](references/tipografia.md) y asignar a cada texto un estilo `--type-*` con su tracking.
4. **Elegir los componentes** en el catálogo de la sección 4. Leer sus variantes, estados y reglas de sí/no en [guias-de-uso.md](references/guias-de-uso.md) y después la ficha de `references/components/<Nombre>.md`.
5. **Armar la estructura compartida.** Una pantalla nueva del portal usa el menú Light en escritorio y la barra inferior en mobile, con los destinos y el orden del handoff. Elegir el logo según el fondo.
6. **Implementar todos los estados**, la adaptación mobile, la accesibilidad y el movimiento reducido. Revisar el copy.
7. **Casos especiales:** un correo no lee variables CSS; seguir [EmailTransaccional.md](references/components/EmailTransaccional.md) con la variante Editorial [1099:592]. Un PDF sigue [documentos-pdf.md](references/documentos-pdf.md).
8. **Resolver los huecos** con la sección 6. Si no hay un default, no inventar uno permanente: anotarlo en la nota de verificación.
9. **Verificar** con el script y el checklist siguientes.

### Verificación automática

```bash
python <ruta-del-skill>/scripts/check_implementation.py <directorio-de-la-ui>
python <ruta-del-skill>/scripts/check_implementation.py --self-test
```

El script marca colores fuera de `tokens.css`, tipografías que no sean Geist, Geist Mono o Editorial Today, Plus Jakarta Sans, Outfit, voseo y emoji. También advierte sobre animaciones sin `prefers-reduced-motion` y sobre `grayscale()`. Un warning no cambia el código de salida. Corregir todos los errores y revisar los warnings.

### Checklist visual y funcional

El script no ve el layout. Revisar sobre la interfaz, en escritorio y en mobile:

**Estructura y color**

- [ ] Fondo de página arena; tarjetas y tablas blancas con borde piedra. Encabezado de tabla negro; totales en piedra, nunca negro. [1282:186]
- [ ] Sobre fondos oscuros el texto es blanco puro. Barras de progreso en índigo. [1282:182]
- [ ] El logo es una de las cuatro variantes oficiales, según el fondo, con respiro de media altura. [1379:11024]
- [ ] Los títulos de pantalla van en la cabecera; los de modal, hoja y paneles usan Modal title 32/36. [1282:151]

**Acciones y formularios**

- [ ] Hay un solo botón primario, en píldora: negro sobre claro, índigo sobre oscuro (con texto negro, provisorio). El no disponible es negro al 40 %, mide lo mismo y es un `button` con `disabled`. [135:116]
- [ ] La secundaria es blanca con borde piedra; la espera tiene borde negro al 40 %. Acento Ahorro nunca sobre blanco o arena. [135:143]
- [ ] Un botón de solo ícono tiene nombre accesible. [158:174]
- [ ] Cada campo muestra la etiqueta arriba, alto 48 (50 en mobile) y radio 16. Foco con borde índigo y anillo `Olé v1/Foco`. Inválido con fondo `#FDEEF3`, borde `#C41E56` y mensaje que dice qué escribir. [5:85]

**Navegación, overlays y responsive**

- [ ] Menú lateral Light, activo con fondo `#E8F3FF`, barra índigo y texto `#0A5BC0`. [53:32] [347:1555]
- [ ] Margen lateral del contenido de 40 px en escritorio y 16 px en mobile; fondo hasta el borde superior; sin overscroll; menú lateral fijo.
- [ ] La cabecera de página es una franja blanca a todo el ancho, no una tarjeta flotante; título de 32 px en escritorio.
- [ ] Montos en formato en-US con el formateador del DS.
- [ ] Skeleton en cada carga, incluidos los modales con datos asincrónicos.
- [ ] Popovers flotantes que no cambian el tamaño del contenedor, con animación.
- [ ] Íconos SVG del DS, sin caracteres de texto.
- [ ] El pie de la tabla está dentro del contenedor de la tabla.
- [ ] Modal centrado de 440 px en escritorio; hoja inferior en mobile. Toast negro, uno a la vez. [1282:143]
- [ ] En mobile el menú es la barra inferior, el riel de pasos se acuesta y las tarjetas pueden ir en carrusel.

**Contenido, movimiento y accesibilidad**

- [ ] El copy usa tú. El botón dice qué pasa. No hay emoji.
- [ ] Ninguna transición dura más de 320 ms; con movimiento reducido, el cambio es instantáneo. [53:76]
- [ ] Una foto sigue una línea del Imaginario de [fotografia-usos.md](references/fotografia-usos.md) [70:6]. Antes de llevar una imagen generada a producción, una persona del equipo confirma que sirve para una aseguradora.
- [ ] El contraste es suficiente, el foco es visible y todos los controles se usan con teclado.
- [ ] La nota de verificación indica qué defaults provisorios se aplicaron.

## Mantenimiento de la skill

Los cambios del design system se hacen en esta skill. Si se toma información nueva de Figma (origen de extracción, en construcción), volcarla completa acá. Editar el valor en `references/tokens.json` y el mismo valor en `references/tokens.css`, y anotar su origen; mientras existan las citas temporales, incluir el nodo. Si cambia el logo, un ícono, una bandera o una trama, reemplazar el archivo en `assets/` para que la skill conserve el recurso oficial. Cuando diseño cierre una decisión abierta, actualizar el token, esta página y la referencia afectada, y quitar el default provisorio. Cuando se cierren todas las decisiones abiertas, quitar las referencias a Figma y sus nodos de toda la skill.
