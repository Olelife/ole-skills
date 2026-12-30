# Shell y layout del portal

Origen de extracción: pantallas del portal en lienzo de 1440 y 390 [512:4774] [512:4773] [521:2339] [1249:2670] [886:11838], cabeceras [1281:1329] [1288:2211] y feedback de Ale del 30/12/2026. Es una regla del sistema: vale para todas las pantallas del portal.

## Estructura

| Pieza | Escritorio | Mobile |
| --- | --- | --- |
| Menú | Lateral Light, 248 px (76 px contraído), fijo a la altura del viewport | Top bar + barra inferior |
| Área de trabajo | 1192 px en lienzo de 1440, fondo \`--surface-section\` | 390 px |
| Margen lateral del contenido | \`--page-gutter\` 40 px (ancho útil 1112 px) | \`--page-gutter-mobile\` 16 px |
| Padding vertical del contenido | 24–28 px arriba, \`--page-pad-bottom\` 48 px abajo | 16 px |
| Separación entre bloques | 24 px en listados, 32 px en detalles | 16–24 px |

## Reglas

1. **El margen y la alineación los define el shell, no cada página.** Todas las páginas usan el mismo margen lateral y la misma alineación izquierda. El contenido ocupa todo el ancho útil del área de trabajo: no se centra con un ancho máximo ni queda corrido a la derecha. (Ale)
2. **El fondo llega hasta el borde superior del viewport.** Sin franjas, bordes blancos ni márgenes de \`html\`, \`body\` o de la top bar. Todo empieza en y = 0. (Ale)
3. **Sin overscroll ni rebote.** \`html, body { overscroll-behavior: none; }\`. El scroll ocurre solo en el área de contenido. (Ale)
4. **El menú lateral no se mueve con el scroll**: \`position: sticky\` o \`fixed\`, alto \`100dvh\`. (Ale)
5. La cabecera de página es parte del shell: ver [components/CabeceraPagina.md](components/CabeceraPagina.md).
6. Un módulo sin definición se oculta sin borrar su componente, y el layout se reacomoda sin dejar hueco. (Ale)
7. El botón flotante de ayuda no tapa contenido: ver [components/BotonFlotanteAyuda.md](components/BotonFlotanteAyuda.md).

## Verificación

- Medir el margen izquierdo del contenido desde el borde del área de trabajo: 40 px en escritorio, 16 px en mobile.
- Mirar el borde superior del viewport en 1440, 1024, 768 y 390: sin franja blanca.
- Hacer scroll hasta arriba de todo y seguir: la página no rebota y el menú lateral queda quieto.
