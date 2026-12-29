# SelectorColumnas

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Deja elegir qué columnas muestra una tabla: las que vienen por defecto cubren lo necesario para decidir, y las opcionales suman datos cuando hacen falta.

El primer uso es la vista Tabla de Mi cartera › Cotizaciones. Está dibujado en el canvas de "New Onboarding flow — Petra": página "[WIP] Mi Cartera", frame "Documentación · Cotizaciones · Columnas".

## Piezas

| Pieza | Regla |
|---|---|
| Botón | Píldora blanca de 46px con el ícono de columnas y el texto "Columnas", a la izquierda de `SelectorVista`. Sin flecha. |
| Menú | Debajo del botón, 220px de ancho mínimo, radio 14px, fondo `papel`, borde `borde` y sombra de panel. Título "Columnas visibles" en volanta. |
| Opción | 44px de alto, casilla de 18px y el nombre de la columna. Marcada: casilla `tipo-2` con tilde blanco. |
| Columna fija | La que identifica la fila (en Cotizaciones, "Prospecto") va marcada y bloqueada: casilla atenuada, no se puede desmarcar. |

## Columnas de Cotizaciones

| Columna | Por defecto |
|---|---|
| Prospecto | Siempre (fija) |
| Cotización, Estado, Origen, Asesor | Sí |
| C. principal, Término, Prima | No |

La columna de acciones (⋮) no aparece en el menú y no se puede ocultar.

## Comportamiento

- Marcar o desmarcar cambia la tabla al instante; el menú sigue abierto para elegir varias. Se cierra tocando fuera.
- Las columnas mantienen el orden fijo de la tabla: elegir no reordena.
- La grilla se recalcula con cada cambio. Cada columna tiene un ancho mínimo; si no caben, la tabla se desplaza en horizontal en vez de apretar el texto.
- La elección se mantiene al cambiar de estado, buscar, filtrar o pasar a Pipeline y volver.
- **En Pipeline** el botón queda apagado (`aria-disabled`, opacidad 45%) y debajo de la barra aparece la nota: "En la vista pipeline no se pueden agregar columnas. Cambia a tabla para verlas."
- **En mobile no existe**: la tabla pasa a tarjetas con un juego fijo de datos.
- El menú entra con un pop de 160ms.

## Reglas

- Siempre queda al menos una columna que identifica la fila, y es la que abre el detalle.
- Las opcionales son datos que se consultan a veces; lo que se necesita para decidir va por defecto.
- El estado de una casilla no depende solo del color: la marcada lleva tilde.

## Accesibilidad

- Botón: `aria-haspopup="menu"` y `aria-expanded`.
- Opciones: `role="menuitemcheckbox"` con `aria-checked`; la fija con `aria-disabled="true"`.

## Lo que provee quien lo usa

La lista de columnas con su nombre, si va por defecto y cuál es la fija, y el ancho mínimo de cada una.
