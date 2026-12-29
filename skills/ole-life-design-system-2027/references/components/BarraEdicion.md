# BarraEdicion

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Avisa que la cotización está en modo edición y concentra las acciones para salir de él. Aparece arriba de los bloques al tocar "Editar cotización" y se repite como pie al final.

Está dibujado en el canvas de "New Onboarding flow — Petra": páginas "[Handoff] Mi Cartera" (frames "Cotizador · escritorio" y sus estados) y "[Handoff] Cotizador cliente".

## Anatomía

- Barra `tipo-2`, radio 18px, padding 14 / 16 / 14 / 18px, pegajosa a 12px del borde superior.
- Ícono de lápiz en círculo de 36px (blanco al 10%, trazo `acento`), "Estás editando tu cotización" en 14,5px 700 blanco y "Ajusta lo que necesites. Tu prima se recalcula al instante." en 12,5px blanco al 72%.
- A la derecha: "Cancelar" (borde blanco al 30%, texto blanco) y "Guardar cambios" (fondo `acento`, texto `ink`), de 42px.
- En mobile los botones bajan a una segunda fila y se reparten el ancho.

## Reglas

- "Guardar cambios" valida los tres bloques; si algo falla, se queda en edición y marca el error en el campo.
- "Cancelar" descarta todo lo cambiado desde que se entró en edición.
- Mientras está visible, las acciones del `ResumenPrima` quedan deshabilitadas.
