# MenuLateral

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La navegación principal del portal en escritorio: vive a la izquierda de todas las pantallas, sobre `ink`, y se amplía o se contrae con el botón de tres líneas.

Es obligatorio: toda pantalla nueva del portal en escritorio lleva este menú, con este logo, estos íconos y este comportamiento. No se dibujan menús a medida. Las reglas que valen para escritorio y mobile están en `navegacion.md`; la versión mobile es `MenuMobile`.

Está documentado en el canvas, en el frame "Menú lateral · ampliado, contraído y estados (documentación)". Hay dos pantallas que lo usan con su comportamiento completo: "Ejemplo-ConContrato" y "Ejemplo-SinContrato".

## Dos modos

- **Ampliado (248px).** Es el modo por defecto en escritorio. Lleva el logo, la etiqueta de grupo, ícono y texto en cada ítem, y los datos del usuario abajo.
- **Contraído (76px).** Arriba va siempre la chispa de Olé (`Marca/ole-isotipo.webp`, 28px de alto) en lugar del logo. Al pasar el mouse por el riel o por la chispa, o al llegar con el teclado, la chispa se transforma en el ícono de ampliar (botón de 40px): se desvanece girando 45° y el ícono entra en su lugar, en 220ms. Con un clic, el menú se amplía. Debajo van los íconos centrados y el avatar.
- El asesor alterna entre los dos con el botón de tres líneas. El ícono se invierte en espejo cuando el menú está contraído.
- **El cambio de modo es una microanimación, nunca un salto.** El ancho se desliza y los textos se acomodan alrededor de los íconos, que no se mueven. El detalle está en "Microanimación al ampliar y contraer".
- **El contenido se ajusta al ancho que queda.** Al contraer, el contenido se ensancha con la misma transición del menú. Las vistas a pantalla completa (notas, pagos, beneficiarios) también se ajustan.
- **El modo elegido se mantiene** al navegar entre secciones.

## Dos variantes, según el contrato

### Con contrato: el menú completo

Bajo la etiqueta "MENÚ" van seis ítems, siempre en este orden:

1. Inicio
2. Mi cartera
3. Mi agencia
4. Comisiones
5. Incentivos
6. Academia

Abajo van la acción **Nueva cotización** (ver "Acción principal: Nueva cotización") y, debajo, el avatar, el nombre y el código del asesor (por ejemplo, "Asesora · OLE-0910"). El Cotizador ya no es un ítem del menú.

### Sin contrato: el asesor en alta

Mientras el asesor no termina su alta, el menú se divide en dos grupos: lo que ya puede usar y lo que se habilita al firmar el contrato.

- **Disponible ahora:** Inicio y Academia Olé.
- **Al terminar tu alta:** Mi Agencia, Cartera, Comisiones e Incentivos. Estos ítems están bloqueados.
- **Tarjeta "Tu alta":** abajo, en vidrio. Muestra el paso actual ("1 de 4"), una barra de avance de `marca-1` a `acento` y "Continuar", que lleva al paso pendiente.
- **Nueva cotización:** debajo de la tarjeta "Tu alta" y encima del usuario. Abre el cotizador en modo práctica.
- **Usuario:** avatar, nombre y el rol "En alta".

Se amplía y se contrae exactamente igual que la variante con contrato.

| Elemento | Ampliado | Contraído |
|---|---|---|
| Etiquetas de grupo | Visibles. La segunda lleva un candado de 12px. | Ocultas. Entre los grupos queda una línea de 1px en blanco al 14%. |
| Acción "Nueva cotización" | Debajo de la tarjeta "Tu alta" y encima del usuario. Abre el cotizador en modo práctica. | Botón de 52 × 44px con el "+". Tooltip: "Nueva cotización". |
| Ítems bloqueados | Texto en blanco al 52%, sin estado activo. Con hover y con foco aparece "Disponible al terminar tu alta" debajo del ítem. | Ícono al 45% con un candado de 15px. Tooltip: "Mi Agencia · Al terminar tu alta". |
| Tarjeta "Tu alta" | Vidrio con el paso actual, la barra y "Continuar". | Anillo de 44px con el avance en lima y "1/4". Tooltip: "Tu alta · 1 de 4 · Continuar". Lleva al paso pendiente. |
| Usuario | Avatar, nombre y "En alta". | Solo el avatar. |

**Al firmar el contrato**, el menú pasa a la variante completa sin cambiar de modo: si estaba contraído, sigue contraído.

## Acción principal: Nueva cotización

Cotizar es la tarea más frecuente del asesor, así que no es un ítem del menú: es la acción principal, un botón con borde lima anclado abajo, justo encima del usuario. Se ve igual con y sin contrato. Si hay una tarjeta abajo ("Tu alta" o "Cuenta bancaria"), el botón va entre la tarjeta y el usuario.

