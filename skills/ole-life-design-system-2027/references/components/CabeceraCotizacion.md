# CabeceraCotizacion

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La cabecera del cotizador cliente: identifica la cotización y saluda a la persona por su nombre.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

- Bloque `ink` en degradé radial con dos orbes desenfocados (`marca-1` arriba a la derecha, `acento` abajo a la izquierda), radio 24px y padding 20 / 32 / 24px.
- Arriba: logo blanco de 26px y, a la derecha, el selector de idioma en píldora de vidrio (globo, código "ES" y flecha; ver `SelectorIdioma`).
- Debajo: volanta en `acento` con el número y la fecha ("Cotización Q-INT0001103 · 27 nov 2026"), saludo "Hola, Marlon" en 30px 700 blanco y una bajada en 15px blanco al 78%.
- En mobile: radio 22px, padding 16 / 18 / 20px y saludo en 26px.

## Reglas

- Sin foto: la cabecera es corta para que el resumen quede a la vista sin hacer scroll.
- El nombre viene de la cotización; si falta, el saludo queda "Hola".
