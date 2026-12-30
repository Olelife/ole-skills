# Estados de carga y skeleton

Origen: feedback de Ale del 30/12/2026; tabla cargando [51:1511]; vacíos [34:429].

## Reglas

1. **Skeleton en toda la web**, con la forma del contenido real que va a aparecer. Variantes del componente Skeleton: \`texto\`, \`tarjeta\`, \`tabla\`, \`kpi\`, \`detalle\`.
2. **Nada de spinners sueltos, saltos de layout ni pantallas en blanco.** El skeleton ocupa el mismo espacio que el contenido final.
3. Color de las barras: \`--skeleton-base\` (arena \`#F6F6F3\`) sobre blanco. Brillo suave; quieto con \`prefers-reduced-motion\`.
4. Tabla cargando: encabezado real y seis filas esqueleto con barras del ancho aproximado de cada columna, que se desvanecen hacia abajo. [51:1511]
5. **Modales y hojas con datos asincrónicos**: skeleton con la forma del contenido mientras carga y entrada animada del contenido (\`--motion-base\`, \`--ease-out\`). El contenido nunca aparece de golpe. (Ale)
6. Cuando llega el contenido, entra con un fade de \`--motion-base\`; con movimiento reducido, instantáneo.
7. El skeleton de espera de página solo aparece si el movimiento del diseño 2027 está habilitado; con el movimiento apagado se mantiene el comportamiento anterior.
8. Accesibilidad: \`aria-busy="true"\` en el contenedor y un texto accesible «Cargando» traducido a ES, EN y PT, en una sola región viva.
9. No usar el estado deshabilitado para representar una carga. [93:165]
10. La carga de redirección conserva su spinner propio de 56 px [42:32]: es el único spinner del sistema.
11. Vacío: dice qué pasó y qué hacer. [34:429]
