# CampoMonto

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Campo para un monto en dólares con botones para restar y sumar. Se usa en el valor asegurado de la cobertura principal y, sin botones, en ingreso anual y en el valor de la cobertura por accidente.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

| Pieza | Regla |
|---|---|
| Etiqueta | 13px en 600 `texto` con asterisco `error` si es obligatorio. |
| Campo | 48px, borde 1px `borde`, radio 12px. Prefijo "US$" en 13px `texto-2` y valor en 17px 700 con separador de miles. |
| Botones | − y + de 48 × 48px al final del campo, separados por una línea `borde`. Cambian el valor de a US$ 50,000. |
| Ayuda | Debajo, 12px `texto-2`: "Mín. US$ 100,000 · Máx. US$ 10,000,000". |
| Error | Borde `error` de 2px y fondo `error-fondo`; mensaje con ícono en 12,5px `error`: "El valor debe estar entre US$ 100,000 y US$ 10,000,000." |

## Reglas

- Solo acepta dígitos; el separador de miles se agrega al escribir.
- Los botones no pasan los límites; escribir sí puede, y el error aparece al confirmar.
- Teclado numérico en mobile (`inputmode="numeric"`).
