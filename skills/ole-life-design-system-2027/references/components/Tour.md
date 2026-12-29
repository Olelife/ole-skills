# Tour

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Un recorrido guiado de una pantalla: oscurece todo, deja a la vista una sola parte y la explica en una tarjeta, de a una por vez. Sirve para que quien llega por primera vez entienda qué es cada cosa de una pantalla con mucho contenido.

Hoy lo usa el Home del asesor, en mobile y en escritorio: una bienvenida y siete paradas. Está dibujado en el canvas, en la página "[WIP] HOMES": los boards "Home — tour · N de 7" (mobile) y "Home — tour escritorio" (escritorio). Cualquier otra pantalla densa puede usarlo con las mismas piezas.

## Cuándo usarlo

- Una pantalla con cuatro o más zonas que no se explican solas.
- La primera vez de alguien, y siempre que lo pida: el Home tiene un acceso para repetirlo.
- Un tour por pantalla, de **siete paradas como máximo**. Si hacen falta más, la pantalla es la que tiene que simplificarse.

No se usa para una tarea (el alta, un formulario) ni para avisar un error. Un tour explica; no pide nada.

## Las piezas

- **Velo.** Cubre la pantalla entera con `ink` al 74%. Es más oscuro que el del `Modal` (62%) a propósito: acá lo que importa es el contraste del foco. Bloquea los toques sobre lo de atrás.
- **Foco.** Un recorte alrededor de la parte que se explica, con un anillo de 2px en `acento`. El lima se lee porque queda sobre el velo `ink`, nunca sobre blanco. El recorte sigue el radio de lo que enmarca (más 6 u 8px de aire) y se desliza de una parada a la otra en 300ms con `cubic-bezier(.2,.8,.2,1)`.
- **Tarjeta.** `papel`, `radius-2xl` y una sombra de `ink` al 40%. Lleva, en orden:
  - la volanta "PASO 3 DE 7" (`volanta`) y, a la derecha, "Omitir tour";
  - el título en `titulo-3`, pintado con `tipo-2`;
  - el texto en 14px con interlineado de 1,5, en `texto-2`;
  - el progreso, siete puntos: la parada actual es una píldora de 22×6px en `tipo-2`, las vistas son puntos de 6px en `tipo-4` y las que faltan, en `borde`;
  - "Atrás" (secundario: `papel` con `borde`) y "Siguiente" (tinta: `tipo-2` sobre `papel`), los dos píldora. En la última parada, "Siguiente" pasa a "Entendido" con un tilde.
- **Bienvenida.** Una tarjeta centrada, sin foco: un círculo con el gradiente del logo, la volanta "TOUR · 1 MINUTO", el titular "Te mostramos tu portal", una línea que dice cuántas paradas son, "Empezar tour" (tinta) y "Ahora no" (sin caja).

## Mobile

- La tarjeta va a 16px de cada lado. **Se ubica del lado contrario al foco:** abajo, encima de la barra (a 104px del borde), cuando el foco está en la mitad de arriba; arriba, debajo de la cabecera (a 76px), cuando está en la de abajo. Nunca tapa lo que explica.
- Botones de 48px de alto.
- **El foco siempre queda en el mismo lugar.** Las paradas del medio del Home (indicadores, incentivos, novedades) suben el contenido hasta dejar el módulo a 84px del borde superior; las de arriba del todo vuelven al inicio. Así la tarjeta, que va abajo, no cambia de sitio entre una parada y la siguiente.
- Si el contenido no tiene recorrido suficiente para subir un módulo (el último de la pantalla), **se agrega espacio al final mientras dura el tour** (420px) y se quita al cerrarlo. La parada nunca depende de cuánto contenido hay.
- La última parada enmarca la barra inferior (`MenuMobile`) y nombra sus destinos tal como están en el menú: Inicio, Cartera, Cotizar y Comisiones, y "Más" con lo demás.

## Escritorio

- La tarjeta es un **popover de 372px** con una flecha de 14px que apunta al foco. Se abre hacia el lado que tenga lugar (derecha, izquierda o abajo), a 22px del foco, y no se sale de la pantalla: queda a 16px del borde como mínimo.
- Botones de 46px de alto. En la bienvenida, 460px de ancho.
- Las dos primeras paradas son el menú lateral (`MenuLateral`): el menú entero y el botón que lo contrae.
- Para volver a verlo, junto al saludo hay un botón "Ver tour".

## Cerrar y repetir

- "Omitir tour", "Ahora no" y "Entendido" cierran el tour. Escape también lo cierra, y el foco vuelve a quien lo abrió.
- El tour se repite desde la bienvenida: en mobile con el "?" de la cabecera, en escritorio con "Ver tour". Un tour sin forma de repetirse se pierde para siempre al primer descuido.
- Un tour no se abre dos veces solo. La segunda vez es siempre a pedido.

## Movimiento

El foco se desliza en 300ms y los puntos de progreso cambian de ancho en 200ms. Son transiciones cortas de la interfaz (ver `movimiento.md`): con `prefers-reduced-motion` el cambio es instantáneo.

## Accesibilidad

- El tour es un `dialog` modal (`aria-modal="true"`) con el título de la parada como nombre (`aria-labelledby`). Al abrirse recibe el foco y al cerrarse lo devuelve.
- El velo y el foco son decorativos (`aria-hidden`). El progreso se anuncia en la volanta ("Paso 3 de 7"), no con los puntos.
- Todo lo que se toca mide al menos 44px: "Omitir tour" tiene 44px de zona táctil aunque se vea chico.
- Foco de teclado: anillo de 2px en `tipo-4`, a 2px de separación.
- La tarjeta tiene que cumplir 4,5:1 en el tema de grises: título `tipo-2` y texto `texto-2` sobre `papel` miden 19,3:1 y 6,7:1.

## Capas

El tour va por encima de todo, incluida la barra de `MenuMobile` y la hoja "Más": capa 80, contra barra 20, velo 30 y hoja 31.

## Estado en el canvas

Los boards del tour (11/11) cumplen lo de arriba: botones píldora en `tipo-2`, tarjetas en `radius-2xl`, progreso en `tipo-4`, Escape que cierra y devuelve el foco, y en mobile la barra y la hoja "Más" de `MenuMobile` tal cual (Cartera con el maletín, la hoja sin título ni línea de agarre, con solo Mi agencia, Incentivos, Academia y "Cerrar sesión"). Dos cosas siguen pendientes:

- **Hoja de estilos.** Los boards todavía enlazan la hoja de tokens vieja, que solo tiene color. Los radios salen de un valor de reserva escrito en el propio board (`var(--radius-2xl, 20px)`) hasta que enlacen esta.
- **Parada 6.** El texto dice que el avatar "abre tu perfil", pero ese acceso no está dibujado en el Home. Hay que confirmarlo o quitarlo del texto.

## Tokens

`ink`, `acento`, `papel`, `borde`, `texto`, `texto-2`, `volanta`, `tipo-2`, `tipo-4`, `marca-1`, `marca-2`, `sobre-acento`, `radius-2xl`, `radius-full`, y los estilos `titulo-3`, `cuerpo-chico` y `volanta`.
