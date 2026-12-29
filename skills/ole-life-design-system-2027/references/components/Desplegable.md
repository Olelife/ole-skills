# Desplegable

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Una lista para elegir una opción entre muchas: día, mes y año de nacimiento, país de residencia, prospecto existente (con búsqueda) y frecuencia de pago.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

| Pieza | Regla |
|---|---|
| Botón | 48px de alto, fondo `papel`, borde 1px `borde`, radio 12px, padding 0 14px, valor en 14,5px `texto` y flecha de 18px a la derecha. Sin valor: placeholder en `texto-2` ("Día", "Selecciona un país"). |
| Abierto | Borde `tipo-2`, anillo de foco de 3px y flecha girada hacia arriba. |
| Lista | Debajo del botón, mismo ancho, radio 14px, `papel`, borde `borde`, `sombra-panel`, padding 6px y alto máximo de seis opciones con scroll. Entra con un pop de 160ms. |
| Opción | 40px, 14px en 500. Hover `fondo-2`. Elegida: fondo `fondo-2`, 700 y tilde `tipo-4` a la derecha. |
| Búsqueda | Opcional, arriba de la lista: campo con lupa "Buscar por nombre" y "Sin coincidencias" si no hay resultados. |
| Error | Borde y anillo `error`; el mensaje va debajo con ícono, en 12,5px `error`. |
| Oscuro | Sobre la caja de prima (`ink`): botón con fondo blanco al 6%, borde blanco al 24% y texto blanco; abierto, borde `acento`. La lista se mantiene clara. |

## Reglas

- Para dos a cuatro opciones visibles, usar `SelectorSegmentado`.
- La fecha se arma con tres desplegables en una grilla de tres columnas (día, mes, año).
- Tocar fuera cierra la lista sin cambiar el valor.

## Accesibilidad

Botón con `aria-haspopup="listbox"`, `aria-expanded` y `aria-label` con el campo y el valor ("Mes: Marzo"); lista `role="listbox"` y opciones `role="option"` con `aria-selected`.

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `tipo-2`, `tipo-4`, `fondo-2`, `error`, `acento`, `ink`, `sombra-panel`.
