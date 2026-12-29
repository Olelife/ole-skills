# PasoCotizador

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Los bloques numerados en los que se arma una cotización: Información del asegurado, Cobertura principal y Coberturas adicionales. Solo uno está abierto a la vez en el cotizador de asesores; en el cotizador cliente (versión B) los tres se abren juntos en modo edición.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Estados

| Estado | Cómo se ve |
|---|---|
| En curso | Tarjeta con borde `tipo-2` de 2px y `sombra-panel`. Número en círculo `tipo-2` con texto `acento`. Encabezado separado del cuerpo por una línea `borde`. |
| Completado | Círculo con tilde en lima suave (`acento` al 62%). Debajo del título, el resumen en 13px `texto-2` (p. ej. "Jeams Cueva • 35 años • Perú • Masculino • Fumador"). A la derecha, "Editar" en `enlace` con lápiz. |
| Pendiente | Círculo `fondo-1` con número `texto-2`, título atenuado y subtítulo que anticipa el contenido. |

## Anatomía

- Encabezado: 20 / 24px de padding, círculo de 32px, título 17px 700, subtítulo 13px.
- Cuerpo: padding 0 24px 24px, 16px entre campos.
- Pie: botones alineados a la derecha ("Cancelar" secundario y "Continuar" o "Guardar cambios" principal).

## Reglas

- Completar un paso abre el siguiente. "Editar" reabre ese paso y cierra los demás sin perder lo guardado.
- Cancelar restaura los valores anteriores del paso.
