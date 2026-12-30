# CabeceraPagina

Origen de extracción: **Cabecera de página · Escritorio** [1281:1329], **Cabecera de página · Detalle y Mobile** [1288:2211], cabeceras de las pantallas del portal [886:11838] [1249:2670] [1256:2760] y feedback de Ale del 30/12/2026.

La cabecera que abre una vista del portal: título, breadcrumb en los detalles y acciones de la vista a la derecha.

## Anatomía

- **Franja blanca a todo el ancho del área de trabajo**, pegada arriba, al menú lateral y al borde derecho. Sin radio, sin borde, sin sombra y sin margen exterior. **No es una tarjeta blanca flotante** con el título adentro. (Ale)
- Padding: 26 px arriba y abajo, \`--page-gutter\` 40 px a los lados en escritorio; 16 px en mobile.
- Título a la izquierda; acciones a la derecha, centradas en vertical con el título, separadas 24 px del bloque de título y 10–12 px entre sí.
- El contenido de la página empieza debajo, con el mismo margen lateral de 40 px.

## Variantes

| Variante | Contenido | Título en escritorio | Título en mobile |
| --- | --- | --- | --- |
| Sección | Título y acciones opcionales | \`--type-page-title\`: Editorial Today 600, 32/36,57, tracking −1 % [512:4780] [1249:2674] | \`--type-page-title-mobile\`: Editorial Today 700, 28/31,36 [1288:2202] |
| Detalle | Breadcrumb, título, descripción opcional y acciones | \`--type-detail-title\`: Editorial Today 700, 32/35,84, tracking −3 % [521:2352] | Editorial Today 700, 28/31,36 |
| Perfil | Breadcrumb, avatar + nombre + chip de código en una sola fila, acciones a la derecha, spark grande de fondo | Igual que detalle | Sin spark |

Los componentes de cabecera [1281:1320] y [1288:2164] muestran 42/48 y 26/29,12. Las pantallas aprobadas usan 32. Esta skill adopta 32 hasta que diseño lo confirme (ver «Pendientes de decisión» en \`SKILL.md\`).

## Reglas

- Breadcrumb: solo en detalle de escritorio, arriba del título. Nivel anterior Geist 600 12,5/16,25 en \`#2C90FF\`; nivel actual Geist 500 12,5/16,25 negro 75 %; separador Icon/Chevron right de 12 px. [1288:2157] [1288:2162]
- Descripción opcional: Geist 400 14,5/22,48, negro 75 %, a 10 px debajo del título. [1288:2180]
- Las vistas secundarias usan esta misma cabecera y la misma barra de herramientas que la vista principal. (Ale)
- Acciones: alto 44–46 px, píldora, ícono del DS de 17–18 px + texto. La acción principal de la cabecera es índigo \`#2C90FF\` con texto blanco [852:11157] [521:2356]; la secundaria es blanca con borde y texto \`#0A5BC0\` [512:4782] [1249:2691]. Ver pendiente sobre acciones índigo en \`SKILL.md\`.
- En mobile, si hay una acción principal, ocupa todo el ancho debajo del título. [1288:2196]
- Spark de fondo en la variante perfil: grande (340 × 340 px, índigo al 22 %), detrás del contenido, recortada por la cabecera, sin tapar texto.
