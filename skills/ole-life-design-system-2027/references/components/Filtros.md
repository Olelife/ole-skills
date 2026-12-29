# Filtros

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Los filtros acotan una lista por atributos que no son su estado. Se eligen en un panel lateral, se aplican de una vez y quedan a la vista como chips que se quitan uno por uno.

El primer uso es Mi cartera › Cotizaciones (tipo, cobertura, origen, término y fecha de creación). Está dibujado en el canvas de "New Onboarding flow — Petra": página "[WIP] Mi Cartera", frames "Mi cartera · Cotizaciones" y "Documentación · Cotizaciones · Filtros". El patrón sirve para cualquier lista del portal: cambian las secciones, no las piezas ni las reglas.

## Piezas

| Pieza | Regla |
|---|---|
| Botón | Píldora blanca de 46px de alto con el ícono de dos deslizadores y el texto "Filtros", justo después del buscador. Con filtros aplicados: borde de 2px en `tipo-2` y un contador de 22px en `tipo-2` con texto blanco. El contador cuenta **secciones** en uso, no opciones. |
| Panel | Lateral derecho de 420px a todo el alto, fondo `papel`, sobre un velo de `ink` al 45%. Encabezado con el título "Filtros", el contador del borrador y una línea de ayuda; cuerpo con scroll; pie fijo con dos botones. |
| Sección | Título en 14px/700 y, a la derecha, el enlace "Quitar" (`enlace`, 12,5px/700) solo cuando la sección tiene algo elegido. Las secciones se separan con una línea `borde` y 20px de aire. |
| Píldora | El único control de selección: 38px de alto, radio `radius-full`, borde `borde`, texto `texto` 13,5px/600. Elegida: fondo y borde `tipo-2`, texto blanco y un tilde de 14px que abre su espacio. Sirve para selección única (tocar la elegida la quita) y múltiple. |
| Rango | Dos campos, "Desde" y "Hasta", en dos columnas. Montos con prefijo `US$` y miles separados al escribir; fechas con calendario. Un rango puede tener solo uno de los dos extremos. |
| Pie | "Limpiar todo" (secundario) y el botón principal, que dice cuántos resultados quedarían: "Ver 4 resultados". |
| Filtros aplicados | Fila debajo de los chips de estado, solo si hay filtros: "3 filtros", un chip por sección y "Quitar todos" en `enlace`. Cada chip: 32px de alto, fondo `fondo-1`, "Sección:" en `texto-2` y el valor en `texto`, y una × de 24px. |

## Comportamiento

| | Escritorio | Mobile (≤ 760px) |
|---|---|---|
| Botón | Ícono, texto y contador. | Solo el ícono, 44×44px; el contador pasa a ser una burbuja en la esquina. El texto sigue para lectores de pantalla. |
| Panel | Entra desde la derecha en 280ms. | Hoja inferior a todo el ancho, hasta el 92% del alto, esquinas de 24px; sube en 280ms. |
| Cierre | X, tocar el velo o aplicar. | Igual. |
| Filtros aplicados | Saltan de línea si no caben. | Una fila con scroll horizontal. |
| Movimiento reducido | Sin animaciones. | Igual. |

- **Borrador.** El panel trabaja sobre una copia: abrirlo carga lo aplicado; cerrarlo sin aplicar descarta los cambios. La lista no cambia hasta tocar el botón principal.
- **Conteo en vivo.** El botón principal cuenta junto con el estado elegido y la búsqueda. Si no queda nada, se apaga y dice "Sin resultados".
- **Validación.** Si "Desde" es mayor que "Hasta" (o la fecha "Desde" es posterior), los dos campos se marcan en `error`, aparece el mensaje debajo y el botón principal se apaga con el texto "Revisa los rangos".
- **Quitar.** La × de un chip quita solo esa sección y la lista se actualiza al instante. "Quitar todos" limpia los filtros, no el estado ni la búsqueda. "Limpiar todo" en el panel vacía el borrador y está apagado cuando no hay nada elegido.
- **Suman, no reemplazan.** Filtros, chip de estado y búsqueda filtran juntos, y los números de los chips de estado reflejan los filtros aplicados.
- **Vacío.** Si la lista queda vacía por los filtros, el vacío ofrece "Limpiar filtros".

## Movimiento

Panel 280ms y velo 200ms con `cubic-bezier(.2,.8,.2,1)`. Píldora elegida: fondo y color en 180ms, el tilde en 200ms. Chips aplicados y contador: pop de 200ms, escalonados 40ms. Nada pasa de 320ms (ver `movimiento.md`).

## Reglas

- **Una sola píldora.** Tipo, origen, término o lo que venga usan la misma píldora, sea selección única o múltiple. No se mezclan con casillas, radios ni controles segmentados.
- **Los rangos son solo "Desde" y "Hasta".** Sin atajos ("Últimos 30 días", "Hasta 250 mil"): la persona escribe lo que busca.
- **El estado no es un filtro.** El estado de la lista se elige en sus chips, arriba; el panel es para el resto.
- **Siempre se ve qué está filtrando.** Una lista filtrada muestra sus chips aplicados; nunca queda filtrada sin decirlo.
- **El estado nunca depende solo del color.** La píldora elegida lleva tilde; el campo inválido, ícono y mensaje.

## Textos

- Título del panel: "Filtros". Ayuda: "Se suman al estado que elegiste arriba."
- Botón principal: "Ver N resultados" ("Ver 1 resultado"), "Sin resultados", "Revisa los rangos".
- Chips: "Sección: valor" ("Origen: Portal web, Widget"; con más de dos, "Portal web +2"; "Cobertura: hasta US$ 500,000"; "Creada: desde 20/Oct/2026").
- Errores que corrigen: "El monto “Desde” debe ser menor que “Hasta”." "La fecha “Desde” debe ser anterior a “Hasta”."

## Accesibilidad

- Panel: `role="dialog"` con `aria-modal="true"`, titulado por "Filtros". Botón: `aria-haspopup="dialog"`.
- Píldoras: botones con `aria-pressed`. Botones apagados: `aria-disabled="true"`.
- Cada × lleva un nombre que dice qué quita: "Quitar filtro Origen: Widget". La fila de chips es una región "Filtros aplicados".

## Lo que provee quien lo usa

Las secciones de su lista (título, control y valores), la función que decide si un registro pasa, y el conteo de resultados para el botón principal.
