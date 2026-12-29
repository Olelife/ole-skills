# Tabla

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La tabla de listados de Mi cartera (Cotizaciones, Prospectos y Pólizas): una fila por registro, con lo necesario para decidir a qué entrar, y el detalle a un clic.

Está dibujada en el canvas de "New Onboarding flow — Petra", página "[Handoff] Mi Cartera": frames "Cotizaciones · escritorio", "Pólizas · escritorio", "Prospectos · escritorio" y la documentación "Cotizaciones · Columnas" y "Cotizaciones · Vista". Se usa junto con `Filtros`, `SelectorColumnas` y `SelectorVista`.

## Anatomía

| Pieza | Regla |
|---|---|
| Contenedor | Fondo `papel`, borde 1px `borde`, radio `radius-lg` (14px), `sombra-tarjeta`. La zona con scroll horizontal lleva el radio arriba. |
| Grilla | CSS grid con columnas definidas por la pantalla (`--cols`) y un ancho mínimo (`--minw`). Separación entre columnas 14px y padding lateral 20px. Si las columnas no caben, la tabla se desplaza en horizontal: nunca se aprieta el texto. |
| Encabezado | 52px de alto, fondo `tipo-2` (#01172c), texto blanco 13px en 600, sin cortes de línea. Las columnas ordenables llevan una flecha de 14px a la derecha del nombre. |
| Fila | 68px de alto mínimo, línea superior 1px `borde`, texto 14px. Toda la fila es clicable y abre el detalle. Hover y fila con menú abierto: fondo `fondo-3` (#f9ffee). |
| Columna de identificación | La primera, fija: avatar de 40px con iniciales (degradé `marca-1` → `marca-2`), nombre en 14,5px / 700 subrayado (1px, offset 3px) y debajo el dato secundario (correo o número) en 12,5px `texto-2`. Es la que no se puede ocultar con `SelectorColumnas`. |
| Número + fecha | Número en 14px / 700 `texto`; debajo "Creada el 12 nov 2026" en 12,5px `texto-2`. Etiquetas cortas (p. ej. PRUEBA) en una píldora de 18px, fondo `fondo-1`, texto `volanta` 10px / 700 con tracking 0,08em. |
| Estado | Chip de 26px, radio 999px, 12,5px / 700, con un punto de 6px y un borde interior de 1px al 30%. Las alertas van debajo del chip en 11,5px / 700 `error` con ícono (p. ej. "Corrección requerida"). |
| Montos | Valor en 700 `texto`; la unidad ("/ mes") en 12,5px `texto-2`. |
| Datos secundarios | 14px `texto-2` (origen, asesor, término). |
| Acciones | Última columna, sin título visible (solo para lectores de pantalla). Botón ⋮ de 40px, radio 10px; hover y abierto con fondo `fondo-2`. El menú se abre debajo, alineado a la derecha: 180px mínimo, radio 14px, `sombra-panel`, opciones de 40px con ícono de 18px. |
| Pie | Padding 14 / 20px y línea superior `borde`. Paginación a la izquierda (botones de 36px, radio 10px; página actual con fondo `tipo-2` y texto blanco; flechas con borde), luego "Mostrando 10 de 204 cotizaciones" en 12,5px `texto-2`, y a la derecha el selector "Por página" (10, 25, 50). |

## Estados del chip

| Estado | Fondo | Texto | Punto |
|---|---|---|---|
| En curso · cotización | #efeafb | #5a3fa8 | #8a6fdc |
| En curso · solicitud | #e7f0fb | `tipo-4` #0351a0 | `enlace` #0565c5 |
| Esperando revisión | #fff4d1 | #7a5300 | #e3a600 |
| Aprobada / vigente | `acento` al 62% sobre blanco | #2c5a0a | #5c9f1c |
| Rechazada / cancelada | `error-fondo` #fcecef | `error` #b3213f | `error` |

Lila y azul son estados en curso, amarillo es espera, verde es éxito y rojo es cierre negativo. El estado nunca depende solo del color: el chip siempre lleva el texto.

## Comportamiento

- Clic en la fila abre el detalle; el menú ⋮ detiene el clic para no abrirlo.
- Las filas entran con un fade de 240ms escalonado (20ms por fila). Respeta `prefers-reduced-motion`.
- Orden por defecto: lo más reciente primero. Al ordenar por una columna, la flecha indica el sentido.
- **Vacío:** dentro de la tabla, centrado y con 48px de aire: título "No encontramos cotizaciones" en 16px / 700, una línea que sugiere qué cambiar y, si hay filtros, el botón secundario "Limpiar filtros".
- **Cargando:** esqueleto con el mismo número de filas y columnas que el resultado, para que la tabla no salte.
- Copiar datos (correo, teléfono) se hace en el detalle, no en la fila.

## Mobile

La tabla pasa a tarjetas (`q-mcard`): fondo `papel`, borde `borde`, radio 14px, padding 16px y 12px entre tarjetas.
- Arriba: avatar, nombre y dato secundario (abre el detalle) y el menú ⋮ a la derecha.
- Debajo: una lista de pares dato / valor con un juego fijo de datos (número y fecha, estado, monto principal, prima, origen). No hay selector de columnas.
- La paginación se reemplaza por "Ver más" al final de la lista.

## Accesibilidad

- El contenedor lleva `aria-label` con el nombre del listado ("Cotizaciones").
- Los encabezados ordenables son botones con `aria-sort`.
- El botón ⋮ lleva `aria-haspopup="menu"`, `aria-expanded` y `aria-label="Acciones de Q-INT0000481"`; las opciones, `role="menuitem"`.
- La página actual lleva `aria-current="page"`; las flechas, `aria-label` ("Página anterior", "Página siguiente").

## Lo que provee quien la usa

Las columnas (nombre, ancho, si es ordenable, si va por defecto), la columna de identificación, los estados posibles con su tono, las acciones del menú por fila y los textos del estado vacío.

## Tokens

`papel`, `borde`, `tipo-2`, `tipo-4`, `texto`, `texto-2`, `fondo-1`, `fondo-2`, `fondo-3`, `marca-1`, `marca-2`, `acento`, `volanta`, `enlace`, `error`, `error-fondo`, `radius-lg`, `sombra-tarjeta`, `sombra-panel`.
