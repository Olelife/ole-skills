# Carrusel

Origen de extracción: Figma, Modules, **Carrusel** [593:4227] [593:5210] [593:5211] [1098:3713], **Botón · Flecha carrusel** [615:13537] y **Link · Texto** [615:13439].

Una sección que muestra por partes una colección de tarjetas en horizontal. Se usa cuando la colección es complementaria y recorrerla no debe ocupar todo el alto de la página; si la persona necesita ver o comparar todos los registros, se usa `Tabla.md`.

## Anatomía

- Encabezado de sección: título, link de texto a la colección completa y flechas del carrusel. [1098:3713]
- Contenido: tarjetas del mismo tipo, repartidas en posiciones o slides. [593:4227] [593:5210]
- **Botón · Flecha carrusel** [615:13537]: círculo de 38 × 38. `Tema` Light / Dark, `Dirección` Izquierda / Derecha, `Estado` Default, Hover, Inactivo.
- **Link · Texto** [615:13439]: por ejemplo «Ver todos». Light en `text/link` `#0A5BC0`; Dark en `#6CB4FF`. Estados Default y Hover.

## Variantes

| Variante | Medida de referencia | Temas | Cuándo usarla |
|---|---|---|---|
| Ancha [593:4227] | 1112 × 202 | Light / Dark | Tarjetas compactas a lo ancho del contenido |
| Media [593:5210] | 544 × 379 | Light / Dark | Dos carruseles o bloques lado a lado |
| Media sobre ciruela [593:5211] | 544 × 379 | Light / Dark / Ciruela | Contenido destacado; es la única con tema Ciruela |

Elegir el tema según el fondo en el que está el carrusel.

## Reglas

- La flecha del extremo se muestra Inactiva, no se oculta. [615:13537]
- El link de texto lleva a la colección completa; las flechas solo cambian la posición. [1098:3713]

## Accesibilidad

- Cada flecha necesita nombre accesible («Anterior», «Siguiente»).

## Responsive

En mobile también pueden ir en carrusel horizontal las tarjetas de acceso; la alternativa es apilarlas. Ver `TarjetaAcceso.md`.
