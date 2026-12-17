# SelectorCodigoPais

El código de país del celular, con bandera, a la izquierda del campo de número. Se usa al compartir una cotización por WhatsApp.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

| Pieza | Regla |
|---|---|
| Botón | 46px, borde `borde`, radio 12px: bandera de 22 × 15px (radio 3px), código en 14,5px 700 y flecha. |
| Lista | 240px de ancho, radio 14px, `sombra-panel`, alto para siete países con scroll. Cada fila: bandera, nombre del país en 14px y código alineado a la derecha en `texto-2`; el elegido con fondo `fondo-2` y tilde. |
| Campo | A la derecha, ocupa el resto del ancho con 10px de separación. |

## Países

México +52 (por defecto), Colombia +57, Perú +51, Chile +56, Argentina +54, Guatemala +502, Ecuador +593, Panamá +507, Costa Rica +506, Estados Unidos +1, España +34.

## Reglas

- Las banderas se dibujan con CSS o SVG, nunca con emoji.
- Si el número tiene menos de 8 dígitos al enviar: "Escribe un celular de al menos 8 dígitos."

## Accesibilidad

Botón con `aria-haspopup="listbox"` y `aria-label="Código de país: México +52"`; lista `role="listbox"` con `aria-selected`.
