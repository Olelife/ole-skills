# Popover

Origen de extracción: **Popover · Columnas** [683:12939], **Menú de columnas** [19:180], **Menú de acciones** [32:278], lista desplegable [37:96] y feedback de Ale del 30/12/2026.

Panel flotante que se abre desde un botón (columnas, filtros, menú de acciones, menús de cuenta) y muestra opciones sin sacar a la persona de la vista.

## Reglas

1. **Flota fuera del flujo**: portal o \`position: absolute\`/\`fixed\`. Abrirlo **no cambia el alto ni el ancho** del encabezado, de la tabla ni de ningún contenedor. (Ale)
2. Se abre debajo del botón, alineado al borde del botón (a la derecha si el botón está a la derecha).
3. Cierra con Escape, clic afuera o al elegir una acción que cierra; el foco vuelve al botón. \`aria-haspopup\` y \`aria-expanded\` en el botón.
4. Animación de apertura y cierre con \`motion\`: fade + escala desde el borde del botón, \`--motion-base\` (200 ms), \`--ease-out\`. Instantáneo con movimiento reducido. (Ale)
5. Vale para todos los botones con desplegable de este estilo, en cualquier vista. (Ale)

## Medidas

| Pieza | Popover de columnas de las pantallas [683:12939] | Menú de columnas [19:180] | Menú de acciones [32:278] |
| --- | --- | --- | --- |
| Ancho | 292 px | mínimo 220 px | mínimo 180 px |
| Radio | 12 px (\`--radius-popover\`) | 16 px | 16 px |
| Borde | 1 px \`#E0E1DC\` | 1 px \`#E0E1DC\` | 1 px \`#E0E1DC\` |
| Sombra | \`--shadow-popover\` \`0 8px 20px rgba(24,37,44,.18)\` | \`--shadow-raised\` | \`--shadow-raised\` |
| Padding | 14/8/10/8 | 14/6/6/6 | 6 |
| Opción | 34 px, radio 8, padding 8/10, casilla 18 × 18 radio 5 | 44 px, radio 10 | 40 px, radio 10 |
| Texto | Geist 500 13,5/17,55 | — | — |

Esta skill adopta las medidas del popover de las pantallas [683:12939] para el selector de columnas (ver «Pendientes de decisión»).
