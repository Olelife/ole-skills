# SelectorSegmentado

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Elige una opción entre dos y cuatro, todas visibles a la vez. Se usa en el cotizador para género, fumador, cotización de prueba (Sí / No) y término (10, 15, 20, 30 años).

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

| Pieza | Regla |
|---|---|
| Riel | Píldora con padding 4px y 4px entre opciones. Fondo `fondo-1` al 70% sobre `papel`, borde 1px `borde`, radio `radius-full`. Las opciones se reparten el ancho por igual (grid). |
| Opción | 38–44px de alto, 14,5px en 600 `texto-2`. Hover: `texto`. |
| Seleccionada | Fondo `papel`, texto `texto` en 700 y `sombra-tarjeta`. Transición de 200ms. |
| En el resumen de prima | Cuatro opciones en 12,5px. Riel `fondo-2`; seleccionada con fondo `tipo-2` y texto `acento`. |

## Reglas

- Máximo cuatro opciones; con más, usar `Desplegable`.
- Siempre hay una opción elegida cuando el dato tiene un valor por defecto (término, prueba). En formularios sin valor previo (género, fumador) ninguna aparece marcada hasta que la persona elige.
- Etiquetas cortas, de una o dos palabras, sin cortes de línea.
- El cambio se aplica al instante: no necesita botón de confirmar.

## Accesibilidad

Contenedor `role="group"` con `aria-label` o `aria-labelledby`; cada opción es un `button` con `aria-pressed`.

## Tokens

`fondo-1`, `fondo-2`, `papel`, `borde`, `texto`, `texto-2`, `tipo-2`, `acento`, `sombra-tarjeta`, `radius-full`.