| | Con contrato | Sin contrato (en alta) |
|---|---|---|
| Posición | Abajo, encima del usuario. Con cuenta bancaria pendiente, debajo de esa tarjeta. | Abajo, entre la tarjeta "Tu alta" y el usuario. |
| Contenido | "+" de 16px en `acento` y "Nueva cotización". | Igual. |
| Destino | Abre el cotizador con una cotización nueva. | Abre el cotizador en modo práctica: puede cotizar, pero no emitir hasta terminar su alta. |
| Contraído | Botón de 52 × 44px con el "+", alineado con los íconos. Tooltip "Nueva cotización" a la derecha. | Igual, debajo del anillo del alta. |

- **Medidas:** 44px de alto, radio 12px, borde de 1px en `acento`, fondo blanco al 3%, padding 0 14px, gap 10px y 12px de separación con el usuario. Texto de 13,5px en 600, blanco.
- **Estados:** hover con fondo `acento` al 8%; foco con contorno de 2px en `acento` y offset de 2px, solo con `:focus-visible`.
- **Movimiento:** al contraer, el texto se repliega como los nombres de los ítems y el "+" queda en el mismo lugar.
- **Accesibilidad:** es un enlace con nombre accesible "Nueva cotización"; en contraído lo conserva y lo muestra en tooltip con hover y con foco.
- **Clase en el código:** `.mn-cot` (el texto va en `.mn-t`).

## Usuario y cerrar sesión

El bloque del usuario, abajo del menú, es un botón con una flecha junto al nombre. Un clic abre un menú pequeño sobre `papel` con el nombre, el código y **Cerrar sesión** (ícono de salida, 44px de alto).

- **Ampliado:** el menú se abre hacia arriba, al ancho del menú lateral, a 8px del usuario. La flecha gira cuando está abierto.
- **Contraído:** se abre a la derecha del avatar, a 14px, con 224px de ancho.
- **Se cierra** al elegir la opción, al volver a tocar el usuario o al hacer clic fuera. Entra con un fundido y una escala de 97% a 100% en 200ms; sin animación con `prefers-reduced-motion`.
- **Botón del usuario:** 48px de alto, radio 12px. Hover y abierto: fondo blanco al 6%. Foco: contorno lima de 2px.
- **Menú:** radio 14px, padding de 6px, sombra `0 14px 40px` de `ink` al 38%. Cabecera con el nombre en 13px/700 y el código en 11,5px en `texto-2`, separada por una línea de `borde`.

## Estados del ítem

| Estado | Ampliado | Contraído |
|---|---|---|
| Por defecto | Ícono y texto en blanco. | Solo el ícono. |
| Hover | Fondo blanco al 5%; texto e ícono a blanco 100%. | Lo mismo, más un tooltip con el nombre a la derecha. |
| Activo (página actual) | Fondo blanco al 8%, borde blanco al 13%, ícono en `acento`, barra izquierda de 3px en `acento` y texto en 600. | La misma barra lima y el ícono lima. |
| Foco (teclado) | Contorno de 2px en `acento` con offset de 2px, solo con `:focus-visible`. | Lo mismo, más el tooltip. |
| Bloqueado (sin contrato) | No navega y nunca está activo. Con hover y foco explica cuándo se habilita. | Candado sobre el ícono. El tooltip suma el nombre del ítem. |

- **Un solo ítem activo a la vez:** la sección donde está el asesor.
- **Botón contraer / ampliar:** su tooltip dice "Contraer menú" con el menú ampliado y "Ampliar menú" con el menú contraído. Con el menú ampliado el tooltip aparece debajo del botón; con el menú contraído, a la derecha y centrado al elemento.

## Medidas y tokens

| Elemento | Valor | Token / nota |
|---|---|---|
| Ancho ampliado | 248px | Fijo. El contenido ocupa el resto. |
| Ancho contraído | 76px | Íconos centrados; el contenido se ensancha. |
| Fondo | Gradiente a 180° | `ink-sidebar` → `ink-bajo` al 42% → `ink` |
| Halos | Blur de 80px | `marca-1` al 30% arriba y `acento` al 12% abajo. Se ocultan en contraído. |
| Padding interno | 22 / 14 / 20px | Contraído: 22 / 12 / 20px |
| Logo | 26px de alto | Wordmark blanco (`Marca/ole-logo.webp`). En contraído se reemplaza por el isotipo (`Marca/ole-isotipo.webp`, 28px de alto), que entra con un fundido. |
| Etiqueta de grupo | 10px · 700 · tracking 0,14em | Blanco al 58%. Con contrato dice "MENÚ". |
| Ítem | 42px de alto · radio 12px | Separación de 9px. Ícono de línea de 18px; texto de 14px en 500. |
| Botón contraer / ampliar | 28px; 40px en contraído | Ícono de tres líneas. En contraído no se ve hasta que el mouse pasa por el riel o por la chispa (o llega el foco de teclado): entonces reemplaza a la chispa en el mismo lugar. |
| Tooltip | Fondo `ink-alto` · 12,5px en 600 | |
| Transición | 320ms `cubic-bezier(.2,.8,.2,1)` | Ancho, padding y textos. Ver "Microanimación al ampliar y contraer". Sin animación con `prefers-reduced-motion`. |
| Avatar | 32px | Gradiente `marca-1` → `marca-2`. |
| Ítem bloqueado | 40px · texto blanco al 52% | Ícono al 45%. Contraído: candado de 15px en `ink-alto`, abajo a la derecha del ícono. |
| Separador (sin contrato) | 1px · blanco al 14% | Solo en contraído; reemplaza a las etiquetas de grupo. |
| Nueva cotización | 44px de alto · radio 12px | Borde de 1px en `acento`, fondo blanco al 3%, "+" de 16px en `acento`, texto de 13,5px en 600. Contraído: 52 × 44px, solo el "+". |
| Tarjeta del alta | Vidrio · radio 14px | Barra de 3px de `marca-1` a `acento`. Contraído: anillo de 44px, trazo de 4px en `acento` sobre blanco al 15%. |

