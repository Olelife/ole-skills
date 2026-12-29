# TarjetaCobertura

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Una cobertura adicional en el paso "Coberturas adicionales": se agrega o se quita tocando la tarjeta, y la prima se recalcula al instante.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Estados

| Estado | Cómo se ve |
|---|---|
| Incluida | Fondo `acento` muy suave y borde lima. Candado abierto a la izquierda y chip "Incluida" con tilde a la derecha. No se puede quitar. |
| Bloqueada por condición | Fondo `fondo-2`, título atenuado y candado cerrado. El texto explica cómo desbloquearla (p. ej. "Agrega Devolución de prima y Protección contra enfermedades críticas y cáncer para desbloquear esta cobertura sin costo adicional."). |
| Para agregar | Fondo `papel`, borde `borde`, casilla vacía de 22px. A la derecha el precio "Desde +US$ 4 / mes". |
| Agregada | Borde `tipo-2` de 2px, casilla marcada `tipo-2` con tilde y precio "+US$ 4 / mes" en 18px 800. |
| Agregada con opciones | Se abre un cuerpo separado por una línea `borde` con las opciones de la cobertura (ver abajo). |
| No disponible | Como "Para agregar", atenuada, con la casilla punteada y el motivo (p. ej. "Selecciona una cobertura principal mayor a US$ 300,000 para desbloquear esta cobertura."). |

## Opciones dentro de la tarjeta

- **Tipo / plan:** grilla de dos columnas de opciones (`z-opt`) sobre un riel `fondo-1`; la elegida con fondo `tipo-2` y texto blanco. Cada opción puede llevar una línea secundaria ("Para el asegurado principal, cónyuge e hijos").
- **Valor asegurado:** lista de opciones de 60px con círculo de selección, monto en 17px 700 y precio a la derecha; la elegida con borde `tipo-2` de 2px, fondo `acento` suave y círculo relleno.
- **Datos:** campos (`CampoMonto`) cuando la cobertura los necesita, como el ingreso anual. Si el dato no califica, una alerta `error` reemplaza las opciones.

## Reglas

- El ícono ⓘ junto al título abre un `Modal` con la descripción de la cobertura y no cambia la selección.
- Toda la cabecera de la tarjeta es el área de toque.
- El precio siempre se muestra por mes en las tarjetas; el resumen lo muestra en la frecuencia elegida.

## Accesibilidad

Cabecera como `button` con `aria-pressed`; en "No disponible", `aria-disabled="true"`. Las opciones son `button` con `aria-pressed`.
