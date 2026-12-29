# CompartirCotizacion

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La ventana con la que el asesor envía una cotización al cliente por e-mail, WhatsApp o enlace.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

- `Modal` de 480px: título "Compartir cotización", "Envía la cotización a Jeams Cueva." y cerrar.
- `SelectorSegmentado` de tres opciones con ícono: E-mail, WhatsApp, Copiar link.
- E-mail: campo con validación ("Escribe un correo válido, como nombre@correo.com.").
- WhatsApp: `SelectorCodigoPais` y campo de celular.
- Copiar link: campo de solo lectura con la URL.
- Pie: "Cancelar" y la acción principal, que cambia según el medio ("Enviar por e-mail", "Enviar por WhatsApp", "Copiar link").

## Reglas

- Al enviar o copiar se cierra y aparece un `Toast` de confirmación ("Copiamos el enlace").
- Si la cotización es de prueba, compartir no está disponible.
