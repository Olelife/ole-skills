# CargaRedireccion

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La ventana de espera que aparece al tocar "Iniciar solicitud" o "Iniciar solicitud por chat" mientras se abre el destino.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

- Velo `ink` al 62% y tarjeta centrada de 440px (también centrada en mobile), radio 20px, padding 36 / 32 / 28px, contenido centrado.
- Spinner de 56px: anillo `fondo-1` de 4px con el tramo superior `tipo-2` y el derecho lima, girando en 0,9s (2,4s con movimiento reducido).
- Título en 22px 700: "Te estamos llevando a la solicitud" o "Te estamos llevando al chat".
- Texto en 14,5px `texto-2`: "Precargamos los datos de tu cotización para que solo completes lo que falta." o "Un asesor de Olé Life te acompañará para completar tu solicitud."
- Recuadro `fondo-2` con el número de cotización y la prima.

## Reglas

- No tiene botón de cerrar: dura lo que tarde en abrir el destino.
- `role="alertdialog"` con título y descripción enlazados.
