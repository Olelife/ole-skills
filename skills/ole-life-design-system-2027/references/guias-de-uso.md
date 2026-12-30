# Guías de uso por componente · Olé v1

Reglas de uso del sistema de diseño 2027. Se extrajeron de Figma «Olé Life New Design System 2027» (origen de extracción, en construcción); cada sección conserva una cita temporal a su nodo. Si un archivo de `components/` contradice esta guía, vale esta guía.

Índice: [Color](#color) · [Forma, espaciado y efectos](#forma-espaciado-y-efectos) · [Botones](#botones) · [Campos](#campos-de-formulario) · [Eyebrow](#eyebrow--volanta) · [Tarjetas](#tarjetas-y-bloques) · [Tablas y listas](#tablas-listas-y-badges) · [Tabs, paginador y breadcrumb](#tabs-paginador-y-breadcrumb) · [Toast, modal y tour](#toast-modal-hoja-inferior-y-tour) · [Navegación](#navegación-y-cabeceras) · [Íconos](#iconografía) · [Footer y cierre](#footer-y-cierre) · [Emails](#emails) · [Movimiento](#movimiento) · [Fotografía](#fotografía) · [Primitivos de formulario](#primitivos-de-formulario-y-banners) · [Estados vacíos y de carga](#estados-vacíos-y-de-carga)

## Color

Fuente: Fundamentos 02 · Color [75:5].

- Ocho colores de marca, texto solo en negro o blanco con opacidad, y una capa semántica que traduce cada color a un uso. **Las pantallas referencian siempre la capa semántica.** [75:7]
- Marca: Indigo Blue `#2C90FF` (spark, fondos de cierre), Ciruela `#2C104D` (fondos profundos, footer), Lila `#BA9FDC` (Vida), Menta `#6FF4AE` (Ahorro), Arena `#F6F6F3` (fondo de sección), Piedra `#E0E1DC` (bordes, bloques de cifras), Negro `#000000`, Blanco `#FFFFFF`. [75:10]
- UI web: error frambuesa `#C41E56` / tinte `#FDEEF3` / tinta `#9E1543`; ámbar `#F5A300` / `#FFF6DD` / `#7A4A00` (el ámbar no va en texto); éxito `#6FF4AE` / `#EEFEF5` / `#0C6E3C`; info `#2C90FF` / `#E6F2FF` / `#1B5CA7`. El texto va siempre en el tono `-text` para cumplir AA. [136:181]
- Texto: `text/primary` negro 100 %, `secondary` 75 %, `body` 70 %, `tertiary` 60 %, `eyebrow` 50 %; `text/inverse` blanco 100 %, `inverse-secondary` 75 %, `inverse-body` 70 %, `inverse-tertiary` 45 % (copyright). [75:63]
- Semántica: `surface/section`→arena, `surface/block`→piedra, `surface/brand`→índigo, `surface/deep`→ciruela, `surface/base`→blanco, `product/vida`→lila, `product/ahorro`→menta, `product/retiro`→ciruela, `action/cta`→negro, `action/cta-text`→blanco, `action/cta-hover`→ciruela, `action/cta-inverse`→blanco, `icon/spark`→índigo, `border/default`→piedra, `border/strong`→negro. [75:95]
- La spark es siempre azul `#2C90FF` y no se recolorea. El logotipo es siempre negro o blanco. [75:176]
- Fondo de página `surface/section` `#F6F6F3`; tarjetas y tablas internas `surface/base` `#FFFFFF`. [1282:181]
- Sobre fondos oscuros (`#2C104D`, `#1A0830`, `#1E1330`, `#000000`) el texto es siempre blanco puro `text/inverse`, nunca lila `#BFB4CE`. [1282:182]
- Barras de progreso siempre en azul `#2C90FF`, nunca menta. [1282:184]
- Ya no hay tema de escala de grises, lima, periwinkle ni superficies `ink` azuladas.

## Forma, espaciado y efectos

Fuente: Fundamentos 04 [75:340].

- Radios: panel 20 (columnas y secciones), tarjeta 18 (ProductCard), bloque 16 (fotos y StatBlock), píldora 999 (botones y círculos). [75:345] Los campos usan radio 16 [5:14].
- Espaciado base 4: `space/4`, `8`, `12`, `16`, `24`, `32`, `40`. Botones Lg: 30 px horizontal (`button/lg-pad-x`). [75:372]
- Grilla: 12 columnas de 118 px, gutter 24, márgenes 120 sobre lienzo de 1920. Tres columnas = 402 px (ProductCard). [75:412]
- Fundamentos dice que el sistema no usa sombras de elevación y que el único efecto es el filete interno de 1 px al 6 % de los chips de color [75:441]. Los componentes del portal, en cambio, usan `Olé v1/Sombra suave` (0 2px 8px negro 12 %) en tarjetas y tablas, `Olé v1/Sombra elevada` (0 16px 40px negro 12 %) en modales, hojas, desplegables y toasts, `Olé v1/Sombra editorial` en módulos editoriales destacados [1155:1840] y `Olé v1/Sombra texto sobre foto`. Usar esas sombras solo donde el componente las tiene.
- Foco: `Olé v1/Foco`, anillo de 3 px índigo al 35 %. [101:49]

## Botones

Fuente: Buttons · 01 Botón [1098:307], 02 Guía · Variantes y propiedades [1098:308], 03 Guía · Ejemplos de uso [1098:309], 04 Guía · Solo ícono [1098:310], 05 Legado · PillButton [1279:28126].

Componente **Botón** [4:580]. Cada variante lleva el nombre del caso en que se usa. **Un solo primario por pantalla.** [135:116]

| Variante | Aspecto | Cuándo |
|---|---|---|
| Principal · fondo oscuro | índigo `#2C90FF`, texto blanco; hover `#1A7AE6` | Acción principal sobre ink o ciruela. 52 px en formularios. [135:122] |
| Principal · fondo claro | negro `#000000`, texto blanco; hover `var(--action-cta-hover)` ciruela `#2C104D` (provisorio, SKILL §6; el componente muestra `#2A2A2A` [615:12700]) | Acción principal sobre blanco, arena o fondos de color. Mismo peso que el índigo. [135:129] |
| Principal · no disponible | negro al 40 % | Mientras faltan datos o pasos. Misma forma y tamaño que la principal clara para que no salte el layout. [135:136] |
| Secundaria · salida | blanco, borde 1 px `#E0E1DC`, texto negro; hover fondo `#EAF4FF` y borde índigo | La salida honesta junto a una principal: dice qué cuesta. 46 px. [135:143] |
| En espera · cuenta regresiva | borde 2 px negro al 40 % | Mientras corre una cuenta regresiva (reenviar código). Se vuelve Secundaria al terminar. [135:150] |
| Acento Ahorro · producto | menta `#6FF4AE`, texto negro; hover `#4FE89A` | Acento del producto Ahorro sobre ink o ciruela y en piezas de Ahorro. **Nunca sobre blanco o arena.** [135:157] |
| Fantasma · sin fondo | solo ícono, radio 12 (Grande y Mediano) o 10 (Chico); hover `#F3F4F6` | Cerrar, contraer, más acciones. [154:274] |

- Tamaños: Grande, Mediano y Chico [139:288]. Alturas 52, 46 y 38 px. Grande y Mediano con padding horizontal 30; Chico 16. Texto Geist Medium 15 (Chico 12).
- Contenido: texto, ícono derecho o izquierdo, o solo ícono [139:298].
- Píldora (radio 999) en todas las variantes con fondo.
- Ejemplos por fondo [1098:309]: sobre ink, principal índigo «Continuar» con secundaria «Ahora no»; sobre blanco, principal negra «Crear cuenta», deshabilitada, secundaria «Volver a escanear mi documento» y espera «Reenviar en 0:42»; sobre ciruela, principal menta «Cotizar ahora» y secundaria blanca «Ver planes»; sobre índigo, principal negra «Activar» y secundaria «Más tarde»; sobre Ahorro y sobre Vida, principal negra; sobre arena, principal negra «Continuar» y secundaria «Volver».
- **Solo ícono** [158:174]: cuadrado de 52, 46 o 38 px, circular en Principal, Secundaria y Ahorro. Sin texto visible: necesita nombre accesible (`aria-label`). Casos existentes: flecha «Conoce más» de ProductCard (40×40), mostrar contraseña (44×44, Fantasma), cerrar aviso (36×36), cerrar modal (44×44), contraer menú (28×28), filtros mobile (44×44), selector de vista, acciones de tarjeta (32×32), stepper de monto (48×48).
- En las vistas de detalle mobile, priorizar botones solo ícono para acciones secundarias. [1282:185]
- CTAs y selectores activos: negro o `action/indigo` `#2C90FF` con texto blanco, sin borde. Nunca índigo sobre índigo. [1282:183]
- El texto del botón dice qué pasa: «Volver a escanear mi documento», no «No».

**PillButton (legado)** [70:62], sección «05 · Legado». Guía [93:75]: 5 colores (Black, White, Outline, Indigo, Ciruela), Filled u Outline, Lg 56 px y Md 44 px, estados Default, Hover y Disabled (40 %). Un solo Filled por vista; Outline para la secundaria de la misma familia; etiquetas cortas en imperativo («Hablemos», «Cotizar»); no mezclar Ciruela e Indigo Filled en el mismo bloque; no usar Disabled como carga. [93:165] La guía marca que Indigo Filled con etiqueta blanca da 3,21:1 y no llega a AA. [93:206] En pantallas nuevas del portal se usa **Botón**, no PillButton.

## Campos de formulario

Fuente: Forms [4:32]: Campo de texto [1098:741], Código de verificación [1098:742], Contraseña e invitación [1098:743], Buscador mobile [1098:746], Primitivos [1098:748], Propuestas · Tipos de input [1098:750].

**Campo** [5:85]: alto 48, radio 16, fondo blanco, borde 1 px `border/default` `#E0E1DC`. Etiqueta arriba.

| Estado | Aspecto |
|---|---|
| Vacío | borde `#E0E1DC`, placeholder de ejemplo |
| Hover | variante propia [163:98] |
| Foco | borde índigo `#2C90FF` + anillo `Olé v1/Foco` |
| Completo | como vacío, con valor |
| Inválido | fondo `#FDEEF3`, borde `#C41E56`, anillo `Olé v1/Foco error`, mensaje con ícono de alerta |
| Válido | borde `#4AAB87` 1,5 px, check e ícono `#3C9171` [163:109] |
| Deshabilitado | fondo `#F6F6F3`, borde punteado `#E0E1DC` |

- Mensajes de ejemplo: «Agrega al menos un número.» [5:24]; «Escribe un correo válido, por ejemplo nombre@correo.com.» [165:131]. El mensaje dice qué escribir.
- Lo obligatorio lleva `*` en el color de error.
- Código de verificación: error «El código no es correcto. Revísalo e inténtalo de nuevo.»; vencido «Este código venció. Pide uno nuevo.»; «Código verificado». [1098:742] Success usa las variantes Verificado y Correcto (borde menta, dígito `success/700`). [165:992]
- Buscador mobile: «Buscar por nombre o número», ayuda «Busca por nombre o número de referencia.», sin resultados «No encontramos resultados para ABC-123.», «1 resultado encontrado.» [1098:746]
- Selector [579:398]: desplegable de 48 px, radio 16, alineado al Campo; Default, Focus, Error, Disabled.
- Tarjeta seleccionable [579:445]: decisiones binarias o entre dos tipos (Opción A / Opción B, Sí / No).
- Stepper [579:460]: paso de barras de progreso horizontales de 4 o 5 pasos.
- Banner de estado [579:480]: notificación contextual con CTA opcional del Botón oficial. Ej.: «Completa tus datos para continuar».
- Carga de archivo [579:570]: «Arrastra tu archivo aquí o haz clic para subir», «PDF, JPG o PNG · Máx. 10 MB».

**Propuestas de tipos de input** [165:87] (sección «10 · Propuestas»; tomarlas como propuesta hasta que diseño las confirme): estados Default, Focus, Filled, Error, Success y Disabled; foco índigo; error `ui/error`; éxito con la rampa de menta; deshabilitado `surface/section` con borde punteado.
- Búsqueda en píldora con lupa y X para limpiar. [165:234]
- Teléfono con prefijo de país separado por divisor. [165:335]
- Monto con prefijo de moneda, valor a la derecha y sufijo de divisa. [165:412]
- Fecha con máscara dd/mm/aaaa; el día elegido en índigo con texto blanco. [165:534]
- Contraseña con mostrar/ocultar (botón de ojo 44×44). [165:695]
- Stepper numérico − / + con fondo `action/indigo-tint`; el botón se deshabilita en el límite. [165:789]
- Textarea de 120 px con contador; el contador pasa a `ui/error` al superar el máximo. [165:866]
- Dropzone punteada `border/strong` con PillButton Outline «Elegir archivo»; progreso índigo. [166:413]
- Checkbox, radio y toggle: activo en índigo con check blanco. [166:556]
- Control segmentado: opción elegida en ciruela con texto blanco. [166:672]
- Slider: riel índigo, perilla blanca con borde índigo. [166:768]
- Chips / tags: píldora `action/indigo-tint` con X. [166:864]
- Autocompletar: lista con `Olé v1/Sombra elevada`, coincidencia en negrita, opción activa `action/indigo-tint`. [166:962]

Selector segmentado en píldora [1290:1585]: opciones en píldora; la elegida en negro con texto blanco («US$ 2,000»).

## Eyebrow · volanta

Fuente: guía [96:548], Modules 11 [1279:28127].

- Texto breve en MAYÚSCULAS que antecede a un título o da contexto («NUEVO»). Geist Medium 12/16, +8 %.
- 1 a 3 palabras. Una volanta por título o bloque. No reemplaza a un encabezado ni lleva información crítica. [96:553]
- Theme Light: `text/eyebrow` (negro 50 %). Theme Dark: `text/inverse-body` (blanco 70 %). No cambiar el color a mano. [96:559]
- No usar frases largas ni escribir en minúsculas. [96:582]
- Observación del Figma: Light da 3,98:1 sobre blanco, debajo de AA; propone subir a `text/tertiary` (60 %). No se modificó el componente. [96:571]

## Tarjetas y bloques

**ProductCard** [96:588]: 402×246, radio 18, padding 24. Product: Vida (lila), Ahorro (menta), Retiro (ciruela, texto blanco). Título Card title 34, descripción Body 15 al 75 % en hasta 2 líneas (~70 caracteres), link Body Medium 15 y círculo de 40 px con Icon/Arrow right. Tres por fila. Una tarjeta por producto con su color; no cambiar fondos a mano; cambiar el título «Vida» al instanciar Ahorro o Retiro. Propuesta: que toda la tarjeta sea clicable.

**StatBlock** [96:643]: dos cifras, 402×146, fondo piedra, radio 16, padding 24. Valor Section 44, máximo 4 caracteres; etiqueta Small 14 al 60 %, hasta ~5 palabras. Siempre de a dos columnas; no usar colores de producto como fondo.

**TestimonialCard** [96:676]: 402×719, foto vertical 402×520 con radio 16, volanta, cita Quote 30 de 1 a 3 frases, atribución «Nombre · ciudad, país». Solo fotos y testimonios reales con autorización; no dejar la foto provisoria ni usar imágenes de archivo.

**Tarjeta de acceso** [1098:1159]: `components/TarjetaAcceso.md`. **Tarjeta de progreso por metas y marcadores** [1098:1160] [1098:1161]: `components/TarjetaProgreso.md`. **Tarjeta destacada** [1098:1162]: `components/TarjetaDestacada.md`. Las secciones «Exploración» de Cards [409:293] [428:231] son exploraciones, no componentes finales.

**Indicadores** [379:1468]: «Tarjeta de indicador · Minimal», 7 variantes, botón circular negro con flecha blanca, sin «Ver detalle». Es una exploración.

## Tablas, listas y badges

Fuente: Tables [4:37] y Reglas de uso 01 y 02 [1282:186].

- Columnas justificadas a la izquierda en escritorio y mobile. [1282:86]
- Columna fija de acciones a la derecha con menú de 3 puntos. [1282:87]
- Encabezados de tabla en negro `surface/deep-black` con texto blanco `text/inverse`. [1282:88]
- Tarjetas y tablas internas sobre blanco `surface/base` con borde 1 px `border/default`. [1282:90]
- Fila de totales: componente oficial «Fila de totales» (Escritorio y Mobile) [1281:1060]; fondo piedra `surface/block` `#E0E1DC`, borde superior 1 px, texto negro. Nunca fondo negro para totales ni subtotales. [1282:104]
- Badge de estado [20:141], píldora de 26 px, Geist Medium 12,5, borde 1 px:

| Estado | Fondo | Borde | Texto |
|---|---|---|---|
| Lila (categoría) | `#F1EBF8` | `#BA9FDC` | `#53268F` |
| Azul (inicial o enviado) | `#E6F2FF` | `#0A5BC0` | `#0A5BC0` |
| Ámbar (pendiente) | `#FFF6DD` | `#F5A300` | `#7A4A00` |
| Verde (aprobado o exitoso) | `#EEFEF5` | `#4AAB87` | `#3C9171` |
| Frambuesa (rechazado o error) | `#FDEEF3` | `#C41E56` | `#C41E56` |
| Verde con tilde (completado) | `#E7FDF1` | `#16A34A` | negro bold, check `#16A34A` [1282:89] |

- «Corrección requerida» va en `#C41E56` con ícono de bandera.
- Botón de lista [18:77]: píldora blanca con borde `#E0E1DC`; con filtros, borde negro 2 px; mobile 44 px.
- Selector de vista Tabla / Pipeline [19:261].
- Tabla vacía: «No encontramos resultados», «Prueba con otro nombre o número, cambia el estado o limpia los filtros.», acción «Limpiar filtros». [34:455]
- Filtros aplicados como chips («Categoría: A, B») con «Quitar todos». [1098:3976]
- Mobile: tarjeta de detalle con filas clave-valor y total [1290:1125].

## Tabs, paginador y breadcrumb

Fuente: Modules 06 y 07 [1098:3716] [1098:3717].

- Tab [1007:1822]: activa con texto negro y contador negro con número blanco; inactiva con contador `#E8F3FF`. La fila de tabs lleva borde inferior `#E0E1DC`.
- Paginador numérico [1006:1864]: «Mostrando 1–8 de 12», página actual como botón principal chico, las demás secundarias.
- Breadcrumb · Escritorio [1006:1881]: va sobre el lienzo claro, por fuera del encabezado y arriba del título. Niveles anteriores como enlace en `text/link`, página actual en `text/secondary`, separados por «>» (Icon/Chevron right en `text/tertiary`). No lleva botón «<» circular: en escritorio se vuelve con la ruta. Niveles=2 (Sección > Actual) o 3 (Sección > Sub-sección > Actual). En mobile no se usa: ahí va la top bar con «<». Obligatorio en vistas de detalle de escritorio. [1282:126]
- Paginador numérico [1006:1864]: reemplaza al paginador de cuadrados redondeados de las tablas; todos sus botones son instancias de Botón circulares. El contador se edita con la propiedad Resumen. [1006:1864]
- Tab [1007:1822]: el subrayado índigo de 3 px va solo bajo la pestaña activa, del ancho de la pestaña; nunca cruza toda la lista. La lista lleva una línea fina inferior en `border/default` y pestañas de ancho parejo (358 px en mobile). [1007:1823]
- Link de texto [1098:3715]: «Ver todos» en `text/link` `#0A5BC0`.

## Toast, modal, hoja inferior y tour

**Toast** [7:89], Pop ups 01 [1098:3720].
- Fondo negro `surface/deep-black`, texto `text/inverse`, radio 16; escritorio 440×60, mobile a todo el ancho. [54:116]
- Éxito: círculo `#4AAB87` con tilde, 5 s. Error: círculo `#D4234B`, 8 s, puede ofrecer «Reintentar». [53:81]
- Arriba a la derecha; en mobile arriba a todo el ancho. Uno a la vez. El error deja el modal abierto. Solo confirma el resultado de una acción.
- Entrada: escritorio 16 px desde la derecha, mobile 12 px desde arriba, 320 ms.

**Modal y hoja inferior** [10:2] [10:128], Pop ups 02 [1098:3721], Reglas 04 [1282:133].
- Siempre centrado en escritorio, 440 px, radio 20, fondo blanco; en mobile «Hoja inferior · Mobile». [1282:143]
- Título siempre en `Olé v1/Modal title` (Editorial Today SemiBold 32/36). [1282:144]
- Selectores y opciones elegidas: fondo negro con texto blanco. [1282:145]
- Botones secundarios dentro del modal: blanco + borde 1 px `border/default`. [1282:146]
- Cerrar: botón Fantasma 44×44, radio 12. [158:218] Las hojas mobile se cierran con la X, el velo o Escape. La guía decía «sin línea de agarre» [54:103], pero las hojas nuevas traen una línea de agarre de 36 × 4 px piedra [1290:1797]: ver «Pendientes de decisión» en `SKILL.md`.
- Varias acciones de salida se ven desde el principio (Copiar link, Enviar por mail, Enviar por WhatsApp). [10:118]

**Tarjeta de tour** [1098:3722]: «PASO 3 DE 7», «Omitir tour», título Title S Medium, «Atrás» secundaria y «Siguiente» principal; último paso «Entendido». Bienvenida con «Empezar tour» y «Ahora no».

## Navegación y cabeceras

Fuente: Guías 01 · Navegación [1099:593], Sidebar / Nav bar [4:36], Reglas 03 [1282:112].

- Toda pantalla nueva usa este menú. Escritorio: menú lateral. Mobile: barra inferior + hoja Más, con acceso completo o limitado, sección actual activa. No se dibujan menús a medida, no se cambia el orden y no se agregan íconos de otra familia. [53:14]
- **Acceso completo**: una sola lista de secciones. [53:20]
- La acción principal global, distinta de las secciones, va abajo del menú lateral y como botón central en mobile. [53:22]
- Barra mobile: hasta cinco posiciones, con la acción principal al centro y «Más» al final. Nunca muestra algo bloqueado. La hoja Más muestra solo lo que no está en la barra y al final Cerrar sesión. [53:25]
- Escritorio: ampliado 248 px, contraído 76 px; el modo se mantiene al navegar. **Menú Light**: fondo blanco, radio 0, borde 1 px `border/default`. Activo: fondo `brand/indigo-tint` `#E8F3FF`, barra izquierda 3 px `action/indigo`, texto `#0A5BC0` (`--text-menu-active`) [347:1555]. Hover `#F6F6F3`. [53:32] [347:1602]
- Bloqueado: visible, no navega, explica cuándo se habilita; en contraído lleva candado. [53:33]
- Logo: en el menú ampliado, logo Black de 96 × 48,4 px; contraído, spark de 31 × 31 px. En mobile el logo no va en la barra. [1379:10965] [1379:10867]
- Cabecera de página · Escritorio: franja blanca a todo el ancho del área de trabajo, pegada arriba, sin radio ni sombra (no es una tarjeta flotante), título en Editorial Today de 32 px, spark azul solo dentro de la cabecera. [1282:125] [886:11838] Ver [CabeceraPagina.md](components/CabeceraPagina.md).
- Mobile sección: «Top bar · Mobile» Nivel=Sección, blanca 390×68, + barra inferior Light con ítem activo en `text/link`. Mobile detalle: Nivel=Sub-sección, negra 390×70 con flecha «‹». [1282:127]

## Iconografía

Fuente: página Íconos [1279:28125], Guías 01 [53:40]. Todos los SVG están en la skill: ver el catálogo de [iconos.md](iconos.md).

- Línea sobre grilla de 24, `currentColor`, puntas y uniones redondeadas. Menú lateral 18 px trazo 1,7; barra mobile 22 px trazo 1,8 (2,1 activo). Un ícono por sección; el mismo destino usa siempre el mismo ícono. [53:42]
- Generales [1098:3979]: Icon/Spark 96, Icon/Arrow right, Icon/Arrow left, Icon/Send, Icon/Copy, Icon/Chevron left, Icon/Chevron right, Icon/Bell (20).
- Formulario [1098:747]: Ícono/Ojo 18, Ícono/Alerta 16, Buscar, Cerrar, Chevron, Calendario, Sobre, Mas, Menos, Subir, Check, CheckCirculo, Archivo (20).
- Navegación Light [1088:1719]: Inicio, Cartera, Agencia, Comisiones, Incentivos, Academia, Reportes, Menú, Chevron arriba, Candado, Flecha, Más, Salir, Cerrar, Puntos (24).
- Lista [1098:3978]: Filtros, Columnas, Tabla, Pipeline, Persona, Bandera, Check, Cerrar, Puntos verticales, Calendario, Flecha (24).
- Los íconos Icon/* de interfaz miden 20 × 20 con trazo de 1,67 px y extremos redondeados; el color lo da la variable `boton/icono` (blanco, negro, suave) según la variante del Botón. Si van solos, el control necesita nombre accesible: Icon/Arrow left «Volver», Icon/Chevron left «Volver» o «Página anterior», Icon/Chevron right, Icon/Bell «Notificaciones», Icon/Send «Reenviar invitación», Icon/Copy (copiar un link). [151:263] [1005:5867] [1005:5871] [972:2004] [972:2008]
- Icon/Spark [70:10]: ornamento de marca (cierres, portadas, fondos oscuros), no ícono de interfaz: no sirve como botón ni como viñeta. Decorativo (`aria-hidden`). [70:10]
- Ícono/Alerta [5:6]: siempre acompaña al mensaje de error; el color solo no alcanza.
- Ícono lista/Puntos verticales [18:33]: el Figma lo marca «OBSOLETO en tablas y filas: las acciones van visibles con instancias de Botón (sin menú de tres puntos)». Choca con la regla de tablas [1282:87] y con el Menú de acciones [32:278]; ver `decisiones-abiertas.md`.
- Catálogo unificado «Iconografía» [1730:242]: íconos de línea en grilla de 24 × 24, trazo 1,5 px, puntas y uniones redondeadas, mostrados a 32 px. Suma 39 íconos `Ícono/*` [1730:16], listados en [iconos.md](iconos.md). Los íconos son siempre SVG del DS, nunca caracteres de texto.
- Icon/Arrow right [96:347]: 20×20, trazo blanco, siempre dentro de un contenedor oscuro. Decorativa si acompaña texto; si va sola, el control necesita nombre accesible («Conoce más sobre Vida»). No rotarla para otra dirección.

## Footer y cierre

- Footer [96:746]: fondo ciruela `surface/deep`, padding 32, logo White, dos columnas de 4 Footer/Link, copyright 12 blanco 45 %. Una vez, al final. No cambiar el fondo ni la variante del logo.
- Footer/Link [96:715]: Small 14 blanco 70 %, solo sobre fondos oscuros. No tiene hover ni foco definidos (propuesta pendiente).
- ClosingSection [96:781]: franja índigo con titular H2 y un solo CTA (PillButton Black Lg), escenario ciruela con la spark recortada. No agregar un segundo Filled, no cambiar el fondo índigo, no mover la spark fuera de la ciruela.
- Observación del Figma: el copyright blanco 45 % sobre ciruela da 4,23:1, debajo de AA. [96:770]

## Emails

Fuente: Emails · 01 Variantes de emails · Olé v1 [1099:592].

- Variante C · Editorial: todo blanco, logo negro, titular grande en `Olé v1/H3` (Editorial Today), mucho aire, CTA Botón Principal fondo claro Mediano. [153:342]
- Textos: «Hola, {{params.FIRSTNAME}}:», «¿El botón no funciona? Abre el enlace aquí», «Por seguridad, este código vence en 10 minutos y solo puede usarse una vez.»

## Movimiento

Fuente: Guías 02 · Movimiento [1099:594].

- Tres animaciones de ambiente (malla, pulso, lectura) y microanimaciones. Si no dice nada, no está. Viven detrás del contenido; el movimiento no reemplaza al texto; el formulario no tiene animación. [53:65]
- Movimiento reducido: un cuadro quieto, no una versión lenta; microanimaciones instantáneas. [53:72]
- Nunca más de 320 ms. Menú lateral 320 ms `cubic-bezier(.2,.8,.2,1)`; hoja Más 280 ms; tour 300 ms y puntos 200 ms; toast 320 ms. [53:76]
- Las pantallas nuevas usan `motion` y `vaul` para transiciones y hojas, respetando estos tiempos.

## Fotografía

Fuente: · Fotografía [70:6].

- Las personas en el centro; la naturaleza es escenario, nunca protagonista. [77:6]
- Ocho líneas del Imaginario: 01 Close to life, 02 Feeling alive, 03 Touches of life, 04 Life in bloom, 05 Life together, 06 Sparks of life, 07 Life untamed, 08 Human scale. Cada una tiene Sí / Evitar, prompt de línea y ejemplo. [77:9]
- Prompt = base + línea + pedido concreto + formato. Base [77:55]: «Candid documentary photograph shot on 35mm film, natural available light, warm and intimate… No text, no logos, no watermark, no studio lighting, no stock-photo look, no posed smiles, no HDR, no plastic skin, no distorted hands or extra fingers.»
- Formatos: vertical 3:4 (portadas y momentos), vertical 4:5 (retratos y escenas con personas), horizontal 3:2 (paisajes, se recorta a vertical). [77:58]
- Personas reales y de la región, diversas en edad, rasgos y contexto; no generar personas reales identificables. [77:69]
- Las descripciones de Close to life y Human scale están deducidas de las imágenes y falta validarlas con Marca. [77:76] [77:232]

## Primitivos de formulario y banners

Fuente: Forms 08 · Primitivos [1098:748].

- **Selector** [579:443]: campo desplegable de 48 px, radio 16, alineado al Campo [5:85]. Default, Focus, Error, Disabled. [579:399]
- **Tarjeta seleccionable** [579:458]: radio card para decisiones binarias o entre dos tipos («Opción A / Opción B», «Sí / No»). Radio 16. Default: blanca con borde. Seleccionada: borde y control en índigo. [579:446]
- **Stepper** [579:478]: paso de las barras de progreso horizontales de 4 o 5 pasos. Completado en verde `#4AAB87`; Actual con número en índigo; Pendiente con aro piedra. [579:460]
- **Banner de estado** [579:568]: aviso contextual, 760 × 76, radio 16, con CTA opcional del Botón oficial. [579:481]

| Tipo | Fondo del ícono | CTA de ejemplo |
|---|---|---|
| Info | `#E6F2FF`, ícono `#1B5CA7` | «Completar datos» |
| En revisión | `#F1EBF8`, ícono ciruela | «Ver resumen» |
| Corrección requerida | `#FFF6DD`, ícono `#7A4A00` | «Corregir ahora» |
| Aprobado | `#EEFEF5`, ícono `#3C9171` | «Continuar» |
| Error | `#FDEEF3`, ícono `#9E1543` | «Reintentar» |

- **Carga de archivo** [579:603]: dropzone para subir archivos. Muestra los formatos permitidos y el tamaño máximo; vacía o con el archivo cargado. Vacío (440 × 148): «Arrastra tu archivo aquí o haz clic para subir», «PDF, JPG o PNG · Máx. 10 MB», «Seleccionar archivo». Archivo cargado (440 × 72): nombre, «1.4 MB · Cargado correctamente». [579:571]
- **Buscador · Mobile** [1007:3018]: píldora de 358 × 44. Siempre lleva la lupa (Ícono/Buscar) a la izquierda, en `text/secondary` (`text/disabled` si está deshabilitado), y el botón de limpiar cuando hay texto. Estados Default, Focus, Filled, Error, Success y Disabled. [1007:3018]

## Tooltips y avisos del menú

- **Tooltip de menú** [51:289]: en el menú contraído, cada ícono muestra su nombre al pasar el cursor, a la derecha del ítem y centrado en alto. Fondo oscuro, borde blanco 14 %, 12,5/600, radio 8, padding 7/11.
- **Aviso de ítem bloqueado** [51:291]: al pasar por un ítem bloqueado explica por qué está cerrado, en el mismo globo que el tooltip. El ítem no navega. El texto dice qué falta para habilitarlo.
- El tooltip se abre también con foco de teclado y se asocia con `aria-describedby`.

## Estados vacíos y de carga

- **Tabla vacía** [34:429]: centrada, con aire; título 16/700, una línea que sugiere qué cambiar y, si hay filtros, «Limpiar filtros» (secundario).
- **Skeleton en toda la web**, con la forma del contenido real; ver [estados-de-carga.md](estados-de-carga.md).
- **Tabla cargando** [51:1511]: el encabezado real y seis filas esqueleto con barras en el ancho aproximado de cada columna, que se desvanecen hacia abajo. La píldora de estado y las acciones conservan su forma. Sin spinner: el esqueleto ya dice dónde va cada dato.
- **Pipeline sin registros** [20:173]: «Sin registros» dentro de la columna.
- **Buscador sin resultados** [1098:746]: «No encontramos resultados para …».
- **Avisos** (Ejemplos de uso, en construcción) [118:295]: «No tienes más avisos · Te avisaremos cuando haya novedades.» [119:373]
- Un vacío dice qué pasó y qué hacer; no culpa a la persona.

## Patrones gráficos, componentes compuestos y documentos

- Tramas Rayos y Cortes: `patrones-graficos.md` [339:8739].
- Carrusel: `components/Carrusel.md`. Indicadores: `components/TarjetaKPI.md`.
- Acordeón: `components/Acordeon.md`. Fila navegable: `components/FilaNavegable.md`.
- Progreso de anillos: `components/ProgresoAnillos.md`.
- Documentos impresos y PDF: `documentos-pdf.md`.
