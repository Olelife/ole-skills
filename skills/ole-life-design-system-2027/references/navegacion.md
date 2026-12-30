# Navegación del portal

Origen de extracción: Figma «Olé Life New Design System 2027», Guías 01 · Navegación [1099:593], guía del menú [53:32], cabeceras [1281:1329] [1288:2211] y reglas [1282:112]. Medidas y estados en `components/MenuLateral.md` y `components/MenuMobile.md`.

Un solo menú para todo el portal: el mismo logo, los mismos íconos, el mismo orden y el mismo comportamiento en todas las pantallas, en escritorio y en mobile.

## La regla

**Toda pantalla nueva del portal se diseña con este menú.** En escritorio lleva el Menú lateral · Light y en mobile la Barra inferior · Light con la hoja «Más», en la variante que le corresponde a la persona (acceso completo o limitado), con la sección actual marcada como activa. No se dibujan menús a medida, no se cambia el orden y no se usa otro logo. [53:32]

## Dónde vive

| Dispositivo | Menú | Variante |
|---|---|---|
| Escritorio, acceso completo | Menú lateral · Light, expandido por defecto | Una sola lista de secciones [347:1602] |
| Escritorio, acceso limitado | Menú lateral · Light | Grupo de secciones disponibles y grupo de secciones bloqueadas [347:1602] |
| Mobile, acceso completo | Barra inferior · Light | Tres destinos, la acción principal al centro y «Más» [347:2197] |
| Mobile, acceso limitado | Barra inferior · Light | Solo destinos disponibles, la acción principal y «Más»; los demás van a la hoja Más [53:25] |

## El contenido, en orden

Los destinos y su orden se toman del diseño de la pantalla (handoff) y se repiten en todas las pantallas.

Una acción principal global no es una sección. En escritorio va abajo del menú lateral, en índigo, 46 px, en las dos variantes. En mobile es el botón central de la barra, índigo de 50×50. [347:1602] [347:2197]

## Comportamiento

| | Escritorio | Mobile |
|---|---|---|
| Dónde | Fijo a la izquierda, todo el alto | Barra fija abajo |
| Modos | Expandido 248 px y contraído 76 px [347:1602] | Barra de 5 posiciones y hoja «Más» [1088:1940] |
| Activo | Fondo `#E8F3FF`, barra de 3 px índigo, texto `#0A5BC0` [347:1547] | Destino activo en índigo [347:2197] |
| Hover | Fondo `#F6F6F3` [347:1547] | — |
| Bloqueado | Texto al 50 %; contraído, con candado [347:1547] | En la hoja, con una nota que explica cuándo se habilita [1088:1940] |
| Cuenta | Clic en el usuario: menú con las opciones de la cuenta y Cerrar sesión al final [1088:1753] | «Más» abre la hoja con el perfil y esas opciones [1088:1940] |

## Cabeceras

- **Cabecera de escritorio**: blanca, título en Editorial Today 42/48 (nombre de la sección) y acción secundaria a la derecha (si el handoff la define). [1281:1329]
- **Cabecera de detalle**: incluye breadcrumb; título en Editorial Today 26. [1288:2211]
- **Breadcrumb**: solo en detalle de escritorio; los niveles anteriores en `text/link`, el actual al 75 %, separador chevron. [1006:1881]
- **Top bar mobile**: raíz y sección en blanco; sub-sección (detalle) en negro con «‹». [1005:5910] [1282:127]

## Logo

- Menú expandido: logo Black de 96×48,4 px. Contraído: spark de 31×31 px. [347:1602]
- El logo es siempre una instancia de las cuatro variantes oficiales: Black sobre claro, White sobre oscuro, MonoBlack sobre índigo, lila o menta, MonoWhite a una tinta sobre oscuro. [70:15]

## Iconografía

Los íconos del menú son de línea, en `currentColor`. El Figma rebrandeado no redefine los trazados; se mantienen los de la versión anterior, con un ícono por sección, el mismo en escritorio y en mobile. «Más» usa tres puntos y un ítem bloqueado usa candado. Usar los archivos `assets/icons/nav-*.svg` de [iconos.md](iconos.md).
