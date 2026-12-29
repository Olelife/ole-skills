# SelectorVista

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Cambia una lista entre Tabla, para comparar muchas filas y elegir columnas, y Pipeline, para ver cuántas hay en cada etapa y cuáles piden acción. Cambiar de vista no cambia qué registros se ven.

El primer uso es Mi cartera › Cotizaciones. Está dibujado en el canvas de "New Onboarding flow — Petra": página "[WIP] Mi Cartera", frames "Mi cartera · Cotizaciones · escritorio · vista tablero" y "Documentación · Cotizaciones · Tabla y Pipeline".

## El selector

| Parte | Regla |
|---|---|
| Riel | Píldora con fondo `fondo-1` al 70% sobre `papel`, borde `borde`, 4px de padding y 4px entre opciones. |
| Opción | 38px de alto, padding de 0 18px, ícono de 18px y texto 14,5px/600 en `texto-2`. |
| Elegida | Píldora `papel` con sombra suave (`0 1px 2px` y `0 4px 12px` de `sombra` al 8%), texto `texto` en 700. |
| Orden | **Tabla** primero (es la vista por defecto), **Pipeline** después. |
| Lugar | A la derecha de `SelectorColumnas`. |
| Mobile | Solo los íconos (38×36px), en la misma fila que el buscador y `Filtros`. El texto sigue para lectores de pantalla. |

El cambio anima fondo, color y sombra en 200ms.

## Qué se mantiene al cambiar

| | Tabla | Pipeline |
|---|---|---|
| Búsqueda, filtros y chips aplicados | Sí | Sí |
| Chip de estado | Filtra filas | Deja solo esa columna |
| Columnas elegidas | Sí | No aplica: `SelectorColumnas` se apaga |
| Acciones ⋮ por estado | Sí | Sí |
| Abrir el detalle | Clic en la fila | Clic en la tarjeta o en "Ver cotización" |

La vista elegida se mantiene al volver del detalle.

## Pipeline

- **Columnas**: una por estado, en el orden del flujo. Fondo `papel` translúcido, borde `borde`, radio 20px, máximo 380px de ancho. Encabezado: punto del color del estado, nombre en 15px/700 y el conteo en una burbuja `fondo-1`. Sin registros: "Sin cotizaciones".
- **Tarjeta**, de mayor a menor peso: nombre subrayado (15px); número de cotización en 700 con la fecha en `texto-2` debajo; separada por una línea `borde`, la prima como el dato más grande (18px/800, `tipo-2`) con "/mes"; el asesor en 12,5px `texto-2` con ícono de persona. Si aplica, la etiqueta PRUEBA y la marca "Corrección requerida". Pie: "Ver cotización →" en `enlace`. Arriba a la derecha, el menú ⋮.
- **Interacción**: al pasar el mouse sube 2px, oscurece el borde y gana sombra de panel; la flecha avanza 3px. Al tocar se comprime a 98,5%. Abrir el menú ⋮ no abre el detalle.
- **Mobile**: cada columna ocupa el 82% del ancho y se desliza con imán. En Tabla, las filas pasan a tarjetas.

## Colores de estado

El color dice si al asesor le toca actuar. Sobre claro van en badge con fondo tenue, texto oscuro del mismo tono y un punto; sobre `ink` (la tarjeta oscura del detalle) Aprobada y Rechazada usan su versión para oscuro.

| Estado | Color | Qué dice |
|---|---|---|
| En cotización | Lila (`#efeafb`, texto `#5a3fa8`) | Le toca al asesor. |
| En solicitud | Azul (`#e7f0fb`, texto `tipo-4`) | Lo está completando el cliente. |
| En evaluación | Amarillo (`#fff4d1`, texto `#7a5300`) | Espera a suscripción. |
| Aprobada | Verde lima (`acento` al 62% sobre blanco, texto `#2c5a0a`); sobre `ink`, `acento` como el "Activo" de Mi agencia | Cerrada con éxito. |
| Rechazada | `error-fondo` con texto `error` | Cerrada sin éxito. |

"Corrección requerida" no es un estado: es una marca en `error` con ícono de bandera sobre "En evaluación". El badge siempre lleva el nombre, así que el estado no depende solo del color.

## Accesibilidad

- El selector es un grupo "Vista" de dos botones con `aria-pressed`.
- El menú ⋮ de cada tarjeta lleva el nombre "Acciones de" más el número de cotización.

## Lo que provee quien lo usa

Los registros con su estado, el orden de las columnas de Pipeline y qué datos lleva la tarjeta (identidad, dato principal, dato secundario, responsable).
