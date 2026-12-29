# Navegación del portal

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Un solo menú para todo el portal: el mismo logo, los mismos íconos, el mismo orden y el mismo comportamiento en todas las pantallas, en escritorio y en mobile.

## La regla

**Toda pantalla nueva del portal se diseña con este menú.** En escritorio lleva `MenuLateral` y en mobile `MenuMobile`, en la variante que le corresponde al asesor (con o sin contrato), con la sección actual marcada como activa. No se dibujan menús a medida, no se cambia el orden de las secciones, no se agregan íconos de otra familia y no se usa otro logo. Si una pantalla necesita algo que el menú no tiene, se cambia el menú acá, en el sistema, y llega a todas las pantallas a la vez.

Las pantallas viejas que tienen otro menú (el sidebar de 272px, la barra horizontal en pantallas chicas o el menú superior en mobile) se actualizan a este cuando se vuelven a tocar.

## Dónde vive

| Pantalla | Menú | Variante |
|---|---|---|
| Escritorio, asesor con contrato | `MenuLateral`, ampliado por defecto | 6 secciones bajo "MENÚ" y la acción "Nueva cotización" abajo |
| Escritorio, asesor en alta | `MenuLateral`, ampliado por defecto | "Disponible ahora", "Al terminar tu alta", la tarjeta "Tu alta" y la acción "Nueva cotización" abajo |
| Mobile, asesor con contrato | `MenuMobile` | Inicio · Cartera · Cotizar · Comisiones · Más |
| Mobile, asesor en alta | `MenuMobile` | Inicio · Academia · Cotizar · Tu alta · Más |

Los flujos que son una tarea y no una sección (el alta desplegada, un modal, una hoja) pueden esconder la barra mobile mientras duran, como ya pasa con el módulo del alta.

## El contenido, en orden

Con contrato, siempre: **Inicio, Mi cartera, Mi agencia, Comisiones, Incentivos, Academia.**

Sin contrato:

- **Disponible ahora:** Inicio y Academia Olé.
- **Al terminar tu alta:** Mi Agencia, Cartera, Comisiones e Incentivos, bloqueados.

**Cotizar es una acción, no una sección.** En escritorio, "Nueva cotización" va anclada abajo del menú lateral, encima del usuario, con y sin contrato (sin contrato abre el cotizador en modo práctica). En mobile es el botón central "Cotizar" de la barra. El Cotizador ya no aparece como ítem del menú.

Al firmar el contrato, el menú pasa a la variante completa y los ítems toman el orden de arriba. En escritorio se conserva el modo, ampliado o contraído. En mobile, la barra cambia Academia y Tu alta por Cartera y Comisiones.

## Comportamiento, de un vistazo

| | Escritorio (`MenuLateral`) | Mobile (`MenuMobile`) |
|---|---|---|
| Dónde | Fijo a la izquierda, todo el alto | Barra fija abajo, el contenido pasa por detrás |
| Modos | Ampliado (248px) y contraído (76px), con el botón de tres líneas; el modo se mantiene al navegar | Barra de 5 posiciones y la hoja "Más" |
| Transición | Microanimación de 320ms: el ancho se desliza, los textos se desvanecen y se repliegan y los íconos quedan quietos; el contenido se ensancha con el menú | La hoja sube en 280ms, con velo |
| Activo | Fondo blanco al 8%, barra izquierda e ícono en `acento`, texto en 600 | Barra: `texto` en 700. Hoja: el estilo activo de escritorio |
| Bloqueado (sin contrato) | Visible, no navega, explica cuándo se habilita; en contraído lleva un candado | Nunca en la barra; en la hoja, con candado y la nota |
| Alta (sin contrato) | Tarjeta de vidrio; en contraído, un anillo de 44px | Anillo de 24px en la barra; no se repite en la hoja |
| Hoja / menú de cuenta | Clic en el usuario: menú con nombre, código y "Cerrar sesión" | "Más" muestra solo lo que no está en la barra y, al final, "Cerrar sesión" |
| Movimiento reducido | Cambio instantáneo, sin transiciones | Sin animación de la hoja |

Las medidas, los estados y la accesibilidad completos están en `components/MenuLateral` y `components/MenuMobile`.

## Logo

El menú lleva el wordmark blanco del grupo Marca (`ole-logo.webp`), de **26px de alto**, arriba a la izquierda y junto al botón de contraer. En contraído el logo se reemplaza por el isotipo (`ole-isotipo.webp`, la chispa, de 28px de alto), que se ve siempre. Al pasar el mouse por el riel o por la chispa, se transforma en el ícono de ampliar. En mobile el logo no va en la barra.

## Iconografía del menú

Íconos de línea sobre una grilla de 24×24, siempre en `currentColor`, con puntas y uniones redondeadas. En el menú lateral miden 18px con trazo de 1,7. En la barra mobile miden 22px con trazo de 1,8, que pasa a 2,1 en el ítem activo. Cada sección tiene un solo ícono, el mismo en escritorio, en la barra y en la hoja:

| Sección | Ícono | Trazado (viewBox 0 0 24 24) |
|---|---|---|
| Inicio | Casa | `M3 11l9-8 9 8` · `M5 10v10h14V10` |
| Cotizador / Cotizar (mobile) | Hoja con renglones | `rect x5 y3 w14 h18 rx2` · `M9 8h6M9 12h6M9 16h3` |
| Mi cartera / Cartera | Maletín | `M9 7V5h6v2` · `rect x3 y7 w18 h13 rx2` · `M3 12h18` |
| Mi agencia | Edificio | `rect x4 y7 w16 h14 rx2` · `M9 7V4h6v3M9 12h6M9 16h6` |
| Comisiones | Pila de monedas | `ellipse cx12 cy6.5 rx7 ry3` · `M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11` · `M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3` |
| Incentivos | Copa | `M8 4h8v5a4 4 0 0 1-8 0V4z` · `M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3` · `M10 20h4M12 13v7` |
| Academia / Academia Olé | Birrete | `M3 9l9-5 9 5-9 5-9-5z` · `M7 11v5c0 1 2.5 2.5 5 2.5s5-1.5 5-2.5v-5` |
| Más | Tres puntos | tres círculos de r 1.6 en x 5, 12 y 19, y 12 |
| Nueva cotización (escritorio) | Más | `M12 5v14M5 12h14`, 16px con trazo de 2,4, en `acento` |
| Contraer / ampliar | Tres líneas | `M4 6h16M4 12h10M4 18h16`, en espejo con el menú contraído |
| Bloqueado | Candado | `rect x4 y10 w16 h11 rx2` · `M8 10V7a4 4 0 0 1 8 0v3` |
| Cerrar la hoja | X | `M6 6l12 12M18 6L6 18` |

Cartera es siempre el maletín, nunca una carpeta. Un ícono nuevo se dibuja con la misma grilla y el mismo trazo, y se suma a esta tabla.
