# ResumenCotizacion

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La tarjeta de solo lectura con toda la cotización del cliente (versión B del cotizador cliente). Se edita con un único botón, "Editar cotización".

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

| Pieza | Regla |
|---|---|
| Encabezado | "Resumen de tu cotización" (18px 700) y "Revisa el detalle o edítalo antes de iniciar tu solicitud." A la derecha, botón secundario con lápiz "Editar cotización". |
| Información del asegurado | Una sola línea: avatar de 44px con iniciales, nombre en 15,5px 700 y debajo "21 años · Masculino · No fumador · Perú". |
| Cobertura principal | Bloque destacado: ícono de escudo en `tipo-2` / `acento`, volanta "Fallecimiento · Valor asegurado", monto en 34px 700 con degradé `tipo`, una línea que explica qué cubre según el término, y a la derecha "Prima base" con el monto en la frecuencia elegida. Fondo en degradé suave `marca-1` → `fondo-1` → `acento`. |
| Coberturas adicionales | Volanta con el total ("2 agregadas") y una lista con tilde en círculo `tipo-2`, nombre con ⓘ, valor asegurado debajo y monto o "Incluida" a la derecha. |

Cada sección va separada por una línea `borde`, con padding 20 / 24px.

## Reglas

- No hay acciones por sección: todo se edita desde "Editar cotización", que abre los tres `PasoCotizador` a la vez y muestra la `BarraEdicion`.
- En mobile el encabezado se apila y el botón ocupa todo el ancho.
