# ResumenPrima

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

El panel lateral del cotizador con el término, la prima a pagar, el desglose y las acciones. En mobile se convierte en una barra inferior que se expande.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

| Pieza | Regla |
|---|---|
| Panel | 380px, fondo `papel`, radio 20px, `sombra-tarjeta`, pegajoso (`position: sticky`, 20px del borde superior). |
| Término | Volanta "Término" y `SelectorSegmentado` de cuatro opciones. |
| Caja de prima | Bloque `ink` de borde a borde: volanta "Prima a pagar", `Desplegable` oscuro de frecuencia, monto en 40px 800 `acento` con la unidad "/ semestre" en blanco al 75%, y "Equivale a US$ 12.00 al mes" cuando la frecuencia no es mensual. |
| Desglose | Secciones "Cobertura principal" y "Coberturas adicionales": nombre en 14px 600, detalle en 12,5px `texto-2` (valor asegurado) y monto a la derecha en 700 o chip "Incluida". |
| Acciones | Botón principal y secundario a todo el ancho (asesor: "Compartir cotización" y "Guardar y descargar"; cliente: "Iniciar solicitud" y "Iniciar solicitud por chat") y una nota en 12,5px `texto-2` centrada. |

## Mobile

- Barra inferior `ink` fija, radio 20px arriba: "Prima a pagar" en volanta y "US$ 72 / semestre" en `acento`, con una flecha para expandir.
- Al tocarla, el panel completo sube como hoja a toda la pantalla, con su botón para contraer.

## Reglas

- Las acciones se deshabilitan mientras falte un dato o haya un paso en edición, y la nota explica por qué.
- Cambiar término o frecuencia actualiza el monto al instante, sin animar cifras.