## Microanimación al ampliar y contraer

El cambio de modo nunca es un salto: el ancho se desliza y los textos se acomodan alrededor de los íconos, que se quedan quietos. Así el asesor no pierde de vista dónde estaba.

| Momento | Tiempo | Qué pasa |
|---|---|---|
| Ancho del menú y del contenido | 320ms · `cubic-bezier(.2,.8,.2,1)` | 248 ↔ 76px. El contenido de la página se ensancha o se angosta con la misma curva y al mismo tiempo. |
| Al contraer · textos | 100ms de fundido | Etiquetas, nombres de ítem, logo, usuario y el texto de "Nueva cotización" se desvanecen primero y se repliegan junto con el ancho, desplazándose 6px a la izquierda. Nada se corta ni se superpone. |
| Al ampliar · textos | 200ms, con 120ms de retraso | Los textos aparecen cuando el ancho ya les dejó lugar: primero crece el menú y después entra el texto. |
| Íconos | Fijos | No cambian de posición entre modos (se mueven menos de 3px). El botón de tres líneas se invierte en espejo con la misma curva. |
| Etiquetas de grupo | 320ms | Se pliegan en alto en vez de desaparecer, así la lista de ítems sube suave y no salta. |
| Halos de color | 320ms | Se apagan al contraer y se encienden al ampliar. |
| Sin contrato · piezas de un solo modo | 240–280ms, con 100ms de retraso | Separador, candados y anillo del alta entran con un fundido y una escala de 92% a 100%. La tarjeta "Tu alta" hace lo mismo al ampliar. |
| Movimiento reducido | 0ms | Con `prefers-reduced-motion: reduce` el cambio es instantáneo, sin transiciones ni animaciones. |

**Para quien lo implemente:** los textos no se ocultan con `display: none`, porque eso no se puede animar. Se repliegan con `max-width: 0` (y `max-height: 0` en las etiquetas de grupo) más `opacity: 0`. En contraído, los ítems guardan 16px de padding a la izquierda para que el ícono quede en el mismo lugar que en ampliado. El CSS completo está en `preview.html`, en el bloque "microanimación al ampliar y contraer".

## Layout de la pantalla

- El menú va fijo a la izquierda y ocupa todo el alto de la ventana: nunca queda cortado. El contenedor interno usa `box-sizing: border-box` y no suma su padding al 100% del alto.
- La pantalla es una fila: el menú y, al lado, el contenido con `flex: 1; min-width: 0`.
- Por debajo del ancho de escritorio, el menú lateral no se achica: se reemplaza por `MenuMobile`.

## Accesibilidad

- El menú es un `nav` con `aria-label="Navegación principal"`. El ítem activo lleva `aria-current="page"`.
- El botón usa `aria-expanded`, y su `aria-label` cambia entre "Contraer menú" y "Ampliar menú".
- En contraído, cada ícono conserva su nombre accesible y lo muestra en un tooltip con hover y con foco de teclado.
- El foco se ve con un contorno lima de 2px. El texto blanco sobre `ink` supera 15:1.
- El usuario es un `button` con `aria-haspopup="menu"`, `aria-controls` y `aria-expanded`. El menú es `role="menu"` y "Cerrar sesión" es `role="menuitem"`.
- Sin contrato: los ítems bloqueados llevan `aria-disabled="true"` y siguen siendo enfocables para que se pueda leer por qué no están disponibles. Su nombre accesible lo explica, por ejemplo "Mi Agencia, se habilita cuando termines tu alta". El anillo del alta se anuncia como "Tu alta: paso 1 de 4. Continuar".

## Tokens

`ink`, `ink-sidebar`, `ink-bajo`, `ink-alto`, `acento`, `sobre-acento`, `marca-1`, `marca-2`, `tipo-4`, y el wordmark del grupo Marca.
