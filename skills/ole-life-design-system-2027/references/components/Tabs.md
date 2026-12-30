# Tabs

Origen de extracción: Modules 07 · Tabs, **Tab** [1007:1822] y **Tabs** [1007:1823]; tabs de sección de las pantallas del portal [512:4793]; feedback de Ale del 30/12/2026.

Alternan contenidos del mismo nivel dentro de una vista.

## Anatomía (tabs de sección)

- Fila de tabs con borde inferior 1 px \`--border-default\`. Separación entre tabs: \`--space-8\` (8 px). [512:4793]
- Cada tab: alto 52 px, padding horizontal 22 px, gap 10 px entre texto y contador. [512:4794]
- Texto Geist 17/22,1, tracking −1 %: activa peso 700 negro; inactiva peso 500 negro 75 %. [512:4795] [512:4800]
- Indicador: subrayado índigo \`#2C90FF\` de 3 px, del ancho de la tab, con extremos superiores redondeados de 3 px, solo bajo la activa. [512:4798] [1007:1817]
- Contador opcional: píldora de 24 px de alto, padding horizontal 8. Activa: fondo negro y número blanco. Inactiva: fondo \`#E8F3FF\` y número negro. Geist 700 12,5/16,25. [512:4796] [512:4801]

El componente [1007:1822] muestra tabs de 48 px con texto Geist 500 15/20. Las pantallas aprobadas usan 52 px y 17 px. Esta skill adopta la medida de las pantallas para tabs de sección (ver «Pendientes de decisión»).

## Reglas

- Se ven como tabs: estado activo claro y un indicador que **se anima** al cambiar de tab (\`--motion-base\`, \`--ease-out\`; instantáneo con movimiento reducido). (Ale)
- Funcionan: cambiar de tab cambia el contenido visible. (Ale)
- No se reemplazan por pills ni por botones sueltos. Las pills de filtro son otro componente. (Ale)
- El espaciado sale del token del DS, no de valores por pantalla. (Ale)

## Accesibilidad

- Contenedor \`role="tablist"\`; cada tab \`role="tab"\` con \`aria-selected\` y \`aria-controls\`; panel \`role="tabpanel"\` con \`aria-labelledby\`.
- Teclado: flechas izquierda y derecha mueven y activan; Home y End van a la primera y a la última; solo la tab activa está en el orden de tabulación (tabindex itinerante).
- El componente Tabs y cada vista que lo use declaran estos roles, incluidos los usos sin \`id\`.
